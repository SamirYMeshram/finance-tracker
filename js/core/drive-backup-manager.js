(function(){
  window.LL = window.LL || {};
  const D = {};
  D.api = async function(path, opts){
    const token=await LL.driveAuthManager.getToken(); const res=await fetch('https://www.googleapis.com/drive/v3/'+path, {...(opts||{}), headers:{Authorization:'Bearer '+token, ...(opts&&opts.headers?opts.headers:{})}}); if(!res.ok){ const text=await res.text(); throw new Error('Drive API error: '+text); } return res.json();
  };
  D.uploadMultipart = async function(metadata, file){
    const token=await LL.driveAuthManager.getToken(); const boundary='liquidledger_'+Date.now(); const delimiter='\r\n--'+boundary+'\r\n'; const close='\r\n--'+boundary+'--';
    const body=new Blob([delimiter,'Content-Type: application/json; charset=UTF-8\r\n\r\n',JSON.stringify(metadata),delimiter,'Content-Type: application/zip\r\n\r\n',file,close],{type:'multipart/related; boundary='+boundary});
    const res=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size,createdTime,modifiedTime',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'multipart/related; boundary='+boundary},body});
    if(!res.ok) throw new Error('Drive upload failed: '+await res.text()); return res.json();
  };
  D.findVisibleFolder = async function(){ const q=encodeURIComponent("name='LiquidLedger Backups' and mimeType='application/vnd.google-apps.folder' and trashed=false"); const r=await D.api('files?q='+q+'&fields=files(id,name)'); return r.files && r.files[0]; };
  D.createVisibleFolder = async function(){ const token=await LL.driveAuthManager.getToken(); const res=await fetch('https://www.googleapis.com/drive/v3/files?fields=id,name',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({name:'LiquidLedger Backups',mimeType:'application/vnd.google-apps.folder'})}); if(!res.ok) throw new Error('Could not create Drive folder.'); return res.json(); };
  D.uploadBackup = async function(file){
    const meta=LL.repo.sync.get(); let metadata={name:file.name,mimeType:'application/zip'};
    if(meta.driveBackupLocation==='PRIVATE_BACKUP'){ metadata={name:'liquidledger_master_backup.zip',parents:['appDataFolder'],mimeType:'application/zip'}; }
    else { const folder=await D.findVisibleFolder() || await D.createVisibleFolder(); metadata.parents=[folder.id]; }
    return D.uploadMultipart(metadata,file);
  };
  D.listBackups = async function(){
    const meta=LL.repo.sync.get(); let q="name contains 'liquidledger' and trashed=false";
    if(meta.driveBackupLocation==='PRIVATE_BACKUP') q="'appDataFolder' in parents and trashed=false";
    const r=await D.api('files?q='+encodeURIComponent(q)+'&spaces='+(meta.driveBackupLocation==='PRIVATE_BACKUP'?'appDataFolder':'drive')+'&fields=files(id,name,size,createdTime,modifiedTime)&orderBy=modifiedTime desc'); return r.files||[];
  };
  D.downloadBackup = async function(fileId){ const token=await LL.driveAuthManager.getToken(); const res=await fetch('https://www.googleapis.com/drive/v3/files/'+fileId+'?alt=media',{headers:{Authorization:'Bearer '+token}}); if(!res.ok) throw new Error('Backup download failed.'); return res.blob(); };
  D.deleteBackup = async function(fileId){ const token=await LL.driveAuthManager.getToken(); const res=await fetch('https://www.googleapis.com/drive/v3/files/'+fileId,{method:'DELETE',headers:{Authorization:'Bearer '+token}}); if(!res.ok) throw new Error('Backup delete failed.'); return true; };
  LL.driveBackupManager = D;
})();
