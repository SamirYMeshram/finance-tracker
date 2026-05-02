(function(){
  window.LL = window.LL || {};
  const S = () => LL.storage;
  const repo = {};
  const arrays = ['wallets','transactions','categories','budgets','goals','bills','subscriptions','pending_operations','conflict_log','receipt_media'];
  arrays.forEach(key=>{
    repo[key] = {
      all(){ return S().readJson(key, []); },
      save(items){ S().writeJson(key, items); S().touch(); return items; },
      get(id){ return this.all().find(x=>x.id===id) || null; },
      add(item, entityType){ const rows=this.all(); const now=Date.now(); const next={...item, id:item.id || LL.H.id(({wallets:'wallet',transactions:'transaction',categories:'category',budgets:'budget',goals:'goal',bills:'bill',subscriptions:'subscription',pending_operations:'operation',conflict_log:'conflict',receipt_media:'media'}[key] || key.replace(/s$/,''))), createdAt:item.createdAt||now, updatedAt:now}; rows.push(next); this.save(rows); if(entityType) repo.addPending(entityType,next.id,'CREATE'); return next; },
      update(id, patch, entityType){ const now=Date.now(); let changed=null; const rows=this.all().map(x=>{ if(x.id!==id) return x; changed={...x,...patch,updatedAt:now}; return changed; }); this.save(rows); if(entityType) repo.addPending(entityType,id,'UPDATE'); return changed; },
      remove(id, entityType){ const rows=this.all().filter(x=>x.id!==id); this.save(rows); if(entityType) repo.addPending(entityType,id,'DELETE'); }
    };
  });
  repo.profile = { get(){ return S().readJson('user_profile', LL.Seed.user_profile); }, save(patch){ const now=Date.now(); const current=this.get(); const next={...current,...patch,updatedAt:now}; S().writeJson('user_profile',next); S().touch(); repo.addPending('user_profile', next.id || 'user_local','UPDATE'); return next; } };
  repo.sync = { get(){ return S().readJson('sync_metadata', LL.Seed.sync_metadata); }, save(patch){ const next={...this.get(),...patch,lastLocalUpdate:patch.lastLocalUpdate || this.get().lastLocalUpdate}; S().writeJson('sync_metadata',next); return next; }, success(file){ return this.save({lastDriveSync:Date.now(),lastDriveFileId:file.id||null,lastBackupFileName:file.name||null,lastSyncStatus:'SYNCED',lastSyncError:null,driveConnected:true}); }, fail(msg){ return this.save({lastSyncStatus:'FAILED',lastSyncError:msg||'Sync failed'}); } };
  repo.addPending = function(entityType, entityId, operationType){
    const ops = S().readJson('pending_operations', []);
    ops.push({id:LL.H.id('op'),entityType,entityId,operationType,timestamp:Date.now(),synced:false});
    S().writeJson('pending_operations', ops.slice(-500));
  };
  repo.clearPending = function(){ S().writeJson('pending_operations', []); };
  repo.walletName = function(id){ const w=repo.wallets.get(id); return w ? w.name : 'Unknown wallet'; };
  repo.categoryName = function(id){ const c=repo.categories.get(id); return c ? c.name : 'Uncategorized'; };
  repo.signedAmount = function(tx){ if(tx.type==='INCOME' || tx.type==='REFUND') return Math.abs(Number(tx.amount)||0); if(tx.type==='EXPENSE') return -Math.abs(Number(tx.amount)||0); return Number(tx.amount)||0; };
  repo.adjustWallet = function(walletId, delta){ if(!walletId) return; const w=repo.wallets.get(walletId); if(!w) return; repo.wallets.update(walletId,{balance:(Number(w.balance)||0)+delta},null); };
  repo.addTransaction = function(input){ const tx={...input,amount:Number(input.amount)||0,syncStatus:'PENDING',dateTime:Number(input.dateTime)||Date.now(),tags:Array.isArray(input.tags)?input.tags:String(input.tags||'').split(',').map(t=>t.trim()).filter(Boolean)}; const added=repo.transactions.add(tx,'transaction'); repo.adjustWallet(added.walletId, repo.signedAmount(added)); return added; };
  repo.updateTransaction = function(id, patch){ const old=repo.transactions.get(id); if(!old) return null; repo.adjustWallet(old.walletId, -repo.signedAmount(old)); const next={...old,...patch,amount:Number(patch.amount ?? old.amount)||0,dateTime:Number(patch.dateTime ?? old.dateTime)||Date.now(),syncStatus:'PENDING'}; const saved=repo.transactions.update(id,next,'transaction'); repo.adjustWallet(saved.walletId, repo.signedAmount(saved)); return saved; };
  repo.deleteTransaction = function(id){ const old=repo.transactions.get(id); if(old) repo.adjustWallet(old.walletId, -repo.signedAmount(old)); repo.transactions.remove(id,'transaction'); };
  repo.markBillPaid = function(id){ const b=repo.bills.get(id); if(!b) return; repo.bills.update(id,{isPaid:!b.isPaid},'bill'); if(!b.isPaid){ repo.addTransaction({walletId:b.walletId,categoryId:b.categoryId,type:'EXPENSE',title:b.title,amount:b.amount,note:'Bill payment',tags:['bill'],dateTime:Date.now(),isRecurring:b.repeatType!=='NONE',isBusiness:false}); } };
  LL.repo = repo;
})();
