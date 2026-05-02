(function(){
  window.LL = window.LL || {};
  const F = {};
  F.profile = function(){ return LL.storage ? LL.storage.readJson('user_profile', {}) : {}; };
  F.currency = function(value, currency){ const profile=F.profile(); const c=currency || profile.currency || 'INR'; try { return new Intl.NumberFormat('en-IN',{style:'currency',currency:c,maximumFractionDigits:0}).format(Number(value)||0); } catch(e){ return c+' '+(Number(value)||0).toFixed(0); } };
  F.date = function(ts){ if(!ts) return 'Never'; return new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(Number(ts))); };
  F.dateTime = function(ts){ if(!ts) return 'Never'; return new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(Number(ts))); };
  F.month = function(ts){ return new Intl.DateTimeFormat('en-IN',{month:'short',year:'numeric'}).format(new Date(Number(ts))); };
  F.bytes = function(bytes){ bytes=Number(bytes)||0; if(bytes<1024) return bytes+' B'; if(bytes<1024*1024) return (bytes/1024).toFixed(1)+' KB'; return (bytes/1024/1024).toFixed(1)+' MB'; };
  F.cycle = function(cycle){ return LL.H.capitalize(cycle); };
  LL.F = F;
})();
