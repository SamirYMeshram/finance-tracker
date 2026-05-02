(function(){
  window.LL = window.LL || {};
  const B = {};
  const enc = new TextEncoder(); const dec = new TextDecoder();
  B.crcTable = (function(){ let c, table=[]; for(let n=0;n<256;n++){ c=n; for(let k=0;k<8;k++) c=((c&1)?(0xedb88320^(c>>>1)):(c>>>1)); table[n]=c>>>0; } return table; })();
  B.crc32 = function(bytes){ let crc=0^(-1); for(let i=0;i<bytes.length;i++) crc=(crc>>>8)^B.crcTable[(crc^bytes[i])&0xff]; return (crc^(-1))>>>0; };
  B.u16 = function(v){ return [v&255,(v>>>8)&255]; }; B.u32 = function(v){ return [v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255]; };
  B.dosTime = function(date){ const d=date||new Date(); return {time:(d.getHours()<<11)|(d.getMinutes()<<5)|(Math.floor(d.getSeconds()/2)), date:((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate()}; };
  B.makeZip = function(fileMap){
    const chunks=[], central=[]; let offset=0; const dt=B.dosTime(new Date());
    Object.entries(fileMap).forEach(([name,data])=>{
      const nameBytes=enc.encode(name); const bytes=data instanceof Uint8Array ? data : enc.encode(String(data)); const crc=B.crc32(bytes); const local=[...B.u32(0x04034b50),...B.u16(20),...B.u16(0),...B.u16(0),...B.u16(dt.time),...B.u16(dt.date),...B.u32(crc),...B.u32(bytes.length),...B.u32(bytes.length),...B.u16(nameBytes.length),...B.u16(0),...nameBytes];
      chunks.push(new Uint8Array(local), bytes); const centralHead=[...B.u32(0x02014b50),...B.u16(20),...B.u16(20),...B.u16(0),...B.u16(0),...B.u16(dt.time),...B.u16(dt.date),...B.u32(crc),...B.u32(bytes.length),...B.u32(bytes.length),...B.u16(nameBytes.length),...B.u16(0),...B.u16(0),...B.u16(0),...B.u16(0),...B.u32(0),...B.u32(offset),...nameBytes];
      central.push(new Uint8Array(centralHead)); offset += local.length + bytes.length;
    });
    const centralSize=central.reduce((s,c)=>s+c.length,0); const centralOffset=offset; const end=[...B.u32(0x06054b50),...B.u16(0),...B.u16(0),...B.u16(central.length),...B.u16(central.length),...B.u32(centralSize),...B.u32(centralOffset),...B.u16(0)];
    return new Blob([...chunks,...central,new Uint8Array(end)], {type:'application/zip'});
  };
  B.readU16 = function(view,o){ return view.getUint16(o,true); }; B.readU32 = function(view,o){ return view.getUint32(o,true); };
  B.parseZip = async function(blob){
    const buffer=await blob.arrayBuffer(); const view=new DataView(buffer); const out={}; let o=0;
    while(o+30<buffer.byteLength){ const sig=B.readU32(view,o); if(sig!==0x04034b50) break; const method=B.readU16(view,o+8); if(method!==0) throw new Error('Only uncompressed LiquidLedger backups can be imported.'); const comp=B.readU32(view,o+18); const nameLen=B.readU16(view,o+26); const extraLen=B.readU16(view,o+28); const name=dec.decode(new Uint8Array(buffer,o+30,nameLen)); const start=o+30+nameLen+extraLen; const data=new Uint8Array(buffer,start,comp); out[name]=dec.decode(data); o=start+comp; }
    return out;
  };
  B.fileMap = function(){
    const data=LL.storage.exportAll(); const summary=LL.analytics.summary();
    const manifest={appName:'LiquidLedger',appVersion:LL.APP.version,backupVersion:LL.APP.backupVersion,createdAt:Date.now(),deviceName:navigator.userAgent,totalTransactions:data.transactions.length,totalWallets:data.wallets.length,totalBudgets:data.budgets.length,encrypted:false,storageMode:'local-json-no-database'};
    const files={'manifest.json':JSON.stringify(manifest,null,2)};
    ['user_profile','wallets','transactions','categories','budgets','goals','bills','subscriptions','tags','exchange_rates','notifications'].forEach(k=>files['data/'+k+'.json']=JSON.stringify(data[k],null,2));
    ['sync_metadata','pending_operations','conflict_log'].forEach(k=>files['sync/'+k+'.json']=JSON.stringify(data[k],null,2));
    files['reports/local_summary.json']=JSON.stringify(summary,null,2);
    return files;
  };
  B.createBackupZip = async function(){ const blob=B.makeZip(B.fileMap()); const name='liquidledger_backup_'+new Date().toISOString().slice(0,10)+'.zip'; return new File([blob], name, {type:'application/zip'}); };
  B.exportBackup = async function(opts){
    opts=opts||{}; const zip=await B.createBackupZip(); const metadata=LL.repo.sync.get();
    if(opts.encrypt || metadata.encryptedBackupEnabled){ const password=opts.password || prompt('Create a backup password. You need it to restore this encrypted backup.'); if(!password) throw new Error('Backup password is required for encrypted export.'); const encrypted=await LL.cryptoManager.encryptBlob(zip,password); const name=zip.name.replace('.zip','.llbackup'); LL.H.downloadBlob(encrypted,name); LL.repo.sync.save({lastBackupFileName:name,lastSyncStatus:'PENDING'}); return {name,encrypted:true}; }
    LL.H.downloadBlob(zip,zip.name); LL.repo.sync.save({lastBackupFileName:zip.name,lastSyncStatus:'PENDING'}); return {name:zip.name,encrypted:false};
  };
  B.importBackupFile = async function(file){
    let blob=file; if(file.name.endsWith('.llbackup')){ const password=prompt('Enter backup password'); if(!password) throw new Error('Password is required.'); blob=await LL.cryptoManager.decryptFile(file,password); }
    const entries=await B.parseZip(blob); if(!entries['manifest.json']) throw new Error('Backup manifest was not found.'); const payload={};
    LL.Keys.forEach(k=>{ const dataPath='data/'+k+'.json'; const syncPath='sync/'+k+'.json'; if(entries[dataPath]) payload[k]=JSON.parse(entries[dataPath]); if(entries[syncPath]) payload[k]=JSON.parse(entries[syncPath]); });
    if(Object.keys(payload).length<3) throw new Error('Backup does not contain enough LiquidLedger data.');
    if(LL.repo.sync.get().safetyBackupBeforeRestore){ await B.exportBackup({encrypt:false}); }
    LL.storage.replaceAll(payload); LL.repo.sync.save({lastSyncStatus:'SYNCED',lastSyncError:null}); return JSON.parse(entries['manifest.json']);
  };
  LL.backupManager = B;
})();
