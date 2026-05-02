(function(){
  window.LL = window.LL || {};
  const C = {};
  C.bytesToBase64 = function(bytes){ let bin=''; const arr=new Uint8Array(bytes); for(let i=0;i<arr.length;i++) bin += String.fromCharCode(arr[i]); return btoa(bin); };
  C.base64ToBytes = function(base64){ const bin=atob(base64); const arr=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) arr[i]=bin.charCodeAt(i); return arr; };
  C.deriveKey = async function(password, salt){
    const enc=new TextEncoder(); const keyMaterial=await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:150000, hash:'SHA-256'}, keyMaterial, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
  };
  C.encryptBlob = async function(blob, password){
    const salt=crypto.getRandomValues(new Uint8Array(16)); const iv=crypto.getRandomValues(new Uint8Array(12)); const key=await C.deriveKey(password, salt); const data=await blob.arrayBuffer();
    const encrypted=await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, data);
    const payload={format:'LiquidLedgerEncryptedBackup',version:2,createdAt:Date.now(),salt:C.bytesToBase64(salt),iv:C.bytesToBase64(iv),data:C.bytesToBase64(encrypted)};
    return new Blob([JSON.stringify(payload,null,2)], {type:'application/json'});
  };
  C.decryptFile = async function(file, password){
    const payload=JSON.parse(await file.text()); if(payload.format!=='LiquidLedgerEncryptedBackup') throw new Error('This is not a LiquidLedger encrypted backup.');
    const salt=C.base64ToBytes(payload.salt); const iv=C.base64ToBytes(payload.iv); const data=C.base64ToBytes(payload.data); const key=await C.deriveKey(password, salt);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, data); return new Blob([plain], {type:'application/zip'});
  };
  LL.cryptoManager = C;
})();
