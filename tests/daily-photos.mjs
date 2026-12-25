import assert from 'node:assert/strict';
const original = {dia:'2026-12-01',dataUrl:'data:image/png;base64,bG9jYWw=',t:123};
const store = new Map([[original.dia,original]]);
let fail = false;
const db = {
  transaction(_name,mode) {
    if(mode==='readonly') return {objectStore(){return {getAll(){const r={result:[...store.values()]};setImmediate(()=>r.onsuccess());return r;}}}};
    const pending=[];
    const tx={error:null,objectStore(){return {add(f){pending.push(f);}}}};
    setImmediate(()=>{
      if(fail || pending.some(f=>store.has(f.dia))) { tx.error=new Error('write failed');tx.onabort();return; }
      for(const f of pending) store.set(f.dia,f);
      tx.oncomplete();
    });
    return tx;
  }
};
globalThis.window={indexedDB:true};
globalThis.indexedDB={open(){const p={result:db};setImmediate(()=>p.onsuccess());return p;}};
const FotoDia=await import('../js/fotoDia.js');
const photo=(dia,t=1)=>({dia,dataUrl:'data:image/png;base64,bmV3',t});
assert.equal(await FotoDia.importarFotos(undefined),0);
assert.equal(await FotoDia.importarFotos([photo(original.dia),photo('2026-12-02'),photo('2026-12-02'),photo('not-a-date'),{}]),1);
assert.deepEqual(FotoDia.de(original.dia),original);
assert.equal(FotoDia.de('2026-12-02').t,1);
assert.equal(store.size,2);
assert.equal(await FotoDia.importarFotos([photo('2026-12-02')]),0);
fail=true;
await assert.rejects(FotoDia.importarFotos([photo('2026-12-03')]));
assert.equal(FotoDia.de('2026-12-03'),null);
assert.equal(store.size,2);
console.log('PASS: legacy input, existing photo preserved, new photo persisted, invalid/duplicate photos ignored, transaction failure leaves memory unchanged');
