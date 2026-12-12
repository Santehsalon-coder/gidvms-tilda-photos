const base = '/product/_assets/';
const assetEndpoint = 'https://preview.gidvms.ru/product/_assets/asset.php';
const callPattern = /^GVSNativeBlocks\.(header|details)\((\d+),\s*document\.currentScript\);?$/;
const writePattern = /<script\b[^>]*>\s*document\.write\(\s*window\.GVSNativeBlocks\.(header\.markup|details\.tail)\s*\)\s*;?\s*<\/script\s*>/gi;
const parse = source => new DOMParser().parseFromString(source, 'text/html');
const packages = new Map();

function loadScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const finish = error => {
      clearTimeout(timer);
      script.onload = script.onerror = null;
      script.remove();
      if (error) reject(error); else resolve();
    };
    const timer = setTimeout(() => finish(new Error('Истёк срок загрузки частей каталога')), 12000);
    script.onload = () => finish();
    script.onerror = () => finish(new Error('Не удалось получить части каталога'));
    script.src = src;
    script.integrity = integrity;
    script.crossOrigin = 'anonymous';
    document.head.append(script);
  });
}

async function getPackage(tag, key) {
  if (!tag) throw new Error('В источнике отсутствует пакет '+key);
  const url = new URL(tag.getAttribute('src'), location.origin);
  const name = url.searchParams.get('file') || url.pathname.split('/').pop();
  const integrity = tag.getAttribute('integrity') || '';
  if (!new RegExp('^'+key+'-[a-f0-9]{64}\\.js$').test(name) || !/^sha384-[a-zA-Z0-9+/]{64}$/.test(integrity) ||
      (url.origin+url.pathname!==assetEndpoint && (url.origin!==location.origin || url.pathname!==base+name))) {
    throw new Error('Не удалось проверить источник каталога');
  }
  if (packages.has(integrity)) return packages.get(integrity);
  const promise = (async () => {
    let lastError;
    for (const address of new Set([url.href, new URL(base+name, location.origin).href])) {
      try {
        await loadScript(address, integrity);
        const render = window.GVSNativeBlocks?.[key];
        if (typeof render !== 'function') throw new Error('Пакет каталога не запущен');
        return render;
      } catch (error) { lastError=error; }
    }
    throw lastError;
  })();
  packages.set(integrity,promise);
  try { return await promise; } catch (error) { packages.delete(integrity); throw error; }
}

function patchEntry(view) {
  // The storefront's packed header defers the shop on '/'. A dedicated category mounts it immediately.
  const start='node.textContent=tag==="script"&&parts[i].includes("window.GVSEntry314=';
  const end=';slot.replaceWith(node);';
  for (const script of view.querySelectorAll('script:not([src])')) {
    const code=script.textContent, from=code.indexOf(start);
    if(from<0)continue;
    const to=code.indexOf(end,from);
    if(to<0)continue;
    window.GVSInstallEntryPart ??= part => {
      if(!part.includes('window.GVSEntry314={route,landing:'))return part;
      return part.replace("const route=keys.some(k=>p.has(k))||p.get('cart')==='1'||!!p.get('q')?.trim();",'const route=true;')
                 .replace("landing:location.pathname==='/'&&!location.hash&&!route",'landing:false');
    };
    script.textContent=code.slice(0,from)+'node.textContent=window.GVSInstallEntryPart(parts[i])'+code.slice(to);
  }
}

async function buildDocument(source, required, readNative) {
  if(typeof source!=='string' || source.length>6000000)throw new Error('Неожиданный размер исходной страницы');
  const packed=/<script\b[^>]*>\s*(?:GVSNativeBlocks\.(?:header|details)\(|document\.write\(\s*window\.GVSNativeBlocks\.)/i.test(source);
  let view=packed ? parse(source) : await readNative(source);
  const page=view.querySelector('#allrecords');
  if(page?.dataset.tildaProjectId!=='25163343' || page.dataset.tildaPageId!=='214257109')throw new Error('Не найдена главная страница магазина');
  const manifests=[...view.querySelectorAll('script[src][integrity]')];
  const keys=new Set();
  for(const node of view.querySelectorAll('script:not([src])')){
    const code=node.textContent.trim(), call=callPattern.exec(code);
    if(call)keys.add(call[1]);
    if(/^document\.write\(\s*window\.GVSNativeBlocks\.(header\.markup|details\.tail)\s*\)\s*;?$/.test(code))keys.add(code.includes('details.tail')?'details':'header');
  }
  if(keys.size){
    const render={};
    await Promise.all([...keys].map(async key=>{
      const tag=manifests.find(el=>{
        const u=new URL(el.getAttribute('src'),location.origin);
        return (u.searchParams.get('file')||u.pathname.split('/').pop()).startsWith(key+'-');
      });
      render[key]=await getPackage(tag,key);
    }));
    // The tail spans several sibling Tilda records. Expand it before HTML parsing closes their parent elements.
    source=source.replace(writePattern,(_,property)=>{
      const [key,field]=property.split('.'),html=render[key]?.[field];
      if(typeof html!=='string')throw new Error('В пакете не найдена разметка каталога');
      return html;
    });
    view=parse(source);
    for(const node of view.querySelectorAll('script')){
      const code=node.textContent.trim(), call=callPattern.exec(code);
      if(call){render[call[1]](Number(call[2]),node);continue;}
      if(manifests.some(el=>el.getAttribute('src')===node.getAttribute('src')) && node.hasAttribute('src')){
        const u=new URL(node.getAttribute('src'),location.origin);
        if(/^(header|details)-[a-f0-9]{64}\.js$/.test(u.searchParams.get('file')||u.pathname.split('/').pop()))node.remove();
      }else if(/^if\(!window\.GVSNativeBlocks\?\.(header|details)\)document\.write\(/.test(code)){node.remove();}
    }
    patchEntry(view);
  }
  if(!required.every(id=>view.getElementById(id)))throw new Error('Не все блоки каталога опубликованы');
  return view;
}

export async function readCatalog(required, request, readNative=parse) {
  const fetchHome=({signal})=>fetch('/',{credentials:'same-origin',cache:'default',signal});
  const getText=async (load, controller)=>{
    const reply=await load(controller);
    if(!reply.ok)throw new Error('Главная страница: HTTP '+reply.status);
    return reply.text();
  };
  const embedded=document.getElementById('gvs-catalog-template');
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),20000);
  let primary;
  try {
    try {
      primary=await getText(request || fetchHome,controller);
      return await buildDocument(primary,required,readNative);
    }catch(error){
      if(!embedded)throw error;
    }
    const snapshot=JSON.parse(embedded.textContent);
    if(snapshot!==primary)return await buildDocument(snapshot,required,readNative);
    return await buildDocument(await getText(fetchHome,controller),required,readNative);
  }
  finally{clearTimeout(timer);}
}
