(function(){
  window.LL = window.LL || {};
  const Auth = { token:null, tokenClient:null };
  Auth.loadGis = function(){
    return new Promise((resolve,reject)=>{ if(window.google && google.accounts && google.accounts.oauth2) return resolve(); const s=document.createElement('script'); s.src='https://accounts.google.com/gsi/client'; s.async=true; s.defer=true; s.onload=resolve; s.onerror=()=>reject(new Error('Google Identity Services could not load.')); document.head.appendChild(s); });
  };
  Auth.ensureClient = async function(){
    if(LL.Google.CLIENT_ID.includes('PASTE_YOUR')) throw new Error('Add your Google OAuth Web Client ID in js/core/constants.js first.');
    await Auth.loadGis();
    if(!Auth.tokenClient){ Auth.tokenClient=google.accounts.oauth2.initTokenClient({client_id:LL.Google.CLIENT_ID,scope:LL.Google.SCOPES,callback:function(resp){ if(resp && resp.access_token){ Auth.token=resp.access_token; LL.repo.sync.save({driveConnected:true,lastSyncError:null}); } }}); }
  };
  Auth.connect = async function(){ await Auth.ensureClient(); return new Promise((resolve,reject)=>{ Auth.tokenClient.callback=function(resp){ if(resp && resp.access_token){ Auth.token=resp.access_token; LL.repo.sync.save({driveConnected:true,lastSyncStatus:'PENDING',lastSyncError:null}); resolve(resp); } else reject(new Error('Drive authorization failed.')); }; Auth.tokenClient.requestAccessToken({prompt:'consent'}); }); };
  Auth.getToken = async function(){ if(Auth.token) return Auth.token; await Auth.connect(); return Auth.token; };
  Auth.disconnect = function(){ Auth.token=null; LL.repo.sync.save({driveConnected:false,driveAccountEmail:null,lastDriveFileId:null,lastSyncStatus:'PENDING'}); };
  LL.driveAuthManager = Auth;
})();
