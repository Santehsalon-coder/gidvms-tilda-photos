if (!window.gidJournalReadV2) {
(()=>{
'use strict';
const base='https://lk.gidvms.ru/journal/';
function mediaStage(stage,media,initial=0,play=false){
  const figure=stage.querySelector('figure'),out=stage.querySelector('output');
  let index=initial,start=null,lastWheel=0;
  if(!Array.isArray(media)||!media.length)return;
  const dots=[];
  if(media.length>1&&stage.closest('.j-open-post')){
    const group=document.createElement('div');group.className='j-frame-dots';
    group.setAttribute('role','group');group.setAttribute('aria-label','Кадры альбома');
    media.forEach((frame,i)=>{
      const button=document.createElement('button');button.type='button';
      button.setAttribute('aria-label','Кадр '+(i+1)+' из '+media.length);
      button.addEventListener('click',()=>show(i,false));group.append(button);dots.push(button);
    });
    stage.append(group);
  }
  function show(next,playVideo){
    index=Math.max(0,Math.min(media.length-1,next));
    const f=media[index];
    const framed=f.kind==='video' && (/^https:\/\/rutube\.ru\/play\/embed\/[0-9a-f]{32}\/(?:\?autoplay=true)?$/.test(f.src) || /^https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11}(?:\?autoplay=1&rel=0&origin=https%3A%2F%2Fgidvms\.ru)?$/.test(f.src) || /^https:\/\/lk\.gidvms\.ru\/journal\/media\/tg-\d+\/\d+-player\.html$/.test(f.src));
    const tag=framed?'iframe':f.kind==='video'?'video':'img';
    const existing=figure.firstElementChild;
    const reuse=existing?.localName===tag&&existing.getAttribute('src')===f.src;
    const el=reuse?existing:document.createElement(tag);
    if(framed){
      el.title=f.alt;
      el.referrerPolicy='strict-origin-when-cross-origin';
      el.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';
      el.allowFullscreen=true;
      el.style.border='0';
    }else if(f.kind==='video'){
      el.controls=true;
      el.playsInline=true;
      el.preload='metadata';
      if(f.poster)el.poster=f.poster;
      el.setAttribute('aria-label',f.alt);
    }else el.alt=f.alt;
    if(!reuse){el.src=f.src;figure.querySelector('video')?.pause();figure.replaceChildren(el)}
    dots.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
    if(out)out.textContent=(index+1)+' / '+media.length;
    const prev=stage.querySelector('.j-prev'),nextButton=stage.querySelector('.j-next');
    if(prev){prev.disabled=index===0;nextButton.disabled=index===media.length-1}
    if(playVideo&&!framed&&f.kind==='video')el.play().catch(()=>{});
  }
  show(index,play);
  if(media.length<2)return;
  stage.querySelector('.j-prev').onclick=()=>show(index-1,false);
  stage.querySelector('.j-next').onclick=()=>show(index+1,false);
  stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),false)}});
  stage.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)<4||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.3)return;
    const delta=e.deltaX;
    if((delta<0&&index===0)||(delta>0&&index===media.length-1))return;
    e.preventDefault();const now=performance.now();
    if(now-lastWheel>260)show(index+Math.sign(delta),false);lastWheel=now;
  },{passive:false});
  stage.addEventListener('touchstart',e=>{start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
  stage.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start[0],y=t.clientY-start[1];start=null;if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y)*1.3)show(index+(x<0?1:-1),false)},{passive:true});
}
function lightbox(source,media,index){
  const box=document.createElement('div');box.className='j-lightbox-v3';box.setAttribute('role','dialog');box.setAttribute('aria-label','Просмотр вложения');
  const top=document.querySelector('.gj-tabs')?.getBoundingClientRect().bottom||0;
  box.style.setProperty('--j-light-top',Math.max(0,top)+'px');
  box.innerHTML='<button class="j-dismiss" aria-label="Закрыть">×</button><div class="j-stage" tabindex="0"><figure></figure>'+(media.length>1?'<button class="j-prev" aria-label="Предыдущий кадр">‹</button><button class="j-next" aria-label="Следующий кадр">›</button><output></output>':'')+'</div>';
  function close(){box.querySelector('video')?.pause();box.remove();document.removeEventListener('keydown',key,true);if(source.isConnected)source.focus({preventScroll:true})}
  function key(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}}
  document.addEventListener('keydown',key,true);box.querySelector('.j-dismiss').onclick=close;box.onclick=e=>{if(e.target===box)close()};
  document.body.append(box);const stage=box.querySelector('.j-stage');mediaStage(stage,media,index,true);stage.focus();
}
async function json(url,options){const res=await fetch(url,options);const value=await res.json();if(!res.ok)throw Error(value.error||'Не удалось сохранить. Попробуйте ещё раз.');return value}
function discussion(box){
  const form=box.querySelector('form'),field=form.querySelector('textarea'),status=form.querySelector('output'),url=base+'comments.php?post='+encodeURIComponent(box.dataset.post);
  let request='',lastBody='',version=0;
  function display(data){box.querySelector('.j-replies').replaceChildren(...data.comments.map(c=>{const p=document.createElement('p');p.textContent=c.body;return p}));const n=Number(data.count)||0;const key=new Intl.PluralRules('ru').select(n);const words={one:'комментарий',few:'комментария',many:'комментариев',other:'комментария'};const label=box.querySelector('[data-comment-label]')||box.querySelector('summary');label.textContent=n?n+' '+words[key]:'Оставить комментарий'}
  box.addEventListener('toggle',async()=>{if(!box.open)return;const current=++version;try{const data=await json(url);if(version===current)display(data)}catch{status.textContent='Не удалось загрузить обсуждение.'}});
  form.onsubmit=async e=>{e.preventDefault();const body=field.value.trim();if(!body)return;const btn=form.querySelector('button');if(btn.disabled)return;
    if(lastBody!==body||!request){request=crypto.randomUUID();lastBody=body}
    btn.disabled=true;status.textContent='Отправляем…';
    try{const data=await json(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({body,request})});version++;display(data);request='';field.value='';status.textContent='Комментарий добавлен'}catch(err){status.textContent=err.message}finally{btn.disabled=false}
  };
}
let visitorReady;
function reactions(box){
  const url=base+'reactions-v3.php?post='+encodeURIComponent(box.dataset.post),buttons=[...box.querySelectorAll('[data-reaction]')],status=box.querySelector('small');
  let ready=null,busy=false;
  function display(data){buttons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.reaction===data.mine));b.querySelector('span').textContent=data.counts[b.dataset.reaction]||''})}
  function init(){if(!ready){const fetchMine=()=>json(url,{credentials:'include'}).then(display);ready=(visitorReady?visitorReady.then(fetchMine):fetchMine()).catch(()=>{ready=null});if(!visitorReady)visitorReady=ready}return ready}
  const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();init()}});io.observe(box);
  buttons.forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;status.textContent='';try{await init();const reaction=b.getAttribute('aria-pressed')==='true'?'':b.dataset.reaction;
    display(await json(url,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({reaction})}));}catch(err){status.textContent=err.message}finally{busy=false}});
}
function bind(root){
  if(!root||root.dataset.bound)return;root.dataset.bound='1';
  const grid=root.querySelector(':scope > .j-grid');
  if(grid){
    for(const card of grid.querySelectorAll('.j-card')){
      const marker=card.querySelector(':scope>b');
      if(!marker)continue;
      const isVideo=marker.textContent.trim()==='▶';
      marker.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(isVideo
        ? '<path fill-rule="evenodd" d="M7 1h10a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Zm3 6.6v8.8L17 12Z"/>'
        : '<rect x="2" y="2" width="16" height="16" rx="4"/><path d="M20 6c1.2.6 2 2 2 3.5v8A4.5 4.5 0 0 1 17.5 22h-8C8 22 6.7 21.3 6 20h11a3 3 0 0 0 3-3Z"/>')+'</svg>';
      if(card.dataset.post==='m31ecxz3e1' && card.querySelector('img')?.src===base+'media/tg-631/01-poster.jpg'){
        card.querySelector('img').src=base+'review-631-v11.webp';
      }
    }
    const recordStart=()=>{root.dataset.gridStart=String(Math.round(grid.getBoundingClientRect().top-root.getBoundingClientRect().top))};
    recordStart();
    root.addEventListener('pointerdown',recordStart,{capture:true,passive:true});
    root.addEventListener('keydown',recordStart,{capture:true});
  }
  root.querySelectorAll('.j-stage').forEach(s=>mediaStage(s,JSON.parse(s.dataset.media)));
  root.querySelectorAll('.j-disc').forEach(discussion);root.querySelectorAll('.j-social').forEach(reactions);
  if(root.matches('.j-message'))return;
  root.addEventListener('click',e=>{
    const a=e.target.closest('button,a');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(a.hasAttribute('data-rubrics')){root.querySelector('.j-categories').scrollBy({left:Number(a.dataset.rubrics)*root.clientWidth*.68,behavior:'smooth'});return}
    const toggle=root.querySelector('.j-list-toggle');
    if(a===toggle){toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));return}
    if(a.hasAttribute('data-jump')){
      const target=document.getElementById('j-post-'+a.dataset.jump);
      if(!target)return;e.preventDefault();toggle?.setAttribute('aria-expanded','false');
      const stream=target.closest('.j-stream');stream.scrollTop+=target.getBoundingClientRect().top-stream.getBoundingClientRect().top-(stream.querySelector('.j-pin')?.offsetHeight||0);
      root.querySelectorAll('.j-list [aria-current]').forEach(x=>x.removeAttribute('aria-current'));root.querySelector('.j-list [data-jump="'+CSS.escape(a.dataset.jump)+'"]')?.setAttribute('aria-current','location');return;
    }
    if(a.hasAttribute('data-frame')){e.preventDefault();lightbox(a,JSON.parse(a.closest('.j-album').dataset.media),Number(a.dataset.frame));return}
    if(a.matches('.j-card,.j-post-neighbor')&&!root.closest('.gj-content')){e.preventDefault();location.assign(a.dataset.detail)}
  });
}
window.gidJournalReadV2=bind;document.querySelectorAll('.j-v3').forEach(bind);
})();

}
(()=>{
  'use strict';
  if(customElements.get('gj-day-stories'))return;
  const base='https://lk.gidvms.ru/journal/';
  const endpoint=base+'stories-v12.php';
  const stored='gidvms.storyViews.msk.v1';
  const memory=new Set();
  function node(tag,cls,text=''){
    const el=document.createElement(tag);el.className=cls;el.textContent=text;return el;
  }
  function button(cls,label,text){
    const el=node('button',cls,text);el.type='button';el.setAttribute('aria-label',label);el.title=label;return el;
  }
  function viewed(day){
    try{
      const data=JSON.parse(localStorage.getItem(stored));
      if(data?.day===day&&Array.isArray(data.ids))return new Set([...memory,...data.ids]);
    }catch{}
    return new Set(memory);
  }
  class DayStories extends HTMLElement {
    connectedCallback(){
      this.abort=new AbortController();const signal=this.abort.signal;
      this.rows=[];this.versionKey=null;
      this.row=node('div','wf-stories-row');this.row.setAttribute('aria-label','Истории магазина');
      this.status=node('span','wf-story-status','Загрузка…');
      this.avatar=button('wf-story-entry','Истории магазина','');
      this.avatar.disabled=true;
      this.stack=node('span','wf-story-stack');this.stack.setAttribute('aria-hidden','true');
      this.avatar.append(this.stack,node('span','wf-story-label','Истории'));
      this.replaceChildren(node('strong','wf-story-heading','Истории'),this.row,this.avatar,this.status);
      this.avatar.onclick=()=>this.show(this.rows[0]?.id,this.avatar);
      this.onFocus=()=>{if(!document.hidden){this.expire();this.refresh()}};
      document.addEventListener('visibilitychange',this.onFocus,{signal});
      window.addEventListener('focus',this.onFocus,{signal});
      window.addEventListener('storage',e=>{if(e.key===stored)this.paint()},{signal});
      this.rows=[];this.refresh();
      this.timer=setInterval(()=>{this.expire();if(!document.hidden)this.refresh()},60000);
    }
    disconnectedCallback(){this.abort.abort();clearInterval(this.timer);clearTimeout(this.midnight);this.cancelViewer()}
    expire(){if(this.expires&&Date.now()>=this.expires){this.rows=[];this.expires=0;this.cancelViewer();this.paint()}}
    async refresh(){
      if(this.pending)return;
      const token=this.abort;this.pending=true;
      try{
        const r=await fetch(endpoint,{cache:'no-store',credentials:'omit',signal:token.signal});
        if(!r.ok)throw Error();const data=await r.json();if(token.signal.aborted)return;
        if(!Array.isArray(data.stories))throw Error();this.fetchError=false;this.apply(data);
      }catch{if(!token.signal.aborted){this.fetchError=true;this.expire();this.paint();}}
      finally{this.pending=false}
    }
    apply(data){
      const previous=this.rows||[];
      this.rows=data.stories.slice().reverse();this.day=data.day;
      if(this.dialog&&previous.some(old=>!this.rows.some(current=>old.id===current.id)))this.cancelViewer();
      this.expires=Date.now()+Math.max(0,data.expires-data.now)*1000;
      clearTimeout(this.midnight);this.midnight=setTimeout(()=>{this.expire();this.refresh()},Math.max(0,this.expires-Date.now())+30);
      this.paint();
    }
    paint(){
      const rows=this.rows||[],seen=viewed(this.day);
      const key=JSON.stringify(rows.map(r=>[r.id,r.file,r.kind]));
      const cover=row=>{
        const video=row.kind==='video';
        const img=node(video?'video':'img','wf-story-cover');
        if(video){img.muted=true;img.playsInline=true;img.preload='metadata';}
        else {img.alt='';img.loading='lazy';img.decoding='async';}
        img.src=new URL(row.file,base).href+(video?'#t=0.1':'');
        return img;
      };
      if(key!==this.versionKey){
        this.versionKey=key;
        this.row.replaceChildren(...rows.map((r,i)=>{
          const label=i===0?'Самая свежая история':'История '+(i+1);
          const btn=button('wf-story-card',label,'');
          btn.dataset.storyId=r.id;btn.append(cover(r));
          btn.onclick=()=>this.show(r.id,btn);
          return btn;
        }));
        this.stack.replaceChildren(...rows.slice(0,2).reverse().map(cover));
      }
      for(const btn of this.row.children)btn.toggleAttribute('data-new',!seen.has(btn.dataset.storyId));
      this.avatar.disabled=!rows.length;
      this.avatar.setAttribute('aria-label',rows.length?'Истории магазина, начать с самой свежей':'Сегодня историй пока нет');
      this.status.textContent=rows.length?'':this.fetchError?'Не удалось загрузить истории':'Пока пусто';
      this.status.hidden=!!rows.length;
      this.toggleAttribute('data-empty',!rows.length);
    }
    mark(id){
      if(!this.dialog?.open||document.hidden||!this.rows.some(s=>s.id===id))return;
      memory.add(id);const seen=viewed(this.day);
      try{localStorage.setItem(stored,JSON.stringify({day:this.day,ids:this.rows.filter(r=>seen.has(r.id)).map(r=>r.id)}))}catch{}
      this.paint();
    }
    show(id,source){
      this.expire();if(!this.rows.length||this.dialog)return;
      const d=node('dialog','gj-story-overlay');d.setAttribute('aria-label','Истории магазина');this.dialog=d;
      const header=node('div','gj-story-tools'),tracks=node('div','gj-story-tracks'),title=node('strong','','Гид в мире сантехники');
      const close=button('gj-story-close','Закрыть историю','Закрыть'),prev=button('gj-story-step gj-story-prev','Предыдущая история','Назад'),next=button('gj-story-step gj-story-next','Следующая история','Далее');
      const status=node('p','gj-story-feedback');status.hidden=true;status.setAttribute('role','status');
      header.append(tracks,title,close);d.append(header,status,prev,next);document.body.append(d);
      const items=this.rows.slice();let index=Math.max(0,items.findIndex(s=>s.id===id));
      let media=null;let timer=0;
      const draw=()=>{
        clearTimeout(timer);
        if(media){media.onended=null;media.pause?.();media.remove()}
        const row=items[index];status.hidden=true;
        tracks.replaceChildren(...items.map((_,n)=>{const t=node('i','');t.toggleAttribute('data-on',n<=index);return t}));
        title.textContent='Гид в мире сантехники · '+(index+1)+' / '+items.length;
        prev.hidden=index===0;next.hidden=index===items.length-1;
        const video=row.kind==='video';media=node(video?'video':'img','');const frame=media;
        const mark=()=>{if(frame===media)this.mark(row.id)};
        if(video){
          media.controls=true;media.playsInline=true;media.autoplay=true;
          media.addEventListener('timeupdate',()=>{if(frame.currentTime>=0.25)mark()});
          media.onended=()=>{mark();if(index<items.length-1){index++;draw()}};
        }else{
          media.alt='История магазина';media.onload=()=>{timer=setTimeout(mark,350)};
        }
        media.onerror=()=>{status.hidden=false;status.textContent='Не удалось открыть историю. Попробуйте ещё раз.'};
        d.prepend(media);media.src=new URL(row.file,base).href;
      };
      close.onclick=()=>d.close();prev.onclick=()=>{if(index>0){index--;draw()}};next.onclick=()=>{if(index<items.length-1){index++;draw()}};
      d.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}};
      d.onclose=()=>{clearTimeout(timer);media?.pause?.();d.remove();this.dialog=null;if(this.isConnected)(source?.isConnected ? source : this.avatar).focus({preventScroll:true})};
      d.showModal();draw();close.focus({preventScroll:true});
    }
    cancelViewer(){if(this.dialog?.open)this.dialog.close()}
  }
  customElements.define('gj-day-stories',DayStories);
  window.gidJournalWaterStories=true;
  window.gidJournalMountStories=root=>{
    const list=root.querySelector('.j-feed .j-list');
    const title=list?.querySelector(':scope > strong');if(!title)return;
    const logo=document.createElement('a');
    logo.className='wf-store-logo';logo.href='/';logo.setAttribute('aria-label','На главную магазина');logo.title='На главную магазина';
    const mark=node('img','');mark.src=base+'store-mark-v3.webp';mark.alt='';
    logo.append(mark);
    title.before(logo,document.createElement('gj-day-stories'));
    title.className='wf-post-heading';
  };
})();

