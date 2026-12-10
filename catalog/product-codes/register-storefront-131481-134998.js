// GIDVMS permanent shop codes 131481–134998.
(() => {
  const first = 131481, last = 134998;
  const hash = 'f4ddf242314e5856ecbad424b667a881ebb3d7f5cf6f58959bdc9f0124c7a4d9';
  const source = 'https://raw.githubusercontent.com/Santehsalon-coder/gidvms-tilda-photos/92827f7ae8f55bc59192527fa11fb782cccf23e0/catalog/product-codes/storefront-131481-134998-f4ddf242314e58.json';
  const key = 'gidvms-codes-' + hash.slice(0,14);
  const verify = async text => {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    if (Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2,'0')).join('') !== hash) {
      throw Error('Product code checksum mismatch');
    }
    return JSON.parse(text);
  };
  async function load() {
    let text;
    try { text = localStorage.getItem(key); } catch {}
    if (text) { try { return await verify(text); } catch {} }
    const result = await fetch(source, {credentials:'omit'});
    if (!result.ok) throw Error('Product codes HTTP ' + result.status);
    text = await result.text();
    const batches = await verify(text);
    try { localStorage.setItem(key,text); } catch {}
    return batches;
  }
  async function register(api) {
    const batches = await load();
    const byId = new Map(), byCode = new Map(), incoming = new Set();
    for (const row of api.entries()) {
      byId.set(String(row.uid),String(row.code));
      byCode.set(String(row.code),String(row.uid));
    }
    let number = first;
    for (const batch of batches) {
      if (batch.first !== number || !Array.isArray(batch.ids)) throw Error('Invalid product code range');
      for (const raw of batch.ids) {
        const uid = String(raw), code = String(number++);
        if (!/^\d{12}$/.test(uid) || incoming.has(uid) ||
            (byId.has(uid) && byId.get(uid)!==code) || (byCode.has(code) && byCode.get(code)!==uid)) {
          throw Error('Reserved product code conflict');
        }
        incoming.add(uid);
      }
    }
    if (number !== last+1) throw Error('Product code range incomplete');
    for (const batch of batches) api.register566(batch);
  }
  function ready(attempt=0) {
    const api = window.GVSProductCodes265;
    if (api?.register566 && api.entries) register(api).catch(e=>console.warn(e));
    else if (attempt<60) setTimeout(()=>ready(attempt+1),250);
  }
  ready();
})();
