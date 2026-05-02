(function(){
  window.LL = window.LL || {};
  const S = {};
  S.shouldRun = function(){ const meta=LL.repo.sync.get(); if(!meta.driveConnected || meta.syncFrequency==='OFF' || meta.syncFrequency==='MANUAL_ONLY') return false; const diff=Date.now()-(meta.lastDriveSync||0); const day=86400000; if(meta.syncFrequency==='DAILY') return diff>=day; if(meta.syncFrequency==='WEEKLY') return diff>=7*day; if(meta.syncFrequency==='MONTHLY') return diff>=30*day; return false; };
  S.syncNow = async function(){ try{ if(!navigator.onLine) throw new Error('You are offline. Local data remains safe.'); const meta=LL.repo.sync.get(); if(!meta.driveConnected) await LL.driveAuthManager.connect(); const file=await LL.backupManager.createBackupZip(); const uploaded=await LL.driveBackupManager.uploadBackup(file); LL.repo.sync.success({id:uploaded.id,name:uploaded.name}); LL.repo.clearPending(); return {success:true,message:'Backup synced to Google Drive.'}; } catch(e){ LL.repo.sync.fail(e.message); return {success:false,message:e.message}; } };
  S.checkAndRunScheduledSync = async function(){ if(S.shouldRun()){ const res=await S.syncNow(); if(window.LL && LL.ui) LL.ui.toast(res.success?'Scheduled backup complete':'Scheduled backup failed', res.message); } };
  LL.driveSyncService = S;
})();
