(function(){
  window.LL = window.LL || {};
  class LocalStorageManager {
    constructor(){ this.prefix = LL.APP.prefix; }
    key(name){ return this.prefix + name; }
    initializeStorage(){
      LL.Keys.forEach(k => {
        if(localStorage.getItem(this.key(k)) === null){
          const val = Object.prototype.hasOwnProperty.call(LL.Seed, k) ? LL.Seed[k] : null;
          this.writeJson(k, val);
        }
      });
      if(localStorage.getItem(this.key('seeded_v2')) !== 'true'){
        localStorage.setItem(this.key('seeded_v2'), 'true');
      }
    }
    readJson(name, fallback){
      const raw = localStorage.getItem(this.key(name));
      if(raw === null || raw === undefined){ this.writeJson(name, fallback); return fallback; }
      try { return JSON.parse(raw); } catch(e){ console.warn('Broken JSON for', name, e); return fallback; }
    }
    writeJson(name, value){ localStorage.setItem(this.key(name), JSON.stringify(value)); }
    removeJson(name){ localStorage.removeItem(this.key(name)); }
    updateJson(name, mutator, fallback){ const value=this.readJson(name, fallback); const next=mutator(value) || value; this.writeJson(name,next); return next; }
    touch(){ const m=this.readJson('sync_metadata', LL.Seed.sync_metadata); m.lastLocalUpdate=Date.now(); this.writeJson('sync_metadata',m); }
    storageReport(){
      let total=0; const rows=[];
      Object.keys(localStorage).filter(k=>k.startsWith(this.prefix)).forEach(k=>{ const bytes=(localStorage.getItem(k)||'').length*2; total+=bytes; rows.push({key:k.replace(this.prefix,''),bytes}); });
      return {total, rows:rows.sort((a,b)=>b.bytes-a.bytes)};
    }
    exportAll(){ const out={}; LL.Keys.forEach(k=>out[k]=this.readJson(k, null)); return out; }
    replaceAll(payload){ LL.Keys.forEach(k=>{ if(Object.prototype.hasOwnProperty.call(payload,k)) this.writeJson(k,payload[k]); }); this.touch(); }
    clearAll(){ Object.keys(localStorage).filter(k=>k.startsWith(this.prefix)).forEach(k=>localStorage.removeItem(k)); this.initializeStorage(); }
  }
  LL.LocalStorageManager = LocalStorageManager;
  LL.storage = new LocalStorageManager();
  LL.storage.initializeStorage();
})();
