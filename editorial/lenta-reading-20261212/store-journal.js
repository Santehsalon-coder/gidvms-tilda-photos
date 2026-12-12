(()=>{
 'use strict';
 if(window.gidJournalInstalled)return;window.gidJournalInstalled=true;
 const base='https://lk.gidvms.ru/journal/',paths={video:'/?obzory=all',publikatsii:'/publikatsii',lenta:'/lenta'};
 const labels={video:'Видеообзоры',publikatsii:'Публикации',lenta:'Лента'};
 const notes={video:'Помогаем выбрать сантехнику',publikatsii:'Фото и советы по темам',lenta:'Новые посты и обсуждения'};
 const icons={video:'<path fill="currentColor" stroke="none" d="M9 5.5c-.7-.4-1.5.1-1.5.9v11.2c0 .8.8 1.3 1.5.9l9-5.6c.6-.4.6-1.3 0-1.7Z"/>' ,publikatsii:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>',lenta:'<rect x="6" y="3" width="15" height="13" rx="2"/><path d="M3 8v12h14"/><path d="M9 10h8"/>'};
 const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
 /* Этот модуль подключается вместе с оболочкой публикаций. */
const publications = (() => {
  const script = document.currentScript;
  const assets = script?.dataset.covers || document.querySelector('[data-gp-assets]')?.dataset.gpAssets || '';
  const summaries = {"shajj5xhf1":["Зачем мы снимаем каждую отправку",0,1,22,1],"a90im1d0y1":["5 идей для маленькой ванной",6,0,0,1],"m2fogmsac1":["Синяя ванна «София» и раковина RAL 5002",7,0,0,0],"m31ecxz3e1":["Как ответить на плохой отзыв",0,1,31,1],"t0yettjeh1":["Ванна или душевая в маленькой ванной",2,0,0,0],"lgozyl37t1":["Полотенцесушитель Terminus Noto в матовой меди",8,0,0,0],"5li09p0ff1":["Как выбрать сантехнику для ванной: четыре обзора",1,0,0,1],"ecds42gih1":["Плюшевая сантехника в игровом автомате",0,1,5,0],"kl321vdtp1":["От грузчика до своего магазина сантехники",1,1,0,1],"4gg4z406h1":["Михаил Арсенюк на конференции «Авито По Делу»",5,1,0,0],"2ni8tofnk1":["Тумба с раковиной Эстет «Даллас» над стиральной машиной",10,0,0,0],"6xela5c5x1":["Ванна и раковина с покрытием «Мраморная крошка»",0,1,196,1],"y3smnk8fr1":["Арочное зеркало с логотипом и стихотворением для ресторана",0,1,34,0],"ugcvzykcj1":["Двойная кухонная мойка Splenka S706.7843.09 в графите",0,1,94,1],"na98y8a491":["Зеркало в двойной раме цвета матового золота",0,2,0,0],"r3dh33sgj1":["Кухонная мойка Raglo R701.6050.05 в сатине",0,1,101,1],"c8vdiu47f1":["Terminus Ното 100 × 50 в сатиновом никеле",0,1,68,0],"ijcx0v4ga1":["Круглый зеркальный шкаф с корпусом из МДФ",0,1,150,1],"i8z1ejcve1":["Зеркало с подсветкой в раме из МДФ",0,1,166,0],"ue9izboks1":["Мойка Raglo R700.5050.03 в сатиновом золоте",0,1,174,0],"j1pcpvnmv1":["Два зеркала для спальни и гардеробной",0,1,28,0],"3u2vh1ixy1":["Поздравление магазина с Днём Победы",1,0,0,1],"6vd2rscll1":["Прямоугольное зеркало с подсветкой над двумя раковинами",7,0,0,0],"ysv7ounyh1":["Пристенная ванна из искусственного камня Gold Matt",6,1,0,0],"oca23hr4b1":["Графитовый смеситель Raglo R85.62.09 для кухни",7,0,0,0],"deekro6al1":["Инсталляция GROHE Rapid с Logan Duo и золотой кнопкой",10,0,0,0],"a6mdxiof11":["Ванна из искусственного камня с отделкой под камень",8,0,0,0],"83n2zm29e1":["Фигурное зеркало с подсветкой по контуру",6,0,0,0],"c0tu7ddll1":["Канал «Гид в мире сантехники» в MAX",0,0,0,0],"18nhoehz11":["Вертикальный полотенцесушитель 120 × 27 в графите",0,1,73,0],"u94jv6xcv1":["Как подобрать раковину-столешницу над стиральной машиной",9,0,0,0],"k3rmncons1":["Открытие канала магазина сантехники в MAX",0,0,0,0],"i60z2sxsi1":["Полукруглое зеркало 170 × 85 с подсветкой",5,0,0,0],"o2r8idmn21":["Акриловая ванна Aquanet Bright 145 × 70",6,0,0,1],"mnr4pf1me1":["Душевая система Gappo G2407-3 в золотистой отделке",9,1,0,0],"nrsyp8lsr1":["Зеркало 80 × 90 с нейтральной фронтальной подсветкой",10,0,0,0],"u1heo50yu1":["Зеркало с логотипом для офиса, салона или ресторана",10,0,0,1],"8jubthnly1":["Белая ванна из литьевого мрамора с мелкими блёстками",5,1,0,0],"9k91cu0xh1":["Матовая ванна «Чарли» из литьевого мрамора",10,0,0,0],"ks4oh1oyx1":["Напольная керамическая раковина «Эстетика»",8,0,0,0],"dnntn1drr1":["Магазин сантехники в подборке MOS MEBEL",0,9,0,0],"ja41sg8yg1":["Спасибо за рекомендации нашего магазина",0,0,0,0],"1suvh8sig1":["Как проверить инсталляцию GROHE Rapid перед покупкой",0,1,287,0],"d8z3n63ys1":["Раковина «Интегра 70» с литой столешницей",8,0,0,0],"pohav176b1":["Дизайнер Вера: интерьеры и производство мебели",0,1,17,0],"x5jvx7az91":["Ванна «София» с отделкой «Гранд 008»",0,1,261,0],"50feoy9di1":["Зеркало «Мишка» с подсветкой",4,2,0,0],"3k3ybbk4i1":["Зеркальный шкаф «Милла» с подсветкой",0,1,134,0],"6pskvs22l1":["Инсталляция TECE Basic Now с унитазом Logan Uno",9,0,0,0],"zuk57jnmn1":["Зеркальный шкаф с парящей подсветкой",8,1,0,0],"pxu5po4ys1":["Как выбрать отделку и подсветку зеркального шкафа",0,1,193,0],"7slnrvvno1":["Раковина над стиральной машиной 60 × 55 или 60 × 60",6,0,0,0],"kyb0bxj591":["Как выбрать вертикальный электрический полотенцесушитель",0,1,169,0],"hcsz0ea1c1":["Как выбрать ванну из искусственного камня",0,1,261,0],"anx2j3brn1":["Деревянная обрешётка для тумбы с раковиной",0,1,30,0],"gtyc5olna1":["На что смотреть при выборе зеркала с подсветкой",0,1,48,0],"ska5klint1":["Три вида подсветки зеркала для ванной",0,1,54,0],"04nnj4oby1":["Зеркало с пятикратной увеличительной линзой",4,1,0,0],"9vv51tegu1":["Серая ванна Эстет «Дельта» в цвете RAL 7046",9,1,0,0],"mgx6vvh251":["Как мы упаковываем ванны, унитазы, зеркала и мебель",0,1,38,0],"tgmirynu91":["Душевой комплект Gappo G7117-9 в графите",6,0,0,0],"79gebkrpp1":["Зеркало высотой 80 см с фронтальным светом и диммером",9,0,0,0],"gryuxa5491":["Зеркало с индивидуальной надписью, рисунком или логотипом",0,1,60,0],"r99yhjygs1":["Сенсор и яркость у зеркала с фронтальной подсветкой",9,0,0,0],"h7nnhea7u1":["Настенный смеситель Gappo G1017-13 в сатиновом золоте",8,0,0,0],"5yo2g6lm11":["Ванна Эстет «Дельта» с хромированными блёстками",0,1,51,0],"2fvsh4dtf1":["Душ Gappo скрытого монтажа: матовое золото и графит",7,0,0,0],"v7s4il8ff1":["Аксессуары Boheme и Boheme Uno для ванной",10,0,0,0],"7xuojbe841":["Как найти магазин «Гид в мире сантехники» в Москве",0,0,0,0]};
  const playerURLs = {"https://lk.gidvms.ru/journal/media/tg-204/01-player.html": "https://rutube.ru/play/embed/bb657e9f277c08afbd0b0c43913733b8/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-579/01-player.html": "https://rutube.ru/play/embed/af253ba4941ee1b9e971e32e154a9376/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-564/01-player.html": "https://rutube.ru/play/embed/49cfe5c64267f93970e6cc59048d0a8b/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-201/01-player.html": "https://rutube.ru/play/embed/b7efb7bd876ac3e444e38fad2e5daac7/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-593/01-player.html": "https://rutube.ru/play/embed/466001cf935e7d59cf8fcc5f8a134ca9/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-143/01-player.html": "https://rutube.ru/play/embed/74736f9667e462b4dda3b03fcb089b60/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-588/01-player.html": "https://rutube.ru/play/embed/4541767f3b88f49e25b5f0099e14efbf/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-254/04-player.html": "https://rutube.ru/play/embed/bab443d2b7140c3ab76e44da7bcd671e/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-580/01-player.html": "https://rutube.ru/play/embed/704301cbac1d0807bfef9d712161adbb/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-368/09-player.html": "https://rutube.ru/play/embed/b7efb7bd876ac3e444e38fad2e5daac7/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-307/01-player.html": "https://rutube.ru/play/embed/ae27c0d52a35b888815c2f34617f140f/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-589/01-player.html": "https://rutube.ru/play/embed/47d72be5b87232b5fe7a7950a77dcc2a/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-391/01-player.html": "https://rutube.ru/play/embed/a4e470391ccc29318e18fa477c2904d5/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-176/01-player.html": "https://rutube.ru/play/embed/55fc705d8f29bbd0b6ea655a6adb5151/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-578/01-player.html": "https://rutube.ru/play/embed/bbc7ceef80b01d44795f35b5a50e1a13/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-492/01-player.html": "https://rutube.ru/play/embed/c15d615c7aaef954400ff0b45f24dcda/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-595/01-player.html": "https://rutube.ru/play/embed/d48d6a1282b52e8b45eb65bbaabd7087/?autoplay=true", "https://lk.gidvms.ru/journal/media/tg-589/02-player.html": "https://rutube.ru/play/embed/1c6967cda2f2f46407daee40871a2c15/?autoplay=true"};
  const prepared = new WeakSet();
  const postMedia = new WeakMap();
  const firstIds = new Set(['shajj5xhf1','a90im1d0y1','m2fogmsac1','m31ecxz3e1']);
  const seedKey = 'gid-publications-first-v1';
  const review = 'https://lk.gidvms.ru/journal/review-631-v11.webp';
  const firstSource = () => document.getElementById('gp-first-template')?.content || document.getElementById('gp-first-source');
  function clock(n) { return Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2,'0'); }
  function badge(photos,videos,seconds) {
    if (videos && photos) return photos + ' фото · ' + videos + ' видео';
    if (videos) return videos === 1 ? (seconds ? 'Видео · ' + clock(seconds) : 'Видео') : videos + ' видео';
    return photos ? photos + ' фото' : 'Публикация';
  }
  function decorateCard(card, index) {
    const id = card.dataset.post, info = summaries[id];
    let img = card.querySelector(':scope > img');
    const marker = card.querySelector(':scope > b');
    const name = info?.[0] || card.querySelector('.gp-title')?.textContent || card.getAttribute('aria-label') || img?.alt || '';
    if (!name) return;
    card.classList.add('gp-card');
    const explicit = card.dataset.mediaCount && Number(card.dataset.mediaCount);
    const kind = card.dataset.gpKind || marker?.textContent.trim();
    if(kind)card.dataset.gpKind=kind;
    const type = card.dataset.gpMeasured || (info ? badge(info[1],info[2],info[3]) : explicit && kind==='▣' ? explicit+' фото' : kind==='▶' ? 'Видео' : kind==='▣' ? 'Альбом' : 'Публикация');
    let title = card.querySelector('.gp-title');
    if (!title) {
      title=document.createElement('span');title.className='gp-title';
      const format=document.createElement('span');format.className='gp-badge';
      card.append(title,format);
    }
    title.textContent=name; card.querySelector('.gp-badge').textContent=type;
    card.setAttribute('aria-label',name+' · '+type);
    if (!img) return;
    if (assets && firstIds.has(id) && !img.dataset.gpThumb) {
      const original = id==='m31ecxz3e1' ? review : img.getAttribute('src');
      img.dataset.gpThumb='1';img.dataset.gpOriginal=original;
      img.src=assets+id+'.webp';
    }
    img.width=456;img.height=608;img.decoding='async';
    const slots = matchMedia('(max-width:1024px)').matches ? 3 : 4;
    img.loading=index<slots ? 'eager' : 'lazy';
    img.fetchPriority=index<slots ? 'high' : 'auto';
    if (prepared.has(img)) return;
    prepared.add(img);
    const loaded=()=>card.classList.toggle('gp-readable',Boolean(info?.[4] && img.complete && img.naturalWidth));
    img.addEventListener('load',loaded);
    img.addEventListener('error',()=>{
      card.classList.remove('gp-readable');
      if(img.dataset.gpOriginal && img.src!==img.dataset.gpOriginal){const original=img.dataset.gpOriginal;delete img.dataset.gpOriginal;img.src=original;}
    });
    loaded();
  }
  function prepareGrid(root) {
    const grid=root?.querySelector(':scope > .j-grid');if(!grid)return;
    root.classList.add('gp-grid');
    [...grid.querySelectorAll('a.j-card')].forEach(decorateCard);
  }
  function remember(root,url) {
    const q=new URL(url).searchParams;
    if(q.has('cat')||Number(q.get('page')||1)!==1)return;
    const rows=[...root.querySelectorAll('.j-grid > .j-card')].slice(0,4).map(c=>({
      id:c.dataset.post, name:c.querySelector('.gp-title')?.textContent||'', badge:c.querySelector('.gp-badge')?.textContent||'',
      href:c.href, cover:c.querySelector('img')?.src||'', original:c.querySelector('img')?.dataset.gpOriginal||'', printed:!!summaries[c.dataset.post]?.[4]
    }));
    if(rows.length===4)try{sessionStorage.setItem(seedKey,JSON.stringify({time:Date.now(),rows}));}catch{}
  }
  function wireGrid(root,url) {
    const grid=root.querySelector(':scope > .j-grid');if(!grid)return;
    prepareGrid(root); remember(root,url);
    const observe=new MutationObserver(records=>{
      for(const r of records)for(const card of r.addedNodes)if(card.nodeType===1&&card.matches('a.j-card'))decorateCard(card,[...grid.children].indexOf(card));
    });
    observe.observe(grid,{childList:true});
    const waiting=[],queued=new WeakSet();let busy=0;
    async function readNext(){
      while(busy<2&&waiting.length){
        const card=waiting.shift();if(!card.isConnected)continue;
        const url=new URL(card.dataset.detail||location.href);
        if(url.origin!=='https://lk.gidvms.ru'||url.pathname!=='/journal/stream-v10.php')continue;
        busy++;
        try{
          const reply=await fetch(url,{credentials:'omit'});
          if(!reply.ok)continue;
          const doc=new DOMParser().parseFromString(await reply.text(),'text/html');
          const article=doc.querySelector('.j-open-post');
          if(article?.dataset.post!==card.dataset.post)continue;
          const frames=JSON.parse(article.querySelector('.j-stage')?.dataset.media||'[]');
          card.dataset.gpMeasured=badge(frames.filter(f=>f.kind==='photo').length,frames.filter(f=>f.kind==='video').length,0);
          if(card.isConnected)decorateCard(card,[...grid.children].indexOf(card));
        }catch{}finally{busy--;}
      }
    }
    const visible=new IntersectionObserver(entries=>{
      for(const row of entries)if(row.isIntersecting){visible.unobserve(row.target);waiting.push(row.target);}
      readNext();
    },{root:root.closest('.gj-content')});
    function discover(card){if(!summaries[card.dataset.post]&&!queued.has(card)){queued.add(card);visible.observe(card);}}
    grid.querySelectorAll('a.j-card').forEach(discover);
    new MutationObserver(records=>{for(const r of records)for(const card of r.addedNodes)if(card.nodeType===1&&card.matches('a.j-card'))discover(card);}).observe(grid,{childList:true});
  }
  function safeLink(text,base) {
    try{const u=new URL(text,location.origin);return u.protocol==='https:'&&base.includes(u.hostname)?u.href:'';}catch{return '';}
  }
  function seed(content,url) {
    if(content.firstElementChild||!firstSource())return;
    const params=new URL(url).searchParams;
    if(params.get('cat')||Number(params.get('page')||'1')!==1)return;
    const original=firstSource().querySelector('.gp-seed');if(!original)return;
    const root=original.cloneNode(true),grid=root.querySelector('.j-grid');
    let cached;
    try{const data=JSON.parse(sessionStorage.getItem(seedKey));if(data&&Date.now()-data.time<1800000&&data.rows?.length===4)cached=data.rows;}catch{}
    if(cached){
      for(const [i,row] of cached.entries()){
        const link=safeLink(row.href,[location.hostname,'gidvms.ru']);if(!link || !new URL(link).pathname.startsWith('/post/'))continue;
        const card=grid.children[i];card.href=link;card.dataset.post=row.id;
        card.querySelector('.gp-title').textContent=row.name;card.querySelector('.gp-badge').textContent=row.badge;
        card.setAttribute('aria-label',row.name+' · '+row.badge);
        const img=card.querySelector('img'),src=safeLink(row.cover,['raw.githubusercontent.com','cdn.jsdelivr.net','lk.gidvms.ru','static.tildacdn.com','optim.tildacdn.com',location.hostname]);
        if(src)img.src=src;else img.remove();
        if(img){img.dataset.gpOriginal=safeLink(row.original,['lk.gidvms.ru','static.tildacdn.com','optim.tildacdn.com']);img.alt='';}
        card.dataset.gpPrinted=row.printed?'1':'0';
      }
    }
    content.replaceChildren(root);document.body.classList.add('gp-grid-mounted');
    bindSeed(root);
  }
  function bindSeed(root) {
    for(const card of root.querySelectorAll('.gp-card')){
      const img=card.querySelector('img');if(!img)continue;
      const paint=()=>card.classList.toggle('gp-readable',card.dataset.gpPrinted==='1'&&img.complete&&img.naturalWidth>0);
      img.addEventListener('load',paint);img.addEventListener('error',()=>{card.classList.remove('gp-readable');if(img.dataset.gpOriginal){const s=img.dataset.gpOriginal;delete img.dataset.gpOriginal;img.src=s;}});
      paint();
    }
    for(const arrow of root.querySelectorAll('[data-rubrics]'))arrow.onclick=()=>root.querySelector('.j-categories').scrollBy({left:Number(arrow.dataset.rubrics)*root.clientWidth*.68,behavior:'smooth'});
  }
  function productActions(post) {
    const body=post.querySelector('.j-body');if(!body)return;
    const links=[...body.querySelectorAll('a[href]')];
    const shopLink=links.find(a=>{
      let u;try{u=new URL(a.href);}catch{return false;}
      return u.hostname==='gidvms.ru' && (u.pathname.startsWith('/product/') || u.searchParams.has('gp') || u.pathname.startsWith('/tproduct/'));
    });
    if(!shopLink)return;
    const sofia=post.dataset.post==='m2fogmsac1';
    const comparison=sofia && links.find(a=>new URL(a.href).pathname==='/post/vanna-i-rakovina-s-pokrytiem-mramornaya-kroshka');
    const actions=document.createElement('div');actions.className='gp-product-actions';
    const parent=shopLink.parentElement;
    const primary=shopLink.cloneNode(true);
    primary.className='gp-cta';
    if(sofia){
      const original=new URL(shopLink.href);
      if(original.searchParams.get('gp')==='200964587333' && original.searchParams.get('gv')==='619778173503'){
        primary.href='https://gidvms.ru/product/vanna-sofiya-ral-5002-150x70-sm-glyantsevaya-tolko-vanna/104022/';
      }
    }
    primary.textContent=sofia?'Выбрать размер «Софии»':shopLink.textContent.trim();
    if(!primary.textContent || /^https?:\/\//i.test(primary.textContent))primary.textContent='Посмотреть товар';
    actions.append(primary);
    if(comparison){const secondary=comparison.cloneNode(true);secondary.className='gp-related';secondary.textContent='Сравнить с покрытием «Мраморная крошка»';actions.append(secondary);}
    if(parent.matches('p,div') && !parent.querySelector('img,video,p,div') && (parent.textContent.trim()===shopLink.textContent.trim() || (sofia && comparison?.parentElement===parent && parent.textContent.replace(shopLink.textContent,'').replace(comparison.textContent,'').replace(/[.\s]/g,'')==='Длясравненияпосмотрите,каквыглядят')))parent.remove();
    body.after(actions);
  }
  function neighbors(root){
    root.querySelectorAll('.j-post-neighbor').forEach(a=>{
      const label=a.classList.contains('j-post-prev')?'Предыдущий пост':'Следующий пост';a.setAttribute('aria-label',label);
      if(!a.querySelector('.gp-neighbor-label')){const span=document.createElement('span');span.className='gp-neighbor-label';span.textContent=label;a.append(span);}
    });
  }
  function mediaControls(post,dialog){
    const stage=post.querySelector('.j-stage'),figure=stage?.querySelector('figure');if(!figure)return;
    let frames;
    try{frames=JSON.parse(stage.dataset.media);}catch{return;}
    if(!Array.isArray(frames)||!frames.length)return;
    const count=document.createElement('span');count.className='gp-count';count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');
    if(frames.length>1){stage.append(count);stage.querySelector('output')?.setAttribute('aria-hidden','true');}
    let current=null,playButton=null,frameLaunch=false,activeIndex=-1;
    const localPlayer=src=>/^https:\/\/lk\.gidvms\.ru\/journal\/media\/tg-\d+\/\d+-player\.html$/.test(src);
    const active=()=>{const dots=[...stage.querySelectorAll('.j-frame-dots button')];return Math.max(0,dots.findIndex(b=>b.getAttribute('aria-current')==='true'));};
    function stop(restore=true){
      if(current?.tagName==='VIDEO')current.pause();
      if(current?.tagName==='IFRAME'&&frameLaunch){
        frameLaunch=false;current.removeAttribute('src');if(restore)setCover(frames[activeIndex],current);else current.remove();
      }
    }
    function makeButton(onClick) {
      const b=document.createElement('button');b.type='button';b.className='gp-play';b.setAttribute('aria-label','Воспроизвести видео');
      b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3.8 21 12 7 20.2Z"/></svg>';
      b.addEventListener('click',onClick);stage.append(b);return b;
    }
    function setCover(frame,el) {
      if(!frame||el.localName!=='iframe')return;
      el.remove();
      if(frame.poster){const poster=document.createElement('img');poster.className='gp-poster';poster.alt=frame.alt||'';poster.src=frame.poster;figure.replaceChildren(poster);}
      if(playButton)playButton.hidden=false;
    }
    function refresh(){
      const i=active(),frame=frames[i];if(!frame)return;
      if(frames.length>1){const label=(frames.every(f=>f.kind==='photo')?'Фото ':'Кадр ')+(i+1)+' из '+frames.length;if(count.textContent!==label)count.textContent=label;}
      if(i===activeIndex&&current)return;
      if(current?.tagName==='VIDEO')current.pause();
      playButton?.remove();playButton=null;frameLaunch=false;activeIndex=i;current=figure.querySelector('img,video,iframe');
      if(!current||frame.kind!=='video')return;
      if(current.localName==='video'){
        const video=current;video.controls=false;
        const ready=()=>{if(current!==video)return;video.controls=true;if(playButton)playButton.hidden=true;};
        video.addEventListener('playing',ready);
        playButton=makeButton(async()=>{
          try{video.controls=true;await video.play();ready();}
          catch{video.controls=true;if(playButton)playButton.hidden=video.error!==null;}
        });
        if(!video.paused)ready();
      }else if(current.localName==='iframe'){
        const el=current;
        playButton=makeButton(()=>{
          frameLaunch=true;const u=new URL(playerURLs[frame.src] || frame.src);
          if(u.hostname==='rutube.ru')u.searchParams.set('autoplay','true');
          if(u.hostname==='www.youtube.com'){u.searchParams.set('autoplay','1');u.searchParams.set('playsinline','1');}
          if(localPlayer(u.href))u.searchParams.set('autoplay','1');
          el.src=u.href;figure.replaceChildren(el);playButton.hidden=true;el.focus({preventScroll:true});
        });
        setCover(frame,el);
      }
    }
    refresh();
    const dots=stage.querySelector('.j-frame-dots');
    if(dots)new MutationObserver(refresh).observe(dots,{subtree:true,attributes:true,attributeFilter:['aria-current']});
    const io=new IntersectionObserver(entries=>{if(entries.some(e=>!e.isIntersecting))stop();},{root:dialog.querySelector('.gj-post-slot')});
    io.observe(stage);
    postMedia.set(post,{stop,dispose:()=>{io.disconnect();stop(false);}});
  }
  function post(root,dialog){
    const article=root.querySelector('.j-open-post');
    if(!article||!dialog.classList.contains('gp-reader'))return;
    neighbors(root);
    if(article.hasAttribute('data-gp-post'))return;article.dataset.gpPost='';
    article.querySelector('h1 .j-caption-name')?.remove();
    const form=article.querySelector('.j-post-form'),heading=article.querySelector('.j-post-comments h2');
    if(form&&heading){heading.after(form);const f=form.querySelector('textarea');f.placeholder='Добавьте комментарий…';f.setAttribute('aria-label','Добавьте комментарий…');}
    productActions(article);mediaControls(article,dialog);
    dialog.setAttribute('aria-label',article.querySelector('h1')?.textContent||'Публикация');
    if(article.dataset.post==='t0yettjeh1')article.setAttribute('data-expanded','');
  }
  function watchDialog(dialog){
    if(dialog.dataset.gpObserved)return;dialog.dataset.gpObserved='';
    const slot=dialog.querySelector('.gj-post-slot');
    const observer=new MutationObserver(records=>{
      for(const r of records)for(const n of r.removedNodes)if(n.nodeType===1)n.querySelectorAll('.j-open-post').forEach(a=>postMedia.get(a)?.dispose());
      for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1&&n.matches('.j-v3'))post(n,dialog);
    });
    observer.observe(slot,{childList:true});
    dialog.addEventListener('journalclose',()=>{observer.disconnect();slot.querySelectorAll('.j-open-post').forEach(a=>postMedia.get(a)?.dispose());},{once:true});
  }
  function pause(dialog){dialog?.querySelectorAll('.j-open-post').forEach(a=>postMedia.get(a)?.stop());}
  return {seed,bindSeed,prepareGrid,wireGrid,post,watchDialog,pause};
})();

 const feedResourceRoot=new URL('.',document.currentScript.src).href;
 const feedKnown={"zachem-snimaem-zakaz-santehniki-pered-otpravkoy":"shajj5xhf1","5-idey-dlya-malenkoy-vannoy":"a90im1d0y1","sinyaya-vanna-sofiya-ral-5002":"m2fogmsac1","kak-magazin-otvechaet-na-plohie-otzyvy":"m31ecxz3e1","vanna-ili-dushevaya-v-malenkoy-vannoy":"t0yettjeh1","polotentsesushitel-terminus-noto-v-matovoy-medi":"lgozyl37t1","kak-vybrat-santehniku-dlya-vannoy-chetyre-obzora":"5li09p0ff1","plyushevaya-santehnika-v-igrovom-avtomate":"ecds42gih1","ot-gruzchika-do-svoego-magazina-santehniki":"kl321vdtp1","mihail-arsenyuk-na-konferentsii-avito-po-delu":"4gg4z406h1","tumba-s-rakovinoy-estet-dallas-nad-stiralnoy-mashinoy":"2ni8tofnk1","vanna-i-rakovina-s-pokrytiem-mramornaya-kroshka":"6xela5c5x1","arochnoe-zerkalo-s-logotipom-i-stihotvoreniem-dlya-restorana":"y3smnk8fr1","dvoynaya-kuhonnaya-moyka-splenka-s706-7843-09-v-grafite":"ugcvzykcj1","zerkalo-v-dvoynoy-rame-tsveta-matovogo-zolota":"na98y8a491","kuhonnaya-moyka-raglo-r701-6050-05-v-satine":"r3dh33sgj1","terminus-noto-100-x-50-v-satinovom-nikele":"c8vdiu47f1","kruglyy-zerkalnyy-shkaf-s-korpusom-iz-mdf":"ijcx0v4ga1","zerkalo-s-podsvetkoy-v-rame-iz-mdf":"i8z1ejcve1","moyka-raglo-r700-5050-03-v-satinovom-zolote":"ue9izboks1","dva-zerkala-dlya-spalni-i-garderobnoy":"j1pcpvnmv1","pozdravlenie-magazina-s-dnem-pobedy":"3u2vh1ixy1","pryamougolnoe-zerkalo-s-podsvetkoy-nad-dvumya-rakovinami":"6vd2rscll1","pristennaya-vanna-iz-iskusstvennogo-kamnya-gold-matt":"ysv7ounyh1","grafitovyy-smesitel-raglo-r85-62-09-dlya-kuhni":"oca23hr4b1","installyatsiya-grohe-rapid-s-logan-duo-i-zolotoy-knopkoy":"deekro6al1","vanna-iz-iskusstvennogo-kamnya-s-otdelkoy-pod-kamen":"a6mdxiof11","figurnoe-zerkalo-s-podsvetkoy-po-konturu":"83n2zm29e1","kanal-gid-v-mire-santehniki-v-max":"c0tu7ddll1","vertikalnyy-polotentsesushitel-120-x-27-v-grafite":"18nhoehz11","kak-podobrat-rakovinu-stoleshnitsu-nad-stiralnoy-mashinoy":"u94jv6xcv1","otkrytie-kanala-magazina-santehniki-v-max":"k3rmncons1","polukrugloe-zerkalo-170-x-85-s-podsvetkoy":"i60z2sxsi1","akrilovaya-vanna-aquanet-bright-145-x-70":"o2r8idmn21","dushevaya-sistema-gappo-g2407-3-v-zolotistoy-otdelke":"mnr4pf1me1","zerkalo-80-x-90-s-neytralnoy-frontalnoy-podsvetkoy":"nrsyp8lsr1","zerkalo-s-logotipom-dlya-ofisa-salona-ili-restorana":"u1heo50yu1","belaya-vanna-iz-litevogo-mramora-s-melkimi-blestkami":"8jubthnly1","matovaya-vanna-charli-iz-litevogo-mramora":"9k91cu0xh1","napolnaya-keramicheskaya-rakovina-estetika":"ks4oh1oyx1","magazin-santehniki-v-podborke-mos-mebel":"dnntn1drr1","spasibo-za-rekomendatsii-nashego-magazina":"ja41sg8yg1","kak-proverit-installyatsiyu-grohe-rapid-pered-pokupkoy":"1suvh8sig1","rakovina-integra-70-s-litoy-stoleshnitsey":"d8z3n63ys1","dizayner-vera-interery-i-proizvodstvo-mebeli":"pohav176b1","vanna-sofiya-s-otdelkoy-grand-008":"x5jvx7az91","zerkalo-mishka-s-podsvetkoy":"50feoy9di1","zerkalnyy-shkaf-milla-s-podsvetkoy":"3k3ybbk4i1","installyatsiya-tece-basic-now-s-unitazom-logan-uno":"6pskvs22l1","zerkalnyy-shkaf-s-paryaschey-podsvetkoy":"zuk57jnmn1","kak-vybrat-otdelku-i-podsvetku-zerkalnogo-shkafa":"pxu5po4ys1","rakovina-nad-stiralnoy-mashinoy-60-x-55-ili-60-x-60":"7slnrvvno1","kak-vybrat-vertikalnyy-elektricheskiy-polotentsesushitel":"kyb0bxj591","kak-vybrat-vannu-iz-iskusstvennogo-kamnya":"hcsz0ea1c1","derevyannaya-obreshetka-dlya-tumby-s-rakovinoy":"anx2j3brn1","na-chto-smotret-pri-vybore-zerkala-s-podsvetkoy":"gtyc5olna1","tri-vida-podsvetki-zerkala-dlya-vannoy":"ska5klint1","zerkalo-s-pyatikratnoy-uvelichitelnoy-linzoy":"04nnj4oby1","seraya-vanna-estet-delta-v-tsvete-ral-7046":"9vv51tegu1","kak-my-upakovyvaem-vanny-unitazy-zerkala-i-mebel":"mgx6vvh251","dushevoy-komplekt-gappo-g7117-9-v-grafite":"tgmirynu91","zerkalo-vysotoy-80-sm-s-frontalnym-svetom-i-dimmerom":"79gebkrpp1","zerkalo-s-individualnoy-nadpisyu-risunkom-ili-logotipom":"gryuxa5491","sensor-i-yarkost-u-zerkala-s-frontalnoy-podsvetkoy":"r99yhjygs1","nastennyy-smesitel-gappo-g1017-13-v-satinovom-zolote":"h7nnhea7u1","vanna-estet-delta-s-hromirovannymi-blestkami":"5yo2g6lm11","dush-gappo-skrytogo-montazha-matovoe-zoloto-i-grafit":"2fvsh4dtf1","aksessuary-boheme-i-boheme-uno-dlya-vannoy":"v7s4il8ff1","kak-nayti-magazin-gid-v-mire-santehniki-v-moskve":"7xuojbe841"};
 const safeSlug=value=>/^[\p{L}\p{N}][\p{L}\p{N}_-]*$/u.test(value||'')?value:'';
 function slugOf(url){
   try{const m=new URL(url,location.origin).pathname.match(/^\/(?:post|tpost)\/([^/]+)\/?$/);return m?safeSlug(decodeURIComponent(m[1])):'';}catch{return '';}
 }
 function feedLink(slug){
   const u=new URL(location.href);u.pathname='/lenta';
   if(slug)u.searchParams.set('post',slug);
   if(u.hash.startsWith('#j-post-'))u.hash='';
   return u.href;
 }
 function feedStart(){
   const u=new URL(location.href),slug=safeSlug(u.searchParams.get('post'));
   const state=history.state?.gidFeedPosition;
   const id=(slug&&((state?.slug===slug&&state.id)||feedKnown[slug]||(/^[a-z0-9]{10}$/.test(slug)?slug:'')))||u.searchParams.get('at')||u.hash.match(/^#j-post-([a-z0-9]+)$/)?.[1];
   return {id:/^[a-z0-9]+$/i.test(id||'')?id:'',slug};
 }
 window.gidFeedURL=feedLink;
 window.gidFeedTarget=feedStart;

 const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=base+'journal-shell-v12.css';if(!document.querySelector('link[href="'+sheet.href+'"]'))document.head.append(sheet);
 const visibleSeed=document.querySelector('#gp-first-source .gp-seed');if(visibleSeed)publications.bindSeed(visibleSeed);
 const permalink=document.getElementById('allrecords')?.dataset.tildaPostUid || '';
 const endpoint=base+'stream-v10.php',owner=window;
 let panel=null,launcher=null,section='',request=0,localHistory=[],raf=0,standalone=false,headerObserver=null;
 function tabs(nativeClose){
   const native=!!nativeClose;
   const nav=document.createElement('nav');
   nav.className='gj-section-tabs '+(native?'gj-video-tabs':'gj-tabs');
   nav.setAttribute('aria-label','Советы и обзоры');
   for(const key of ['video','publikatsii']){
     const link=document.createElement('a');
     link.href=paths[key];link.setAttribute('aria-label',labels[key]);link.setAttribute('aria-description',notes[key]);
     link.className='gj-section-tab';
     link.dataset.gj=key;
     if(native){link.dataset.gjOpen=key;if(key==='video')link.setAttribute('aria-current','page')}
     const sign=document.createElement('span');
     sign.className='gj-sign';sign.setAttribute('aria-hidden','true');sign.innerHTML=icon(key);
     const copy=document.createElement('span'),name=document.createElement('span'),note=document.createElement('span');
     copy.className='gj-tab-copy';name.className='gj-tab-name';note.className='gj-tab-note';
     name.textContent=labels[key];note.textContent=notes[key];
     copy.append(name,note);link.append(sign,copy);nav.append(link);
   }
   const close=nativeClose||document.createElement('button');
   close.type='button';close.classList.add('gj-close');close.setAttribute('aria-label','Закрыть');
   if(!nativeClose){close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'}
   nav.append(close);return nav;
 }
 function feedHeading(){
   const button=document.createElement('button');
   button.type='button';button.className='gj-feed-back';button.setAttribute('aria-label','Закрыть ленту');
   button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
   return button;
 }
 function visibleBox(selector){
   for(const el of document.querySelectorAll(selector)){
     const box=el.getBoundingClientRect();
     if(box.width>0&&box.height>0)return box;
   }
 }
 let previousPadding=null;
 const feedTrail=[];
 let pendingOrigin=null;
 function nativeOrigin(){
   const shop=document.querySelector('#gvs-shop');
   if(!shop)return null;
   const desktop=document.querySelector('#rv340-desktop-reviews[open]');
   const mobile=shop.querySelector('.gvs-mega.rv339-reviews[aria-hidden="false"] #rv339-menu');
   const node=desktop||mobile;
   if(!node)return null;
   return {type:desktop?'desktop':'mobile',journal:!!mobile?.closest('.gj-journal-video'),y:node.scrollTop,
     innerY:node.querySelector('.rv339-menu')?.scrollTop||0,focus:node.contains(document.activeElement)?document.activeElement:null};
 }
 function rememberPointer(event){
   pendingOrigin=event.target.closest?.('.gj-ribbon')?nativeOrigin():null;
 }
 window.addEventListener('pointerdown',rememberPointer,true);
 function closeNative(native){
   const shop=document.querySelector('#gvs-shop');
   if(native?.type==='desktop')document.querySelector('#rv340-desktop-reviews[open] .rv339-menu-close')?.click();
   else if(native&&shop?.classList.contains('gvs-mega-open'))shop.querySelector('.gvs-mobile-menu-btn')?.click();
 }
 function restoreNative(native){
   const shop=document.querySelector('#gvs-shop');
   if(!native||!shop)return;
   showVideoMenu(shop,native.type==='desktop'||native.journal);
   const node=native.type==='desktop'?document.querySelector('#rv340-desktop-reviews'):shop.querySelector('#rv339-menu');
   if(node){
     node.scrollTop=native.y;
     const inner=node.querySelector('.rv339-menu');if(inner)inner.scrollTop=native.innerY;
     native.focus?.focus({preventScroll:true});
   }
 }
 function lockJournal(){
   const root=document.documentElement;
   const before=root.clientWidth;
   const padding=parseFloat(getComputedStyle(document.body).paddingRight)||0;
   root.classList.add('gj-reading');
   const gained=root.clientWidth-before;
   if(gained>0){
     previousPadding=[document.body.style.getPropertyValue('padding-right'),document.body.style.getPropertyPriority('padding-right')];
     document.body.style.setProperty('padding-right',(padding+gained)+'px');
   }
 }
 function unlockJournal(){
   document.documentElement.classList.remove('gj-reading','gj-full-feed','gj-browsing-grid');
   if(previousPadding){
     const [value,priority]=previousPadding;
     if(value)document.body.style.setProperty('padding-right',value,priority);
     else document.body.style.removeProperty('padding-right');
     previousPadding=null;
   }
 }
 function frameBounds(onStandalone){
   const shop=onStandalone?'.gj-store':'#gvs-shop';
   const header=onStandalone?visibleBox(shop):visibleBox(shop+' .gh-shell')||visibleBox(shop+' .gvs-headin');
   const logo=visibleBox(onStandalone?'.gj-store .gj-brand':'#gvs-shop .gvs-logo');
   const cart=visibleBox(onStandalone?'.gj-store a[aria-label="Корзина"]':'#gvs-shop .gvs-head [aria-label="Корзина"]');
   const edge=cart||visibleBox(shop+' .gvs-chatbtn')||header;
   if(!logo||!edge||!header||edge.right<=logo.left)return null;
   return {left:logo.left,width:edge.right-logo.left,top:Math.round(Math.max(0,header.bottom))+12};
 }
 function applyFrame(el,bounds){
   if(!el||!bounds)return;
   el.style.setProperty('--gj-left',bounds.left+'px');
   el.style.setProperty('--gj-width',bounds.width+'px');
   el.style.setProperty('--gj-top',bounds.top+'px');
 }
 function position(){
   raf=0;
   const dialog=document.querySelector('#rv340-desktop-reviews.gj-framed[open]');
   if(dialog)applyFrame(dialog,frameBounds(false));
   const mobileVideo=document.querySelector('#gvs-shop.gvs-mega-open .gvs-mega.gj-journal-video');
   if(mobileVideo)applyFrame(mobileVideo,frameBounds(false));
   if(!panel)return;
   if(readingFeed()){
     document.documentElement.classList.add('gj-full-feed');
     panel.style.setProperty('--j-available',panel.clientHeight+'px');
     return;
   }
   applyFrame(panel,frameBounds(standalone));
   panel.style.setProperty('--j-available',Math.max(1,panel.clientHeight-(panel.querySelector('.gj-tabs')?.offsetHeight||0))+'px');
 }
 function queue(){if(!raf)raf=requestAnimationFrame(position)}
 const journalHeadFields = [
   ['meta[name="description"]','content'],
   ['link[rel="canonical"]','href'],
   ['meta[property="og:title"]','content'],
   ['meta[property="og:description"]','content'],
   ['meta[property="og:url"]','content']
 ];
 function captureJournalHead(){
   return {title:document.title, values:journalHeadFields.map(([selector,attr])=>document.head.querySelector(selector)?.getAttribute(attr)??null)};
 }
 function writeJournalHead(title,values){
   document.title=title;
   journalHeadFields.forEach(([selector,attr],i)=>{
     let el=document.head.querySelector(selector);
     if(values[i]===null){if(el?.dataset.journalManaged)el.remove();else el?.removeAttribute(attr);return}
     if(!el){
       const [,tag,key,value]=selector.match(/^(\w+)\[(\w+)="([^"]+)"\]$/);
       el=document.createElement(tag);el.setAttribute(key,value);el.dataset.journalManaged='1';document.head.append(el);
     }
     if(el.getAttribute(attr)!==values[i])el.setAttribute(attr,values[i]);
   });
 }
 function applyJournalPost(meta,updateAddress){
   if(!meta?.seoUrl||!meta.seoTitle)return;
   const dest=new URL(meta.seoUrl,location.origin);
   if(dest.origin!==location.origin||!dest.pathname.startsWith('/post/'))return;
   if(updateAddress&&location.pathname!==dest.pathname){
     const visible=new URL(dest);
     for(const [k,v] of new URLSearchParams(location.search))if(/^utm_/i.test(k))visible.searchParams.append(k,v);
     history.replaceState(history.state,'',visible.pathname+visible.search);
   }
   writeJournalHead(meta.seoTitle,[meta.seoDesc,dest.href,meta.seoTitle,meta.seoDesc,dest.href]);
 }
 function trackJournalFeed(node){
   const stream=node.querySelector('.j-stream');
   const entries=stream?.querySelector('.j-feed-entries');
   if(!entries||stream.dataset.tracksAddress)return;
   stream.dataset.tracksAddress='1';
   let interacted=false,timer=0;
   function update(){
     if(!interacted||postDialog||!readingFeed()||!panel.contains(node)||!stream.isConnected)return;
     const bounds=stream.getBoundingClientRect();
     const pin=node.querySelector('.j-feed-pin:not([hidden])');
     const start=Math.max(bounds.top,pin?.getBoundingClientRect().bottom||bounds.top);
     const line=start+Math.max(1,(bounds.bottom-start)*0.30);
     const active=node.querySelector('.wf-post-list [aria-current="location"]')?.dataset.feedJump;
     const article=(active && entries.querySelector('[data-feed-id="'+CSS.escape(active)+'"]')) ||
       Array.from(entries.children).find(el=>el.dataset.feedId&&el.getBoundingClientRect().bottom>line);
     if(article)applyJournalPost(article.dataset,false);
   }
   function schedule(){clearTimeout(timer);timer=setTimeout(update,100)}
   function interact(){interacted=true;schedule()}
   for(const event of ['pointerdown','touchstart','wheel','keydown','click'])node.addEventListener(event,interact,{passive:true,capture:true});
   stream.addEventListener('scroll',schedule,{passive:true});
 }
 let postOriginHead=null;
 let postDialog=null, postRevision=0;
 function dismissPost(){
   ++postRevision;
   if(!postDialog)return;
   postDialog.dispatchEvent(new Event('journalclose'));
   const dialog=postDialog;
   postDialog=null;
   dialog.querySelectorAll('video').forEach(player=>player.pause());
   dialog.close();dialog.remove();
   if(postOriginHead){writeJournalHead(postOriginHead.title,postOriginHead.values);postOriginHead=null}
 }
 function closePost(){
   if(!postDialog)return;
   const state=owner.history.state;
   if(state?.gidLinkedPost || (localHistory.length && state?.gidJournalDetail)){owner.history.back();return}
   if(localHistory.length){backInSection();return}
   if(state?.gidJournalDetail && state.section==='publikatsii' && state.gridUrl){
     const origin=new URL(state.origin||paths.publikatsii,location.origin);
     if(origin.origin===location.origin && origin.pathname.replace(/\/$/,'')===paths.publikatsii){owner.history.back();return}
     const grid=new URL(paths.publikatsii,location.origin), query=new URL(state.gridUrl,location.origin).searchParams;
     if(query.get('cat'))grid.searchParams.set('cat',query.get('cat'));
     if(Number(query.get('page'))>1)grid.searchParams.set('page',query.get('page'));
     for(const [key,value] of origin.searchParams)if(/^(utm_|yclid$|gclid$|_openstat$)/i.test(key))grid.searchParams.append(key,value);
     if(state.gidGridPosition?.id)grid.hash='j-cover-'+state.gidGridPosition.id;
     owner.history.replaceState({gidGridPosition:state.gidGridPosition},'',grid.href);
     location.reload();return;
   }
   const back=postDialog.querySelector('[data-shop-back]')?.dataset.shopBack;
   location.assign(back||paths.publikatsii);
 }
 function ensurePostDialog(){
   if(postDialog)return postDialog;
   postOriginHead=captureJournalHead();
   const dialog=document.createElement('dialog');
   dialog.className='gj-post-dialog';dialog.setAttribute('aria-label','Просмотр публикации');
   const close=document.createElement('button');close.type='button';close.className='gj-post-close';
   close.setAttribute('aria-label','Закрыть публикацию');close.textContent='×';close.autofocus=true;
   close.addEventListener('click',closePost);
   const slot=document.createElement('div');slot.className='gj-post-slot';
   dialog.append(close,slot);document.body.append(dialog);postDialog=dialog;
   dialog.addEventListener('cancel',e=>{e.preventDefault();closePost()});
   dialog.addEventListener('click',e=>{
     if(e.target===dialog||e.target===slot||e.target.matches('.j-post-overlay'))closePost();
   });
   dialog.showModal();return dialog;
 }
 async function loadPost(url,frame=0){
   const current=++postRevision;
   if(section==='publikatsii')publications.pause(postDialog);
   // Load the modal stylesheet before opening the native top layer on a cold visit.
   try{await asset('post-view-v11.css')}catch{/* Keep the native dialog available for retry or Back. */}
   if(current!==postRevision||!panel)return;
   const dialog=ensurePostDialog();
   if(section==='publikatsii'){dialog.classList.add('gp-reader');publications.watchDialog(dialog);}
   const slot=dialog.querySelector('.gj-post-slot');
   slot.setAttribute('aria-busy','true');
   if(!slot.firstElementChild){const pending=document.createElement('p');pending.className='gj-post-status';pending.setAttribute('role','status');pending.textContent='Загружаем публикацию…';slot.append(pending)}
   try{
     const [html]=await Promise.all([fetch(url,{credentials:'omit',cache:'no-store'}).then(response=>{if(!response.ok)throw Error();return response.text()}),assets(url)]);
     if(current!==postRevision||dialog!==postDialog)return;
     const page=new DOMParser().parseFromString(html,'text/html').querySelector('.j-v3');
     if(!page?.querySelector('.j-open-post'))throw Error();
     window.gidCleanEditorial?.(page);
     const node=document.importNode(page,true);
     const article=node.querySelector('.j-open-post');
     if(readingFeed()){article.dataset.canonical=feedLink(slugOf(article.dataset.canonical||node.dataset.seoUrl));node.querySelectorAll('.j-post-neighbor').forEach(a=>{const slug=slugOf(a.href);if(slug)a.href=feedLink(slug);});}
     if(document.getElementById(article.id))article.id='j-detail-'+article.dataset.post;
     slot.querySelectorAll('video').forEach(player=>player.pause());slot.replaceChildren(node);
     if(standalone)document.body.classList.add('gj-live');
     window.gidJournalReadV2(node);
     if(frame>0)node.querySelectorAll('.j-frame-dots button')[frame]?.click();
     window.gidJournalBindPost(node);
     window.gidJournalMobilePosts(dialog,node,url,closePost);
     if(section==='publikatsii')publications.post(node,dialog);
     if(section==='publikatsii'){
       const saved=history.state?.gidPostPosition;
       if(saved?.id===article.dataset.post){
         if(saved.expanded)article.setAttribute('data-expanded','');
         const reading=article.querySelector('.j-post-reading'),main=article.querySelector('.j-post-main');
         if(reading)reading.scrollTop=saved.reading;
         if(main)main.scrollTop=saved.main;
         slot.scrollTop+=node.getBoundingClientRect().top-slot.getBoundingClientRect().top+saved.offset;
       }else slot.scrollTop=0;
     }
     applyJournalPost(node.dataset,false);
     dialog.setAttribute('aria-label',node.querySelector('h1')?.textContent||'Просмотр публикации');
     if(!dialog.contains(document.activeElement))dialog.querySelector('.gj-post-close').focus({preventScroll:true});
   }catch{
     if(current!==postRevision||dialog!==postDialog)return;
     const error=document.createElement('p');error.className='gj-post-status';error.setAttribute('role','alert');
     const retry=document.createElement('button');retry.type='button';retry.textContent='Повторить';retry.onclick=()=>loadPost(url,frame);
     error.append('Не удалось загрузить публикацию. ',retry);slot.replaceChildren(error);
   }finally{if(current===postRevision)slot.removeAttribute('aria-busy')}
 }
 function removePanel(focus){
   dismissPost();
   if(!panel)return;request++;panel.remove();panel=null;unlockJournal();
   headerObserver?.disconnect();headerObserver=null;
   launcher?.setAttribute('aria-expanded','false');if(focus)launcher?.focus({preventScroll:true});launcher=null;localHistory=[];
 }
 function backInSection(){
   const prev=localHistory.pop();if(!prev||!panel)return;
   const content=panel.querySelector('.gj-content');dismissPost();
   if(content.firstElementChild!==prev.node)content.replaceChildren(prev.node);window.gidJournalFeed?.(prev.node);content.dataset.url=prev.url;(readingFeed()?content:panel).scrollTop=prev.y;
   if(prev.gridY!=null)content.scrollTop=prev.gridY;
   if(prev.streamY!=null&&prev.node.querySelector('.j-stream'))prev.node.querySelector('.j-stream').scrollTop=prev.streamY;prev.anchor.focus({preventScroll:true});if(prev.anchor.matches('.j-card'))refreshCard(prev.anchor);position();
 }
 function updateCardStats(card,counts){
   if(!card)return;
   for(const [key,label] of [['heart','Нравится'],['comments','Комментарии']]){
     const count=counts[key],stat=card.querySelector('.j-stat[data-stat="'+key+'"]');
     if(!stat||!Number.isInteger(count)||count<0)continue;
     stat.hidden=count===0;stat.setAttribute('aria-label',label+': '+count);
     stat.querySelector('span').textContent=String(count);
   }
 }
 window.addEventListener('gidjournal:stats',event=>{
   const counts=event.detail;
   if(!counts?.post)return;
   const selector='.j-card[data-post="'+CSS.escape(String(counts.post))+'"]';
   updateCardStats(panel?.querySelector(selector),counts);
   for(const item of localHistory)updateCardStats(item.node.querySelector(selector),counts);
 });
 async function refreshCard(anchor){
   try {
     const uid=encodeURIComponent(anchor.dataset.post),[rx,cm]=await Promise.all([
       fetch(base+'reactions-v3.php?post='+uid,{credentials:'include'}).then(r=>r.json()),
       fetch(base+'comments.php?post='+uid).then(r=>r.json())
     ]);
     updateCardStats(anchor,{heart:rx.counts?.heart,comments:cm.count});
   }catch{}
 }
 function closeDetail(){if(owner.history.state?.gidJournalDetail)owner.history.back();else backInSection()}
 function shut(focus){
   if(localHistory.length){closeDetail();return}
   if(readingFeed()){backFromFeed();return}
   if(standalone){location.assign(permalink?paths.publikatsii:'/');return}
   removePanel(focus);
 }
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});
 const resources=new Map();
 function asset(name){
   if(resources.has(name))return resources.get(name);
   const isCSS=name.endsWith('.css');
   const el=document.createElement(isCSS?'link':'script');
   if(isCSS){el.rel='stylesheet';el.href=base+name}else if(name==='journal-water-v14.js'){
       el.src=feedResourceRoot+'water.js';el.crossOrigin='anonymous';el.integrity='sha384-F2pQSLv05ErF88YSEvnRueWrADboEZyUnIKE+W8Qq/9SuFua3fkSUKFodXR5lYlp';
     }else{el.src=base+name}
   const ready=new Promise((resolve,reject)=>{
     el.onload=resolve;
     el.onerror=()=>{el.remove();resources.delete(name);reject(new Error('Не удалось загрузить '+name))};
   });
   resources.set(name,ready);document.head.append(el);
   return ready;
 }
 function assets(url){
   const params=new URL(url).searchParams;
   if(params.get('view')==='lenta'&&!params.has('post')){
     return Promise.all(['journal-water-v14.css','journal-water-v14.js'].map(asset));
   }
   const names=['journal-view-v11.css'];
   if(!window.gidJournalReadV2)names.push('journal-reader-v11.js');
   if(params.get('post'))names.push('post-view-v11.css','post-reader-v11.1.js');
   if(params.get('view')==='lenta'||params.get('post'))names.push('feed-view-v11.css','feed-view-v11.js');

   return Promise.all(names.map(asset));
 }
 function focusCover(hash){
   if(!hash.startsWith('#j-cover-'))return;
   const id=hash.slice('#j-cover-'.length);
   const card=panel?.querySelector('.j-card[data-post="'+CSS.escape(id)+'"]');
   if(card){card.scrollIntoView({block:'center'});card.focus({preventScroll:true})}
 }
 async function loadContent(url){
   if(new URL(url).searchParams.has('post'))return loadPost(url,Number(history.state?.frame)||0);
   const current=++request,content=panel.querySelector('.gj-content');content.dataset.loading=url;content.setAttribute('aria-busy','true');
   try{
     if(section==='publikatsii'&&!permalink)publications.seed(content,url);
     const early=window.gidLentaFirstRequest;
     const warm=early?.url===url ? early.text : null;
     if(warm)delete window.gidLentaFirstRequest;
     const opening=new URL(url).searchParams.get('opening')==='1';
     const requestHtml=()=>fetch(url,{credentials:opening?'same-origin':'omit',cache:opening?'default':'no-store'}).then(r=>{if(!r.ok)throw Error();return r.text()});
     const [html]=await Promise.all([warm ? warm.then(text=>text||requestHtml()) : requestHtml(),assets(url)]);
     if(!panel||current!==request)return;
     const page=new DOMParser().parseFromString(html,'text/html').querySelector('.j-v3');if(!page)throw Error();
     window.gidCleanEditorial?.(page);
     if(section==='publikatsii')publications.prepareGrid(page);
     const node=document.importNode(page,true);content.replaceChildren(node);content.dataset.url=url;
     if(section==='publikatsii'){publications.wireGrid(node,url);document.body.classList.add('gp-grid-mounted');}
     if(standalone)document.body.classList.add('gj-live');
     (readingFeed()?content:panel).scrollTop=0;
     window.gidJournalReadV2(node);
     if(node.querySelector('.j-feed'))window.gidJournalMountStories?.(node);
     const origin=localHistory.at(-1);
     window.gidJournalBindPost?.(node,origin?.node.querySelector('.j-card')?origin.node:null,origin?.y);
     position();
     window.gidJournalFeed?.(node);
     if(node.querySelector('.j-feed'))trackJournalFeed(node);
     const coverHash=new URL(url).hash||((standalone&&!permalink&&section!=='lenta')?location.hash:'');
     focusCover(coverHash);
     const saved=history.state?.gidGridPosition;
     if(section==='publikatsii' && !postDialog && saved?.url===url){
       const card=Array.from(node.querySelectorAll('.j-card')).find(a=>a.dataset.post===saved.id);
       if(card){
         panel.scrollTop=saved.panel;
         content.scrollTop=saved.content;
         card.focus({preventScroll:true});
       }
     }
     const hash=new URL(url).hash;if(hash){const target=document.getElementById(hash.slice(1));if(target){const stream=target.closest('.j-stream');if(stream)stream.scrollTop+=target.getBoundingClientRect().top-stream.getBoundingClientRect().top}}
     if(localHistory.length)node.querySelector('.j-post-overlay .j-back')?.focus({preventScroll:true});
   }catch{if(permalink&&standalone&&!postDialog&&!readingFeed()&&!localHistory.length&&panel&&current===request){document.body.classList.remove('gj-live');removePanel(false);return}if(panel&&current===request){const link=document.createElement('a');link.className='j-back';link.href=url;link.textContent='Открыть материалы';content.replaceChildren(link)}}
   finally{if(panel&&current===request){content.removeAttribute('aria-busy');delete content.dataset.loading}}
 }
 function choose(k,post=''){
   if(!panel)return;
   if(k==='video'){if(standalone){location.assign('/#gid-shop=advice');return}removePanel(false);showVideoMenu(document.querySelector('#gvs-shop'));return}
   if(permalink&&!post&&standalone&&k!=='lenta'){location.assign(paths[k]);return}
   if(localHistory.length){
     const address=standalone?paths[k]:localHistory[0].address;
     owner.history.replaceState(standalone?{gidJournalView:k}:null,'',address);
     localHistory=[];
   }else if(standalone&&!permalink&&section&&k!==section&&location.pathname!==paths[k]){
     owner.history.pushState({gidJournalView:k},'',paths[k]);
   }
   section=k;
   panel.querySelectorAll('[data-gj]').forEach(a=>{if(a.dataset.gj===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
   const url=new URL(endpoint);url.searchParams.set('view',k);
   if(k==='lenta'&&!post){
     const target=feedStart();
     if(target.id)url.searchParams.set('at',target.id);else url.searchParams.set('opening','1');
   }
   if(post){
     const origin=history.state?.gridUrl;
     const grid=new URL(origin&&origin.startsWith(endpoint+'?')?origin:endpoint+'?view=publikatsii');
     loadContent(grid.href);
     url.searchParams.set('post',post);
   }
   else if(standalone&&k==='publikatsii'){
     const params=new URLSearchParams(location.search);
     if(params.has('cat'))url.searchParams.set('cat',params.get('cat'));
     if(/^\d+$/.test(params.get('page')||''))url.searchParams.set('page',params.get('page'));
   }
   loadContent(url.href);
 }
 function open(k,source,container,post='',locked=false){
   if(panel){if(section!==k||localHistory.length)choose(k);return}
   launcher=source;standalone=!!container;panel=document.createElement('section');panel.className=standalone?'gj-inline':'gj-panel';
   panel.setAttribute('aria-label',k==='lenta'?'Лента':'Советы и обзоры');panel.classList.toggle('gj-feed-panel',k==='lenta');launcher?.setAttribute('aria-expanded','true');
   const c=document.createElement('div');c.className='gj-content';panel.append(k==='lenta'?feedHeading():tabs(),c);(container||document.body).append(panel);
   if(!locked)lockJournal();
   document.documentElement.classList.toggle('gj-full-feed',k==='lenta');
   document.documentElement.classList.toggle('gj-browsing-grid',k!=='lenta');
   position();choose(k,post);
   headerObserver=new ResizeObserver(queue);
   document.querySelectorAll('#gvs-shop .gh-shell,#gvs-shop .gvs-head,.gj-tabs').forEach(n=>headerObserver.observe(n));
 }
 function readingFeed(){return !!panel?.classList.contains('gj-feed-panel')}
 function openFeed(anchor,forwardState){
   if(readingFeed()&&!localHistory.length){loadContent(endpoint+'?view=lenta');return}
   const container=document.querySelector('[data-gid-journal]');
   const native=panel?null:pendingOrigin||nativeOrigin();pendingOrigin=null;
   const token=forwardState?.token||String(Date.now())+'-'+String(Math.random()).slice(2);
   const source={token,native,panel,launcher,section,localHistory,standalone,headerObserver,
     address:location.href,anchor,previousState:history.state,head:captureJournalHead(),focus:document.activeElement};
   if(panel){
     source.resume=panel.querySelector('.gj-content').dataset.loading;
     panel.classList.add('gj-suspended');headerObserver?.disconnect();
   }else if(native){closeNative(native)}
   feedTrail.push(source);++request;
   panel=null;launcher=null;section='';localHistory=[];headerObserver=null;
   const state={gidJournalFeed:true,token};
   if(!forwardState){
     const dest=new URL(anchor?.getAttribute('href')||paths.lenta,location.origin);dest.pathname=paths.lenta;
     if(!anchor||!anchor.getAttribute('href')?.startsWith('/lenta'))dest.search='';
     for(const [k,v] of new URLSearchParams(location.search))if(/^(utm_|yclid$|gclid$|_openstat$)/i.test(k)&&!dest.searchParams.has(k))dest.searchParams.append(k,v);
     history.pushState(state,'',dest.pathname+dest.search+dest.hash);
   }
   open('lenta',anchor,container,'',!!source.panel);
   panel.querySelector('.gj-feed-back').focus({preventScroll:true});
 }
 function restoreFeedOrigin(){
   const source=feedTrail.pop();if(!source)return;
   if(source.head)writeJournalHead(source.head.title,source.head.values);
   document.documentElement.classList.remove('gj-full-feed');
   document.documentElement.classList.toggle('gj-browsing-grid',Boolean(source.panel));
   ++request;headerObserver?.disconnect();panel?.remove();launcher?.setAttribute('aria-expanded','false');
   panel=source.panel;launcher=source.launcher;section=source.section;standalone=source.standalone;localHistory=source.localHistory;headerObserver=source.headerObserver;
   if(panel){
     panel.classList.remove('gj-suspended');position();
     document.querySelectorAll('#gvs-shop .gh-shell,#gvs-shop .gvs-head,.gj-store').forEach(n=>headerObserver?.observe(n));
     if(panel.querySelector('.gj-tabs'))headerObserver?.observe(panel.querySelector('.gj-tabs'));
     if(source.resume)loadContent(source.resume);
   }else{unlockJournal();restoreNative(source.native)}
   if(!source.native?.focus)(source.anchor||source.focus)?.focus?.({preventScroll:true});
 }
 function backFromFeed(){
   if(localHistory.length){closeDetail();return}
   if(feedTrail.length||history.state?.gidJournalFeed){history.back();return}
   if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){history.back();return}
   location.assign('/');
 }
 function ribbon(a){a.href='/lenta';a.dataset.gjOpen='lenta';a.classList.add('gj-ribbon');a.innerHTML='<span class="gj-cover-stack" aria-hidden="true"><span class="gj-cover-front"></span></span><span>Лента</span>';a.setAttribute('aria-haspopup','dialog')}
 function showVideoMenu(shop,journal=true){
   if(panel)removePanel(false);
   const button=shop.querySelector('.gh-editorial');
   if(button?.getClientRects().length){
     if(!document.querySelector('#rv340-desktop-reviews[open]'))button.click();
     return;
   }
   if(!shop.classList.contains('gvs-mega-open'))shop.querySelector('.gvs-mobile-menu-btn')?.click();
   shop.querySelector('.gvs-mega')?.classList.toggle('gj-journal-video',journal);
   shop.querySelector('#rv339-tab-1')?.click();
   position();
 }
 let observedDialog=null;
 function prepareVideoHead(menu,desktop){
   const head=menu?.querySelector('.rv339-menu-head');
   if(!head||head.querySelector('.gj-section-tabs'))return;
   const close=head.querySelector('.rv339-menu-close');if(!close)return;
   const nav=tabs(close);
   if(desktop){
     nav.querySelector('.gj-tab-name').id='rv450-title';
     nav.querySelector('.gj-tab-note').id='rv450-note';
   }
   head.replaceChildren(nav);
 }
 function connectVideoMenu(shop){
   const dialog=document.querySelector('#rv340-desktop-reviews');
   prepareVideoHead(shop.querySelector('#rv339-menu'),false);
   if(!dialog)return;
   prepareVideoHead(dialog,true);dialog.classList.add('gj-framed');
   if(dialog===observedDialog)return;
   observedDialog=dialog;
   const observer=new MutationObserver(()=>{
     if(dialog.open){
       if(panel&&!standalone)removePanel(false);
       position();
     }
   });
   observer.observe(dialog,{attributes:true,attributeFilter:['open']});
   if(dialog.open)position();
 }
 function sizeRibbon(){
   const nav=document.querySelector('#gvs-shop .gvs-nav'),shop=document.querySelector('#gvs-shop');
   if(!shop||!nav)return;
   shop.classList.toggle('gj-tablet-mode',innerWidth>640&&!nav.getClientRects().length);
 }
 function mount(){const shop=document.querySelector('#gvs-shop');if(!shop)return;connectVideoMenu(shop);
   const desktop=[...shop.querySelectorAll('.gvs-nav .gvs-navbtn')].find(a=>a.textContent.trim()==='Аксессуары');
   if(desktop){const a=document.createElement('a');a.className='gvs-navbtn gj-wide';ribbon(a);desktop.replaceWith(a)}
   const nav=shop.querySelector('.gvs-navin');
   const group=nav?.querySelector(':scope > .gvs-navright');
   const sale=nav?.querySelector(':scope > .gvs-sale-nav');
   const help=group?.querySelector('a[href="#help"]');
   const sets=group?.querySelector('a[href="#sets"],a[href*="gg=sets"]');
   if(help&&sets&&sets.previousElementSibling!==help)group.insertBefore(help,sets);
   if(group&&sale&&sale.previousElementSibling!==group)nav.insertBefore(group,sale);
   const logo=shop.querySelector('.gvs-headin>.gvs-logo');if(logo&&!logo.parentElement.querySelector('.gj-compact')){const a=document.createElement('a');a.className='gj-compact';ribbon(a);logo.after(a)}
   const advice=shop.querySelector('.gvs-headin>.gh-editorial');if(advice&&!shop.querySelector('.gj-tablet')){const a=document.createElement('a');a.className='gj-tablet';ribbon(a);advice.after(a);sizeRibbon()}
 }
 function nativeTrigger(trigger,hover){
   const shop=document.querySelector('#gvs-shop');if(!shop)return;
   const k=trigger.dataset.gjOpen||'publikatsii';
   if(panel&&section===k&&!localHistory.length)return;
   const dialog=document.querySelector('#rv340-desktop-reviews[open]');let source=trigger;
   if(dialog){if(dialog.contains(trigger))source=shop.querySelector('.gh-editorial');dialog.querySelector('.rv339-menu-close')?.click()}
   if(shop.classList.contains('gvs-mega-open')){const b=shop.querySelector('.gvs-mobile-menu-btn');if(b?.getClientRects().length){b.click();if(trigger.closest('#rv339-menu'))source=b}}
   open(k,source,null);if(!hover)panel.querySelector('[aria-current]')?.focus({preventScroll:true});
 }
 function rememberPostLink(link){
   if(section!=='publikatsii' || !link.matches('a[href]') || !link.closest('.j-body,.gp-product-actions') ||
      link.hasAttribute('download') || !['','_self','_top'].includes(link.target) || (link.target==='_top' && window!==window.top))return false;
   const dest=new URL(link.href),slug=slugOf(dest.href),article=link.closest('.j-open-post');
   if(!article || dest.origin!==location.origin || !slug || dest.hash)return false;
   const id=article.dataset.post,slot=postDialog.querySelector('.gj-post-slot');
   if(slot.getAttribute('aria-busy')==='true')return true;
   const gridCard=Array.from(panel.querySelectorAll('.j-card[data-post]')).find(card=>slugOf(card.href)===slug);
   const next=gridCard?.dataset.post||(Object.hasOwn(feedKnown,slug)?feedKnown[slug]:'');
   const api=uid=>endpoint+'?view=publikatsii&post='+encodeURIComponent(uid);
   const frame=Array.from(article.querySelectorAll('.j-frame-dots button')).findIndex(b=>b.getAttribute('aria-current')==='true');
   const state={...history.state,section,gidPostSource:true,url:api(id),frame:Math.max(0,frame),gidPostPosition:{
     id,expanded:article.hasAttribute('data-expanded'),reading:article.querySelector('.j-post-reading')?.scrollTop||0,
     main:article.querySelector('.j-post-main')?.scrollTop||0,
     offset:Math.max(0,slot.getBoundingClientRect().top-article.closest('.j-v3').getBoundingClientRect().top)
   }};
   const source=new URL(article.dataset.canonical,location.origin);
   for(const [key,value] of new URLSearchParams(location.search))if(/^(utm_|yclid$|gclid$|_openstat$)/i.test(key)&&!source.searchParams.has(key))source.searchParams.append(key,value);
   owner.history.replaceState(state,'',source.href);
   if(!next)return false;
   if(next===id)return true;
   const url=api(next);
   owner.history.pushState({...state,gidJournalDetail:true,gidLinkedPost:true,gidPostSource:false,gidPostPosition:null,url,frame:0},'',dest.href);
   loadPost(url);return true;
 }
 function navigate(a,frame=0,source=a){
   const c=panel.querySelector('.gj-content'),url=a.dataset.detail||a.href;
   if(a.matches('.j-post-neighbor')&&a.dataset.detail){
     if(!url.startsWith(endpoint))return false;
     const state=owner.history.state;
     owner.history.replaceState(localHistory.length||state?.gidLinkedPost||state?.gidPostSource?{...state,section,url,frame:0,gidPostPosition:null}:state,'',a.href);
     loadContent(url);return true;
   }
   if(a.matches('.j-back')&&!localHistory.length&&a.dataset.shopBack){
     location.assign(a.dataset.shopBack);return true;
   }
   if(a.matches('.j-back')&&localHistory.length){closeDetail();return true}
   if(!url.startsWith(endpoint))return false;
   if(a.dataset.detail){
     if(localHistory.length)return true;
     const node=c.firstElementChild;
     localHistory.push({node,anchor:source,url:c.dataset.url,y:(readingFeed()?c:panel).scrollTop,gridY:c.scrollTop,streamY:node.querySelector('.j-stream')?.scrollTop,address:owner.location.href});
     const position=section==='publikatsii'?{id:a.dataset.post,url:c.dataset.url,panel:panel.scrollTop,content:c.scrollTop}:null;
     if(position)owner.history.replaceState({...owner.history.state,gidGridPosition:position},'');
     owner.history.pushState({gidJournalDetail:true,section,url,gridUrl:c.dataset.url,frame,feedToken:readingFeed()?feedTrail.at(-1)?.token||'direct':null,opener:a.getAttribute('href'),origin:owner.location.href,gidGridPosition:position},'',a.href);
   }
   if(!a.dataset.detail&&standalone&&section==='publikatsii'&&!permalink){
     const query=new URL(url).searchParams, address=new URL(paths.publikatsii,location.origin);
     if(query.get('cat'))address.searchParams.set('cat',query.get('cat'));
     if(Number(query.get('page'))>1)address.searchParams.set('page',query.get('page'));
     owner.history.replaceState(owner.history.state,'',address.href);
   }
   loadContent(url);return true;
 }
 window.addEventListener('click',e=>{
   if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
   const el=e.target.closest?.('a,button,[role=tab],.gvs-logo');if(!el)return;
   if(panel && !postDialog && e.target.closest?.('#gvs-shop .gvs-logo,.gj-store .gj-brand')){
     e.preventDefault();e.stopImmediatePropagation();location.assign('/');return;
   }
   if(postDialog?.contains(el)){
     if(rememberPostLink(el)){e.preventDefault();e.stopImmediatePropagation();return}
     if(readingFeed()){
       const story=el.closest('.j-open-post'),slug=story&&slugOf(story.dataset.seoUrl||story.dataset.canonical);
       if(slug)story.dataset.canonical=feedLink(slug);
       if(el.matches('.j-post-neighbor')){const to=slugOf(el.href);if(to)el.href=feedLink(to);}
     }
     if(el.matches('.j-post-neighbor')&&navigate(el)){e.preventDefault();e.stopImmediatePropagation()}
     return;
   }
   if(el.id==='rv339-tab-1'&&matchMedia('(max-width:640px)').matches){
     el.closest('.gvs-mega')?.classList.add('gj-journal-video');queue();
   }
   if(el.closest('.gj-ribbon')){
     e.preventDefault();e.stopImmediatePropagation();openFeed(el.closest('.gj-ribbon'));return;
   }
   if(panel?.contains(el)){
     if(el.matches('[data-j-home],[data-j-catalog]'))return;
     if(readingFeed()&&el.matches('.j-cell[data-frame]'))return;
     if(el.matches('.j-cell[data-frame]')){
       const title=el.closest('[data-feed-id]')?.querySelector('h2 [data-detail]');
       if(title&&navigate(title,Number(el.dataset.frame),el)){e.preventDefault();e.stopImmediatePropagation();return}
     }
     if(el.classList.contains('gj-feed-back')){e.preventDefault();e.stopImmediatePropagation();backFromFeed();return}
     if(el.matches('[data-detail],.j-categories a,.j-pages a,.j-back,.j-reset')||(el.dataset.jump&&!document.getElementById('j-post-'+el.dataset.jump))){
       if(navigate(el)){e.preventDefault();e.stopImmediatePropagation()}return;
     }
     if(el.classList.contains('gj-close')||el.dataset.gj){e.preventDefault();e.stopImmediatePropagation();if(el.dataset.gj)choose(el.dataset.gj);else shut(true)}return;
   }
   const trigger=el.closest('[data-gj-open],.gid-publications-link');
   if(trigger?.dataset.gjOpen==='video'&&trigger.closest('.gj-video-tabs')){e.preventDefault();return}
   if(trigger&&document.querySelector('#gvs-shop')){e.preventDefault();e.stopImmediatePropagation();nativeTrigger(trigger,false);return}
   if(panel&&el.matches('#gvs-shop .gvs-mobile-menu-btn')){
     e.preventDefault();e.stopImmediatePropagation();location.assign('/#gid-shop=catalog');return;
   }
   if(panel&&!el.closest('.j-lightbox-v3'))leaveForShop();
 },true);
 function leaveForShop(){
   if(!panel||standalone||readingFeed())return;
   if(localHistory.length)owner.history.replaceState(null,'',localHistory[0].address);
   removePanel(false);
 }
 document.addEventListener('pointerdown',e=>{if(!postDialog&&panel&&!panel.contains(e.target)&&!e.target.closest('.j-lightbox-v3,.gj-ribbon,.gid-publications-link,[data-gj-open],.gvs-mobile-menu-btn,.gvs-logo'))leaveForShop()});
 window.addEventListener('keydown',e=>{if(!postDialog&&e.key==='Escape'&&panel&&!document.querySelector('.j-lightbox-v3,.gj-story-overlay[open]')){e.preventDefault();shut(true)}});
 owner.addEventListener('popstate',event=>{
   const target=owner.history.state;
   if(section==='publikatsii' && panel){
     if((target?.gidJournalDetail||target?.gidPostSource) && (postDialog||localHistory.length) && target.url?.startsWith(endpoint+'?')){
       event.stopImmediatePropagation();
       loadPost(target.url,Number(target.frame)||0);return;
     }
     const grid=localHistory.at(-1);
     if(grid && !target?.gidJournalDetail && location.href===grid.address){
       event.stopImmediatePropagation();backInSection();return;
     }
   }
   const origin=readingFeed()&&feedTrail.at(-1);
   if(origin && !postDialog && location.href===origin.address && history.state?.token!==origin.token){
     // The mounted shop is still at this catalogue position. Only dismiss its feed.
     event.stopImmediatePropagation();restoreFeedOrigin();return;
   }
   const state=owner.history.state;
   if(!state?.gidJournalDetail&&postDialog&&!localHistory.length){
     dismissPost();
     if(permalink){location.reload();return}
   }
   const activeFeed=readingFeed()&&feedTrail.at(-1);
   if(activeFeed&&state?.gidJournalFeed&&activeFeed.token===state.token){
     if(localHistory.length)backInSection();
     return;
   }
   if(activeFeed&&state?.feedToken!==activeFeed.token&&(!state?.gidJournalFeed||feedTrail.some(item=>item.token===state.token))){
     restoreFeedOrigin();return;
   }
   if(state?.gidJournalFeed){openFeed(null,state);return}
   if(!panel)return;
   if(state?.gidJournalDetail&&!localHistory.length){
     const content=panel.querySelector('.gj-content'),node=content.firstElementChild;
     if(!node)return;
     const anchor=Array.from(node.querySelectorAll('a[href]')).find(a=>a.getAttribute('href')===state.opener);
     if(!anchor)return;
     if(section==='publikatsii')event.stopImmediatePropagation();
     localHistory.push({node,anchor,url:content.dataset.url,y:(readingFeed()?content:panel).scrollTop,gridY:content.scrollTop,streamY:node.querySelector('.j-stream')?.scrollTop,address:state.origin||paths[section]});
     loadContent(state.url);return;
   }
   if(localHistory.length){backInSection();return}
   if(standalone&&!permalink){
     const key=Object.keys(paths).find(k=>paths[k]===location.pathname);
     if(key&&key!==section)choose(key);
   }
 },true);
 function direct(container){
   const header=document.querySelector('.gj-store');
   open(permalink?'publikatsii':container.dataset.gidJournal,null,container,permalink);
   if(header)headerObserver.observe(header);
 }
 function enterShop(shop){
   if(!location.hash.startsWith('#gid-shop='))return;
   const args=new URLSearchParams(location.hash.slice(1)),key=args.get('gid-shop'),q=args.get('q')||'';
   const selectors={catalog:'.gvs-catalogbtn,.gvs-mobile-menu-btn',advice:'.gh-editorial,.gvs-mobile-menu-btn',search:'.gvs-head input[aria-label="Поиск"],.gvs-head input:not([type=hidden])',chat:'.gvs-chatbtn',favorites:'[aria-label="Избранное"]',account:'.gh-login',compare:'[aria-label="Сравнить"]'};
   let target=selectors[key]&&[...shop.querySelectorAll(selectors[key])].find(el=>el.getClientRects().length);
   if(!target){const label={city:'Москва',channels:'Наши каналы',review:'Оставить отзыв',info:'Информация',chat:'Чат с нами',plumbing:'Сантехника',kitchen:'Кухня',mirrors:'Зеркала на заказ',exclusive:'Только у нас'}[key];if(label)target=[...shop.querySelectorAll('button,a')].find(el=>el.getClientRects().length&&el.textContent.trim()===label)}
   if(!target)return;
   if(key==='catalog'&&target.matches('.gvs-mobile-menu-btn')&&shop.classList.contains('gvs-mega-open')){
     history.replaceState(history.state,'',location.pathname+location.search);return;
   }
   if(key==='chat'&&target.matches('[data-panel="chat"]')&&typeof target.onclick!=='function')return;
   history.replaceState(history.state,'',location.pathname+location.search);
   if(key==='search'){target.focus();target.value=q;target.dispatchEvent(new Event('input',{bubbles:true}));return}
   if(key==='advice')showVideoMenu(shop);else target.click();
 }
 function alignRibbon(){
   const head=document.querySelector('#gvs-shop .gvs-headin'),logo=head?.querySelector('.gvs-logo'),chat=head?.querySelector('.gvs-chatbtn'),r=head?.querySelector('.gj-compact');
   if(!r||!logo||!chat||!r.offsetWidth)return;
   const h=head.getBoundingClientRect(),l=logo.getBoundingClientRect(),c=chat.getBoundingClientRect();
   r.style.setProperty('--gj-mobile-top',(l.top+l.height/2-h.top-r.offsetHeight/2)+'px');r.style.right=(h.right-c.right)+'px';
 }
 function init(){
   const standalonePage=document.querySelector('[data-gid-journal]');if(standalonePage){direct(standalonePage);return}
   function setup(){
     const shop=document.querySelector('#gvs-shop');if(!shop)return false;
     let scheduled=false;
     function refresh(){scheduled=false;mount();sizeRibbon();alignRibbon();
       enterShop(shop);
     }
     function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
     const megaObserver=new MutationObserver(()=>{
       if(!shop.classList.contains('gvs-mega-open'))shop.querySelector('.gj-journal-video')?.classList.remove('gj-journal-video');
     });
     megaObserver.observe(shop,{attributes:true,attributeFilter:['class']});
     refresh();const observer=new MutationObserver(schedule);observer.observe(shop,{childList:true,subtree:true,attributes:true,attributeFilter:['data-header-bound36']});
     window.addEventListener('resize',schedule,{passive:true});document.fonts?.ready.then(schedule);
     sheet.addEventListener('load',schedule,{once:true});
     const ro=new ResizeObserver(()=>{schedule();queue()});const head=shop.querySelector('.gvs-headin');if(head)ro.observe(head);
     window.addEventListener('pagehide',()=>{observer.disconnect();megaObserver.disconnect();ro.disconnect()},{once:true});return true;
   }
   if(!setup()){const observer=new MutationObserver(()=>{if(setup())observer.disconnect()});observer.observe(document.body,{childList:true,subtree:true})}
 }
 if(document.querySelector('[data-gid-journal],#gvs-shop'))init();else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