(() => {
  'use strict';
  if (window.gidJournalWaterFeed) return;
  const journal = 'https://lk.gidvms.ru/journal/';
  let rights = null;
  let checkedAt = 0;
  let check = null;
  let identityVersion = 0;
  let saving = false;
  let pinRevision = 0;

  let firstVisitor = null;
  const tgPending = [];
  let tgBusy = 0;
  function readTelegram(box) {
    if (!box.dataset.telegram) return;
    tgPending.push(box);
    function pump() {
      while (tgBusy < 2 && tgPending.length) {
        const next = tgPending.shift();
        if (!next.isConnected) continue;
        tgBusy++;
        const url = journal + 'telegram-counts-v9.php?post=' + encodeURIComponent(next.dataset.post);
        fetch(url, {credentials: 'omit'}).then(response => response.ok ? response.json() : null).then(result => {
          if (!result || !next.isConnected) return;
          const stats = next.querySelector('.j-tg-votes');
          const items = Object.entries(result.counts || {}).filter(([,n]) => Number.isSafeInteger(n) && n > 0);
          stats.hidden = !items.length;
          stats.querySelector(':scope > span').replaceChildren(...items.map(([emoji,n]) => {
            const item = document.createElement('span');
            if (/^custom-[0-9]{1,20}$/.test(emoji)) {
              const configured = next.querySelector('[data-reaction="' + emoji + '"] img');
              const icon = configured ? configured.cloneNode(false) : document.createElement('img');
              if (!configured) {icon.className='j-rx-icon';icon.src='https://telegram.me/i/emoji/'+emoji.slice(7)+'.webp';icon.alt='Эмодзи Telegram';icon.width=19;icon.height=19;}
              item.append(icon,' '+n);
            } else item.textContent = emoji + ' ' + n;
            return item;
          }));
        }).catch(() => {}).finally(() => { tgBusy--; pump(); });
      }
    }
    pump();
  }
  const originalFormats={"629":[["strong","Ванна или душевая?"]],"632":[["strong","Вот это синий!"],["strong","ванна и раковина в одном цвете"],["strong","«София» · литьевой мрамор"],["quote","Размеры, см150 × 70 · 150 × 75 · 160 × 70165 × 70 · 170 × 70 · 170 × 75170 × 80 · 175 × 75 · 180 × 70180 × 75 · 180 × 80 · 190 × 80190 × 90"],["strong","Размеры, см"],["strong","Варианты отделки ванны и раковины:"],["strong","Связаться с нами:"]],"639":[["strong","Всё поместилось. А из душа как выйти?"],["quote","📏 Проверьте на схеме ширину входа при полностью открытой створке. Хватит ли вам места выйти и обернуться полотенцем?"],["strong","Оглавление · 5 идей для маленькой ванной"],["quote","Каждую идею разберём в отдельном посте. По мере выхода будем добавлять ссылки прямо к названиям в этом списке."],["strong","Каждую идею разберём в отдельном посте."],["strong","Какой разбор ждёте больше всего?"],["em","Интерьеры на карточках — визуализации."],["strong","Связаться с нами:"]]};
  function formatMessage(card){
    for(const sign of card.querySelectorAll('.j-play'))sign.textContent='▶ Смотреть';
    if(card.dataset.typeset)return;
    const body=card.querySelector('.j-body');if(!body)return;
    card.dataset.typeset='1';
    const blocks=[...body.querySelectorAll('p,li,div,blockquote')].filter(el=>!el.querySelector('div,p,li,blockquote'));
    const number=card.querySelector('[data-telegram]')?.dataset.telegram;
    const lines=originalFormats[number]||[];
    for(const block of blocks){
      const value=block.textContent.trim();
      if(/^\d+[.)]\s/u.test(value))block.classList.add('j-numbered-line');
      for(const [kind,text] of lines){
        if(!value.includes(text))continue;
        if(kind==='quote'){if(value===text)block.classList.add('j-tg-quote');continue}
        const walk=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);let node;
        while((node=walk.nextNode())){
          if(node.parentElement.closest('b,strong,i,em')||!node.data.includes(text))continue;
          const part=node.splitText(node.data.indexOf(text));part.splitText(text.length);
          const mark=document.createElement(kind);part.replaceWith(mark);mark.append(part);break;
        }
      }
    }
    const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);const nodes=[];
    while(walker.nextNode())if(!walker.currentNode.parentElement.closest('a')&&walker.currentNode.data.includes('#'))nodes.push(walker.currentNode);
    for(const node of nodes){
      const f=document.createDocumentFragment(),str=node.data;let last=0;
      for(const m of str.matchAll(/#[\p{L}\p{N}_]+/gu)){
        f.append(str.slice(last,m.index));const a=document.createElement('a');a.textContent=m[0];a.href='https://t.me/s/GidVMS?q='+encodeURIComponent(m[0]);a.target='_blank';a.rel='noopener';f.append(a);last=m.index+m[0].length;
      }
      if(last){f.append(str.slice(last));node.replaceWith(f)}
    }
  }
  function bindVotes(scope) {
    if(scope.matches('[data-feed-id]'))formatMessage(scope);
    else scope.querySelectorAll('[data-feed-id]').forEach(formatMessage);
    for (const box of scope.querySelectorAll('.j-feed-social:not([data-rx-bound])')) {
      box.dataset.rxBound = '1';
      const buttons = Array.from(box.querySelectorAll('[data-reaction]'));
      const status = box.querySelector('.j-rx-status');
      const url = journal + 'reactions-v9.php?post=' + encodeURIComponent(box.dataset.post);
      let mine, loading, saving = false;
      const display = data => {
        if (!data || !data.counts || typeof data.mine !== 'string') throw Error('Не удалось получить реакции.');
        mine = data.mine;
        for (const button of buttons) {
          const n = data.counts[button.dataset.reaction] || 0;
          button.setAttribute('aria-pressed', String(mine === button.dataset.reaction));
          button.querySelector('span').textContent = n || '';
          button.dataset.count = String(n);
        }
      };
      const get = () => fetch(url, {credentials:'include', cache:'no-store'}).then(r => {if(!r.ok) throw Error(); return r.json();}).then(display);
      function init() {
        if (typeof mine === 'string') return Promise.resolve();
        if (!loading) {
          loading = (firstVisitor ? firstVisitor.then(get) : get()).finally(() => { loading = null; });
          if (!firstVisitor) firstVisitor = loading.catch(() => { firstVisitor = null; });
        }
        return loading;
      }
      const io = new IntersectionObserver(records => {
        if (!records.some(r => r.isIntersecting)) return;
        io.disconnect(); init().catch(() => {}); readTelegram(box);
      });
      io.observe(box);
      box.addEventListener('click', async event => {
        const button = event.target.closest('[data-reaction]');
        if (!button || saving) return;
        saving = true;
        status.textContent = '';
        try {
          await init();
          const selected = button.dataset.reaction;
          const response = await fetch(url, {method:'POST', credentials:'include', headers:{'Content-Type':'application/json'}, body:JSON.stringify({reaction: mine === selected ? '' : selected})});
          if (!response.ok) throw Error();
          display(await response.json());
        } catch { status.textContent = 'Не удалось сохранить реакцию. Нажмите ещё раз.'; }
        finally { saving = false; }
      });
    }
  }

  function paint(root) {
    for (const button of root.querySelectorAll('[data-pin-post]')) {
      button.hidden = rights?.canPin !== true;
      button.disabled = saving;
      button.textContent = rights?.ids.includes(button.dataset.pinPost) ? 'Открепить' : 'Закрепить';
    }
    const bar = root.querySelector('.j-feed-pin');
    if (!bar) return;
    if(!bar.dataset.initialPins)bar.dataset.initialPins=JSON.stringify([...bar.querySelectorAll('[data-pin-select]')].map(a=>a.dataset.pinSelect));
    const ids=rights?.ids||JSON.parse(bar.dataset.initialPins);
    const links = ids.map(id => root.querySelector('.j-list [data-feed-jump="' + CSS.escape(id) + '"]')).filter(Boolean);
    const reading=bar.dataset.reading;
    const eligible=links.length===1 ? links : links.filter(a=>a.dataset.feedJump!==reading);
    bar.hidden=!eligible.length;
    if (!eligible.length) {
      bar.dataset.selectedPin = '';
      bar.querySelector('details').open = false;
      return;
    }
    const here=links.findIndex(a=>a.dataset.feedJump===reading);
    const link=eligible.find(item=>item.dataset.feedJump===bar.dataset.selectedPin)||(here<0?eligible[0]:links[(here+1)%links.length]);
    const id = link.dataset.feedJump;
    const index = links.indexOf(link) + 1;
    bar.dataset.selectedPin = id;
    const open = bar.querySelector('[data-pin-open]');
    open.dataset.feedJump = id;
    open.href = link.href;
    const title = link.querySelector('span')?.textContent || link.textContent.trim();
    bar.querySelector('[data-pin-title]').textContent = title;
    const thumb = bar.querySelector('.j-pin-thumb');
    const src = link.dataset.thumb;
    if (!src) thumb.replaceChildren();
    else if (thumb.querySelector('img')?.getAttribute('src') !== src) {
      const image = new Image(36, 36);
      image.alt = '';
      image.src = src;
      thumb.replaceChildren(image);
    }
    const counter = bar.querySelector('[data-pin-count]');
    counter.textContent=index+' из '+links.length;
    bar.style.setProperty('--pin-total',links.length);bar.style.setProperty('--pin-index',index-1);

    const choices = bar.querySelector('[data-pin-choices]');
    const signature = JSON.stringify(links.map(item => [item.dataset.feedJump, item.href, item.textContent.trim()]));
    if (signature !== choices.dataset.signature) {
      choices.dataset.signature = signature;
      choices.replaceChildren(...links.map((item, n) => {
        const choice = document.createElement('a');
        choice.href = item.href;
        choice.dataset.pinSelect = item.dataset.feedJump;
        const number = document.createElement('span');
        number.textContent = String(n + 1);
        const label = document.createElement('b');
        label.textContent = item.querySelector('span')?.textContent || item.textContent.trim();
        choice.append(number, label);
        return choice;
      }));
    }
    for (const choice of choices.children) {
      if (choice.dataset.pinSelect === id) choice.setAttribute('aria-current', 'true');
      else choice.removeAttribute('aria-current');
    }
  }

  function paintAll() {
    document.querySelectorAll('.j-v3').forEach(paint);
  }

  function refreshRights() {
    if (check || !document.querySelector('.j-feed, [data-pin-post]')) return;
    const version = identityVersion;
    const revision = pinRevision;
    check = fetch(journal + 'pin-v10.php', {credentials: 'include', cache: 'no-store'})
      .then(async response => {
        if (!response.ok) throw Error();
        const data = await response.json();
        if (version === identityVersion && revision === pinRevision && !saving && typeof data.canPin === 'boolean' && Array.isArray(data.ids)) {
          checkedAt = Date.now();
          rights = data;
          paintAll();
        }
      })
      .catch(() => {
        if (version === identityVersion && revision === pinRevision && !saving) {
          rights = null;
          paintAll();
        }
      })
      .finally(() => {
        check = null;
        if (version !== identityVersion || (revision !== pinRevision && !rights && !saving)) refreshRights();
      });
  }

  function resetIdentity() {
    identityVersion++;
    checkedAt = 0;
    rights = null;
    paintAll();
    refreshRights();
  }
  document.addEventListener('gid-profile-ready', resetIdentity);
  window.addEventListener('pageshow', event => { if (event.persisted) resetIdentity(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resetIdentity(); });

  function announce(root, text, near) {
    let output = root.querySelector('.j-feed-status, .j-pin-status');
    if (!output && near) {
      output = document.createElement('small');
      output.className = 'j-pin-status';
      output.setAttribute('role','status');
      near.after(output);
    }
    if (output) output.textContent = text;
  }

  async function pin(root, button) {
    if (saving || rights?.canPin !== true) return;
    saving = true;
    pinRevision++;
    const id = button.dataset.pinPost;
    const action = rights.ids.includes(id) ? 'remove' : 'add';
    const version = identityVersion;
    paintAll();
    try {
      const response = await fetch(journal + 'pin-v10.php', {
        method: 'POST', credentials: 'include',
        headers: {'Content-Type': 'application/json', 'X-CSRF-Token': rights.csrf},
        body: JSON.stringify({id, action})
      });
      const result = await response.json();
      if (version !== identityVersion) { resetIdentity(); return; }
      if (typeof result.canPin === 'boolean' && Array.isArray(result.ids)) {
        rights = result;
        checkedAt = Date.now();
      }
      if (!response.ok) {
        if (response.status === 403) resetIdentity();
        throw Error(result.error || 'Не удалось изменить закреп.');
      }
      if (action === 'add') {
        const bar = root.querySelector('.j-feed-pin');
        if (bar) bar.dataset.selectedPin = id;
      }
      announce(root, action === 'add' ? 'Публикация закреплена.' : 'Закреп снят.', button);
    } catch (error) {
      announce(root, error.message || 'Не удалось изменить закреп.', button);
    } finally {
      saving = false;
      pinRevision++;
      paintAll();
      if (!rights) refreshRights();
    }
  }

  function setupStream(root, feed) {
    const stream = feed.querySelector('.j-stream');
    const entries = feed.querySelector('.j-feed-entries');
    const list = feed.querySelector('.j-list');
    const toggle = feed.querySelector('.j-list-toggle');
    const before = feed.querySelector('[data-direction="before"]');
    const after = feed.querySelector('[data-direction="after"]');
    let pending = null;
    let autoScroll = true;
    let previousTop = 0;
    feed.id='gid-water-feed';
    toggle.remove();
    const panel=feed.closest('.gj-feed-panel');
    if(panel)panel.classList.add('wf-panel');
    const links=Array.from(list.querySelectorAll('a[data-feed-jump]'));
    const itemList=document.createElement('div');
    itemList.className='wf-post-list';
    list.append(itemList);
    itemList.append(...links);
    for(const a of links){
      a.setAttribute('aria-label',a.textContent.trim());
      if(!a.querySelector('img')){
        const fallback=document.createElement('i');
        fallback.className='wf-no-photo';fallback.setAttribute('aria-hidden','true');fallback.textContent='¶';
        a.prepend(fallback);
      }
    }
    const bar=feed.querySelector('.j-feed-pin');
    if(bar){
      const summary=bar.querySelector('summary');
      summary.removeAttribute('data-pin-count');
      summary.removeAttribute('aria-label');
      summary.textContent='Все закрепы';
      const label=bar.querySelector('.j-pin-text>b');
      const count=document.createElement('span');
      count.setAttribute('data-pin-count','');
      label.replaceChildren('Закреплено · ',count);
    }
    const byId=new Map(links.map(a=>[a.dataset.feedJump,a]));
    const slugs=new Map();
    const mediaCache=new Map();
    const initialRequest=window.gidFeedTarget();
    let restoring=true, following=false, reading=null, savedTimer=0, selectedId='', selectedTop=0;
    const sessionKey='gid-feed-read-position-2';
    const scrollParts='.j-cell,.j-copy h2,.j-body p,.j-feed-social,.j-disc';
    const bottomGap=()=>stream.scrollHeight-stream.clientHeight-stream.scrollTop;
    function slugFrom(a){
      try{const u=new URL(a);return u.searchParams.get('post')||decodeURIComponent(u.pathname.split('/').filter(Boolean).pop()||'');}catch{return '';}
    }
    for(const a of links){
      const slug=slugFrom(a.href);slugs.set(a.dataset.feedJump,slug);
      a.href=window.gidFeedURL(slug);
    }
    function updatePinLinks(){
      for(const a of feed.querySelectorAll('[data-pin-select],[data-pin-open]')){
        const slug=slugs.get(a.dataset.pinSelect||a.dataset.feedJump);
        if(slug)a.href=window.gidFeedURL(slug);
      }
    }
    function prepareCard(card){
      const id=card.dataset.feedId,slug=slugs.get(id),title=card.querySelector('h2 [data-detail]');
      if(slug&&title)title.href=window.gidFeedURL(slug);
      let media=[];try{media=JSON.parse(card.querySelector('.j-album')?.dataset.media||'[]')}catch{}
      mediaCache.set(id,media);
      const slot=card.querySelector('.j-feed-permalink');
      if(slot&&!slot.querySelector('.wf-share-post')){
        const btn=document.createElement('button');btn.type='button';btn.className='wf-share-post';btn.title='Скопировать ссылку на запись';btn.setAttribute('aria-label',btn.title);
        btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m9 15 6-6m-5.5-2 2-2a4 4 0 0 1 5.7 5.7l-2.1 2.1m-.6 4.2-2 2a4 4 0 1 1-5.7-5.7L9 11"/></svg>';
        const field=document.createElement('input');field.type='text';field.className='wf-share-url';field.readOnly=true;field.hidden=true;field.setAttribute('aria-label','Ссылка на запись в Ленте');slot.append(btn,field);
      }
    }
    entries.querySelectorAll('[data-feed-id]').forEach(prepareCard);
    updatePinLinks();
    const thumbJobs=[],pendingThumb=new Set();let thumbBusy=0;
    function thumbFallback(a,img){
      const id=a.dataset.feedJump;if(pendingThumb.has(id))return;pendingThumb.add(id);
      thumbJobs.push(async()=>{
        let media=mediaCache.get(id);
        if(!media){try{
          const u=new URL(feed.dataset.feedUrl);u.searchParams.set('at',id);u.searchParams.set('chunk','1');
          const r=await fetch(u,{credentials:'omit'});if(r.ok){const doc=new DOMParser().parseFromString(await r.text(),'text/html');media=JSON.parse(doc.querySelector('[data-feed-id="'+CSS.escape(id)+'"] .j-album')?.dataset.media||'[]');mediaCache.set(id,media);}
        }catch{}}
        const candidates=[...new Set((media||[]).map(f=>f.kind==='photo'?f.src:f.poster).filter(Boolean))];
        for(const src of candidates){
          if(!a.isConnected)return;
          if(src===img.src)continue;
          const ok=await new Promise(resolve=>{const test=new Image();test.onload=()=>resolve(test.naturalWidth>8);test.onerror=()=>resolve(false);test.src=src;});
          if(ok){img.src=src;img.hidden=false;a.dataset.thumb=src;return;}
        }
        img.hidden=true;
      });
      function work(){while(thumbBusy<2&&thumbJobs.length){thumbBusy++;thumbJobs.shift()().finally(()=>{thumbBusy--;work();});}}
      work();
    }
    for(const a of links){
      let img=a.querySelector('img');
      if(!img){img=document.createElement('img');img.alt='';img.loading='lazy';a.prepend(img);}
      img.addEventListener('error',()=>thumbFallback(a,img));
      img.addEventListener('load',()=>{if(img.naturalWidth<9)thumbFallback(a,img);});
      if(a.dataset.feedJump==='a90im1d0y1'){
        const src='https://raw.githubusercontent.com/Santehsalon-coder/gidvms-tilda-photos/4ab10273e007de0651e6110d3c8598e573b45505/editorial/publications/reader-20261212/a90im1d0y1.webp';img.src=src;a.dataset.thumb=src;
      }else if(!img.getAttribute('src')||/store-mark|placeholder|no[-_]photo/i.test(img.src)||(img.complete&&img.naturalWidth<9)){
        thumbFallback(a,img);
      }
    }
    function readSaved(){
      const state=history.state?.gidFeedPosition;
      if(state&&state.slug===initialRequest.slug)return state;
      if(performance.getEntriesByType('navigation')[0]?.type==='reload'){
        try{const saved=JSON.parse(sessionStorage.getItem(sessionKey));if(saved?.slug===initialRequest.slug&&saved.slug)return saved;}catch{}
      }
      return null;
    }
    function sight(){
      if(bottomGap()<=3&&!entries.dataset.newer)return entries.lastElementChild;
      if(selectedId&&Math.abs(stream.scrollTop-selectedTop)<2)return entries.querySelector('[data-feed-id="'+CSS.escape(selectedId)+'"]');
      const rect=stream.getBoundingClientRect(),line=rect.top+rect.height*.3;
      return [...entries.children].find(a=>a.getBoundingClientRect().bottom>line)||entries.lastElementChild;
    }
    function snapshot(){
      const el=sight();if(!el)return null;
      const frame=stream.getBoundingClientRect(),r=el.getBoundingClientRect(),y=frame.top+frame.height*.3;
      const parts=[...el.querySelectorAll(scrollParts)];const part=parts.findIndex(n=>{const a=n.getBoundingClientRect();return a.top<=y&&a.bottom>y;});
      return {id:el.dataset.feedId,slug:slugs.get(el.dataset.feedId),offset:r.top-frame.top,part,dy:part<0?0:parts[part].getBoundingClientRect().top-frame.top,bottom:bottomGap()<=3&&!entries.dataset.newer};
    }
    function restorePosition(s){
      if(!s)return false;const el=entries.querySelector('[data-feed-id="'+CSS.escape(s.id)+'"]');if(!el)return false;
      if(s.bottom&&!entries.dataset.newer)stream.scrollTop=stream.scrollHeight;
      else{
        const part=s.part>=0?el.querySelectorAll(scrollParts)[s.part]:null;
        stream.scrollTop+=(part||el).getBoundingClientRect().top-stream.getBoundingClientRect().top-(part?s.dy:s.offset);
      }
      previousTop=stream.scrollTop;return true;
    }
    function persist(){
      clearTimeout(savedTimer);savedTimer=0;
      if(!root.isConnected||restoring||location.pathname.replace(/\/$/,'')!=='/lenta'||document.querySelector('.gj-post-dialog[open]'))return;
      const pos=snapshot();if(!pos?.slug)return;
      const href=window.gidFeedURL(pos.slug),prev=history.state?.gidFeedPosition;
      if(location.href!==href||!prev||prev.id!==pos.id||prev.bottom!==pos.bottom||Math.abs(prev.offset-pos.offset)>1||prev.part!==pos.part||Math.abs(prev.dy-pos.dy)>1){
        try{history.replaceState({...history.state,gidFeedPosition:pos},'',href);}catch{}
      }
      try{sessionStorage.setItem(sessionKey,JSON.stringify(pos));}catch{}
    }
    function updateReading(){
      reading=snapshot();if(!reading)return;
      active(reading.id);syncPin(reading.id);following=reading.bottom;
      if(!restoring){clearTimeout(savedTimer);savedTimer=setTimeout(persist,180);}
    }

    let highlighted='';
    let counterTimer=0;
    function flashCount(){
      if(!bar||bar.hidden)return;
      bar.classList.add('j-changing-pin');clearTimeout(counterTimer);
      counterTimer=setTimeout(()=>bar.classList.remove('j-changing-pin'),850);
    }
    function syncPin(id,explicit=false){
      if(!bar||!id||bar.dataset.reading===id)return;
      bar.dataset.reading=id;
      const ids=rights?.ids||[...bar.querySelectorAll('[data-pin-select]')].map(a=>a.dataset.pinSelect);
      const n=ids.indexOf(id);
      if(n>=0&&(explicit||bar.dataset.selectedPin===id))bar.dataset.selectedPin=ids[(n+1)%ids.length];
      paint(root);
    }
    function stepPin(step){
      const ids=[...bar.querySelectorAll('[data-pin-select]')].map(a=>a.dataset.pinSelect).filter(id=>id!==bar.dataset.reading);
      if(!ids.length)return;
      const n=ids.indexOf(bar.dataset.selectedPin);
      bar.dataset.selectedPin=ids[(n+step+ids.length)%ids.length];paint(root);flashCount();
    }
    let lastStep=0,startY=null;
    bar?.addEventListener('wheel',e=>{
      if(!e.deltaY||bar.querySelector('details').open)return;
      e.preventDefault();flashCount();if(Date.now()-lastStep>240){stepPin(Math.sign(e.deltaY));lastStep=Date.now()}
    },{passive:false});
    bar?.addEventListener('touchstart',e=>{startY=e.touches[0]?.clientY},{passive:true});
    bar?.addEventListener('touchend',e=>{const dy=startY-e.changedTouches[0]?.clientY;if(Math.abs(dy)>18&&!bar.querySelector('details').open)stepPin(Math.sign(dy));startY=null},{passive:true});

    function chunkUrl(direction, id) {
      const url = new URL(feed.dataset.feedUrl, location.href);
      url.searchParams.set(direction, id);
      return url;
    }

    function controls() {
      for (const [link, id] of [[before, entries.dataset.older], [after, entries.dataset.newer]]) {
        link.hidden = !id;
        if (id) link.href = chunkUrl(link.dataset.direction, id).href;
      }
    }

    function active(id) {
      if (!id || highlighted===id) return;
      highlighted=id;
      list.querySelector('[aria-current]')?.removeAttribute('aria-current');
      const link=list.querySelector('[data-feed-jump="' + CSS.escape(id) + '"]');
      if(!link)return;
      link.setAttribute('aria-current','location');
      const item=link.getBoundingClientRect(),rail=itemList.getBoundingClientRect();
      if(item.top<rail.top)itemList.scrollTop+=item.top-rail.top;
      else if(item.bottom>rail.bottom)itemList.scrollTop+=item.bottom-rail.bottom;
    }

    function goTo(id) {
      const target = entries.querySelector('[data-feed-id="' + CSS.escape(id) + '"]');
      if (!target) return false;
      const top = stream.getBoundingClientRect().top;
      const offset = target.getBoundingClientRect().top - top;
      stream.scrollTop += offset;
      selectedId = id;
      selectedTop = stream.scrollTop;
      previousTop = stream.scrollTop;
      active(id);syncPin(id,true);flashCount();
      if(!restoring)updateReading();
      toggle.setAttribute('aria-expanded', 'false');
      return true;
    }

    async function load(direction, id, polling=false) {
      if (!id || (pending && direction !== 'at')) return;
      pending?.abort();
      const request = new AbortController();
      pending = request;
      const url = chunkUrl(direction, id);
      url.searchParams.set('chunk','1');
      try {
        const response = await fetch(url, {signal: request.signal, credentials: 'omit'});
        if (!response.ok) throw Error();
        const markup = await response.text();
        if (pending !== request || !root.isConnected) return;
        const batch = new DOMParser().parseFromString(markup, 'text/html').querySelector('.j-feed-entries');
        if (!batch) throw Error();
        const replace = direction === 'at';
        const cards = Array.from(batch.querySelectorAll(':scope > [data-feed-id]'))
          .filter(card => replace || !entries.querySelector('[data-feed-id="' + CSS.escape(card.dataset.feedId) + '"]'))
          .map(card => document.importNode(card, true));
        const anchor=replace?null:snapshot(),wasFollowing=following;
        for(const card of cards){
          window.gidCleanEditorial?.(card);
          const uid=card.dataset.feedId;
          if(!byId.has(uid)){
            const link=document.createElement('a'),caption=document.createElement('span'),img=document.createElement('img');
            caption.textContent=card.querySelector('h2')?.textContent||'Запись';img.alt='';img.loading='lazy';
            const slug=slugFrom(card.dataset.seoUrl||card.querySelector('h2 a')?.href||'');
            slugs.set(uid,slug);link.href=window.gidFeedURL(slug);link.dataset.feedJump=uid;link.append(img,caption);
            link.setAttribute('aria-label',caption.textContent);byId.set(uid,link);itemList.prepend(link);
            const first=card.querySelector('.j-album img')?.src;if(first){img.src=first;link.dataset.thumb=first;}
            img.addEventListener('error',()=>thumbFallback(link,img));
          }
          prepareCard(card);
        }
        if(replace)entries.replaceChildren(...cards);
        else if(direction==='before')entries.prepend(...cards);
        else entries.append(...cards);
        if (direction !== 'after') entries.dataset.older = batch.dataset.older || '';
        if (direction !== 'before') entries.dataset.newer = batch.dataset.newer || '';
        if(direction==='before'&&entries.dataset.older===id)entries.dataset.older='';
        if(direction==='after'&&entries.dataset.newer===id)entries.dataset.newer='';
        controls();
        for (const card of cards) {window.gidJournalReadV2?.(card);bindVotes(card);}
        paint(root);
        if(replace){if(restoring)finishStart(id);else goTo(id);}
        else if(polling&&wasFollowing&&!entries.dataset.newer)stream.scrollTop=stream.scrollHeight;
        else if(anchor)restorePosition(anchor);
        previousTop=stream.scrollTop;
        updatePinLinks();updateReading();
        announce(root,'');
        autoScroll = true;
      } catch (error) {
        if (error.name === 'AbortError' || !root.isConnected) return;
        if(restoring){restoring=false;stream.removeAttribute('aria-busy');}
        if(polling)return;
        autoScroll = false;
        announce(root, 'Не удалось загрузить записи. Нажмите ссылку ещё раз.');
      } finally {
        if (pending === request) {
          pending = null;
          if(autoScroll&&root.isConnected&&!before.hidden&&entries.dataset.older){
            olderEdge.unobserve(before);
            olderEdge.observe(before);
          }
        }
      }
    }

    feed.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const choice = event.target.closest('[data-pin-select]');
      if (choice) {
        event.preventDefault();
        const bar = choice.closest('.j-feed-pin');
        const id=choice.dataset.pinSelect;
        bar.dataset.selectedPin=id;
        bar.querySelector('details').open = false;
        if(!goTo(id))load('at',id);
        paint(root);
        bar.querySelector('[data-pin-open]').focus({preventScroll: true});
        return;
      }
      const link = event.target.closest('[data-feed-jump], [data-direction]');
      if (!link || link.hidden) return;
      event.preventDefault();
      if (link.hasAttribute('data-feed-jump')) {
        const id = link.dataset.feedJump;
        pending?.abort();
        if (!goTo(id)) load('at', id);
        return;
      }
      const direction = link.dataset.direction;
      load(direction, direction === 'before' ? entries.dataset.older : entries.dataset.newer);
    });

    const picker = feed.querySelector('.j-pin-picker');
    if (picker) {
      picker.addEventListener('keydown', event => {
        if (event.key === 'Escape' && picker.open) {
          picker.open = false;
          picker.querySelector('summary').focus();
          event.stopPropagation();
        }
      });
      picker.addEventListener('focusout', event => {
        if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
      });
      feed.addEventListener('click', event => {
        if (picker.open && !picker.contains(event.target)) picker.open = false;
      });
    }

    const cleanup=new AbortController(), options={signal:cleanup.signal};
    const saved=readSaved();
    const requested=initialRequest.id || (initialRequest.slug&&links.find(a=>slugs.get(a.dataset.feedJump)===initialRequest.slug)?.dataset.feedJump) || feed.dataset.target;
    function finishStart(id){
      if(saved&&saved.id===id)restorePosition(saved);
      else if(id)goTo(id);
      else{stream.scrollTop=stream.scrollHeight;previousTop=stream.scrollTop;}
      restoring=false;stream.removeAttribute('aria-busy');updateReading();persist();
    }
    function onScroll(){
      if(restoring)return;
      const top=stream.scrollTop,up=top<previousTop,down=top>previousTop;
      previousTop=top;updateReading();
      if(!pending&&autoScroll){
        if(up&&top<220&&entries.dataset.older)load('before',entries.dataset.older);
        else if(down&&bottomGap()<220&&entries.dataset.newer)load('after',entries.dataset.newer);
      }
    }
    stream.addEventListener('scroll',onScroll,{passive:true});
    const olderEdge=new IntersectionObserver(records=>{
      if(!root.isConnected)return;
      if(!restoring&&autoScroll&&!pending&&records.some(r=>r.isIntersecting)&&entries.dataset.older&&stream.scrollTop<220)load('before',entries.dataset.older);
    },{root:stream,rootMargin:'160px 0px 0px'});
    olderEdge.observe(before);
    if(requested&&!entries.querySelector('[data-feed-id="'+CSS.escape(requested)+'"]')){
      stream.setAttribute('aria-busy','true');load('at',requested);
    }else finishStart(requested);
    const resize=new ResizeObserver(()=>{
      if(!stream.isConnected||restoring||!reading)return;
      if(Math.abs(stream.scrollTop-previousTop)<2){if(following&&!entries.dataset.newer)stream.scrollTop=stream.scrollHeight;else restorePosition(reading);}
      previousTop=stream.scrollTop;updateReading();
    });
    resize.observe(entries);resize.observe(stream);
    const closeButton=panel?.querySelector('.gj-feed-back');let pendingRail=0;
    function fitRail(){
      pendingRail=0;if(!closeButton||!feed.isConnected)return;
      if(!matchMedia('(max-width:740px)').matches){list.style.removeProperty('--wf-rail-height');return;}
      const px=Math.max(0,closeButton.getBoundingClientRect().top-list.getBoundingClientRect().top-11);
      if(px>1)list.style.setProperty('--wf-rail-height',px+'px');
    }
    const fitSoon=()=>{if(!pendingRail)pendingRail=requestAnimationFrame(fitRail);};
    const railResize=new ResizeObserver(fitSoon);
    railResize.observe(feed);if(closeButton)railResize.observe(closeButton);if(bar)railResize.observe(bar);
    window.addEventListener('resize',fitSoon,options);
    window.visualViewport?.addEventListener('resize',fitSoon,options);
    window.visualViewport?.addEventListener('scroll',fitSoon,options);fitRail();
    let lastPoll=Date.now();
    function poll(){
      if(!feed.isConnected){cleanup.abort();clearInterval(interval);olderEdge.disconnect();resize.disconnect();railResize.disconnect();clearTimeout(savedTimer);return;}
      if(document.hidden||pending||restoring||Date.now()-lastPoll<55000)return;
      if(!entries.dataset.newer&&entries.lastElementChild){lastPoll=Date.now();load('after',entries.lastElementChild.dataset.feedId,true);}
    }
    const interval=setInterval(poll,60000);
    window.addEventListener('pagehide',persist,options);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)persist();else poll();},options);
    feed.addEventListener('click',async event=>{
      const btn=event.target.closest('.wf-share-post');if(!btn)return;
      const card=btn.closest('[data-feed-id]'),field=card.querySelector('.wf-share-url');
      field.value=window.gidFeedURL(slugs.get(card.dataset.feedId));field.hidden=false;
      try{await navigator.clipboard.writeText(field.value);field.setAttribute('aria-label','Ссылка на запись скопирована');}catch{field.focus({preventScroll:true});field.select();}
    });

  }

  function bind(root) {
    if (!root) return;
    const feed = root.querySelector('.j-feed');
    if (!feed && !root.querySelector('[data-pin-post]')) return;
    if (!root.dataset.feedBound) {
      root.dataset.feedBound = '1';
      if (feed) { setupStream(root, feed); bindVotes(feed); }
      root.addEventListener('click', event => {
        const button = event.target.closest('[data-pin-post]');
        if (button && !button.hidden) pin(root,button);
      });
    }
    paint(root);
    if (!rights || Date.now() - checkedAt > 15000) refreshRights();
  }
  window.gidJournalFeed = bind;
  window.gidJournalWaterFeed = true;
  document.querySelectorAll('.j-v3').forEach(bind);
})();
