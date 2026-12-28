(()=>{
'use strict';
const NEW_YEAR_ENABLED = true;
const TREE='https://raw.githubusercontent.com/Santehsalon-coder/gidvms-tilda-photos/holiday-assets-2027/new-year-2027/gidvms-tree.webp';
if(!window.ResizeObserver||!window.IntersectionObserver||window.GidVmsHoliday || location.pathname!=='/' || /(?:^|[?&])(?:gc|gs|gp|cart|q)=/.test(location.search))return;
const css=`
.gid-winter,.gid-winter *{pointer-events:none!important;user-select:none!important;box-sizing:border-box}
.gid-winter{position:absolute!important;inset:0;overflow:hidden;border-radius:inherit;z-index:1;contain:strict;isolation:isolate;--ny-run:paused}
.gid-winter[data-live]{--ny-run:running}
.gid-winter .ny-pine{position:absolute;bottom:var(--ny-base);left:var(--ny-mid);width:calc(var(--ny-h) / 2);height:var(--ny-h);transform:translateX(-50%);visibility:hidden}
.gid-winter[data-loaded] .ny-pine{visibility:visible}
.gid-winter .ny-pine>img{display:block!important;position:relative!important;inset:auto!important;margin:0!important;padding:0!important;border:0!important;max-width:none!important;width:100%!important;height:100%!important;object-fit:contain!important}
.gid-winter .ny-pine::before,.gid-winter .ny-pine::after{content:'';position:absolute}
.gid-winter .ny-pine::before{inset:-1% -6% -3%;background:radial-gradient(ellipse at 50% 77%,#ffb73a2e,transparent 65%)}
.gid-winter .ny-pine::after{top:94%;left:-10%;width:120%;height:17%;z-index:-1;background:radial-gradient(ellipse 52% 18% at 50% 29%,#100c05e6,transparent),radial-gradient(ellipse 6% 55% at 44% 34%,#ffcc7aa6,transparent),radial-gradient(ellipse 4% 48% at 60% 35%,#ffd18780,transparent),radial-gradient(ellipse 4% 47% at 24% 31%,#f7b34778,transparent),radial-gradient(ellipse at 49% 35%,#ffad306e,transparent 70%);filter:blur(1.3px)}
.gid-winter .ny-lamp{position:absolute;width:9%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(#fffde2 2%,#ffe39fce 13%,#ffc25959 37%,transparent 73%);animation:ny-glow27 4.9s ease-in-out infinite alternate;animation-play-state:var(--ny-run)}
@keyframes ny-glow27{0%,30%{opacity:.04}75%{opacity:.8}100%{opacity:.26}}
.gid-winter .ny-air,.gid-winter .ny-lane{display:block;position:absolute;top:0;left:0;height:100%;width:100%;overflow:hidden}
.gid-winter .ny-lane{width:var(--ny-r);animation:ny-drift27 var(--ny-d) linear infinite;animation-delay:var(--ny-offset);animation-play-state:var(--ny-run);overflow:visible}
.gid-winter .ny-lane::before{content:'';display:block;width:100%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 3px #d9f3ffb0}
.gid-winter .ny-soft::before{filter:blur(.9px)}
.gid-winter .ny-air{clip-path:polygon(0 0,32% 0,32% 11%,0 11%,0 89%,32% 89%,32% 100%,59% 100%,59% 0,67% 0,67% 100%,0 100%)}
@media(min-width:1101px) and (max-width:1290px){
 .gid-winter .ny-air{clip-path:polygon(0 0,32% 0,32% 11%,0 11%,0 89%,32% 89%,32% 100%,59% 100%,59% 50%,62.5% 50%,62.5% 22%,59% 22%,59% 0,67% 0,67% 100%,0 100%)}
}
@media(max-width:640px){
 .gid-winter .ny-air{clip-path:polygon(0 0,38% 0,38% 6%,3% 6%,3% 83%,32% 83%,32% 100%,0 100%)}
 .gid-winter .ny-pine::after{filter:blur(.65px)}
}
.gid-winter .ny-lane.ny-edge{height:11%;animation-name:ny-edge27}
.gid-winter .ny-edge.ny-low{top:89%}
@media(max-width:640px){
 .gid-winter .ny-lane.ny-edge{height:6%}
 .gid-winter .ny-edge.ny-low{height:17%;top:83%}
}
@keyframes ny-edge27{0%{transform:translate(0,-8%);opacity:0}32%{opacity:var(--ny-alpha)}70%{opacity:calc(var(--ny-alpha) * .75)}100%{transform:translate(var(--ny-a),100%);opacity:0}}
@keyframes ny-drift27{0%{transform:translate3d(0,-4%,0)}25%{transform:translate3d(var(--ny-a),22%,0)}50%{transform:translate3d(0,48%,0)}75%{transform:translate3d(calc(-1 * var(--ny-a)),74%,0)}100%{transform:translate3d(0,100%,0)}}
@media(prefers-reduced-motion:reduce){.gid-winter .ny-lamp,.gid-winter .ny-air{display:none!important}.gid-winter .ny-lamp,.gid-winter .ny-lane{animation:none!important}}
`;
let enabled=false,stop;
function set(value){
 const on=value===true;
 if(on===enabled)return;
 enabled=on;
 if(!on){stop?.();stop=null;return}
 if(document.readyState==='loading'&&!document.querySelector('#gvs-shop main>[data-static-hero36]')){
  document.addEventListener('DOMContentLoaded',mount,{once:true});
  stop=()=>document.removeEventListener('DOMContentLoaded',mount);
 }else mount();
}
function mount(){
 const hero=document.querySelector('#gvs-shop main>[data-static-hero36]');
 const desk=hero?.querySelector('.gvs-hero-box'),phone=hero?.querySelector('.gvs-mobile-slider.gvs-hero30');
 if(!enabled||!desk||!phone||hero.querySelector('.gid-winter'))return;
 const add=(parent,cls,tag='span')=>{let e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e};
 const style=document.createElement('style');style.textContent=css;style.id='gid-winter-style';document.head.appendChild(style);
 const layer=document.createElement('div');layer.className='gid-winter';layer.setAttribute('aria-hidden','true');layer.inert=true;
 const pine=add(layer,'ny-pine'),img=add(pine,'','img'),air=add(layer,'ny-air');
 img.alt='';img.width=360;img.height=720;img.draggable=false;img.decoding='async';img.fetchPriority='low';
 img.onload=()=>{if(img.naturalWidth===360)layer.setAttribute('data-loaded','')};
 [[45,19],[58,30],[38,41],[46,49],[70,53],[34,65],[52,76],[74,87],[24,93]].forEach(([x,y],i)=>{
  let e=add(pine,'ny-lamp');e.style.left=x+'%';e.style.top=y+'%';e.style.animationDelay=(-i*1.72)+'s';e.style.animationDuration=(3.6+(i%5)*.51)+'s';
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let current=null,size='',inside=false,active=true;
 function snow(phoneMode,tablet){
  const lanes=phoneMode?[1,4,9,10,16,17,22,23,29,30,35,1.3]:tablet?[2,3,7,9,13,16,19,21,24,27,29,60,61.5,63,64,65.6]:[2,3.8,5.3,7.2,9,10.5,12,13.7,15.2,17,19,20.8,22,24,26,27,28.5,30.5,59.8,60.9,62.2,63,64.1,65,66];
  air.replaceChildren();
  lanes.forEach((x,i)=>{
   const e=add(air,'ny-lane'+(i%5===3?' ny-soft':''));
   const dur=(phoneMode?15:11)+((i*37)% (phoneMode?47:89))/10;
   const start=(i*.382+.103)%1;
   e.style.cssText='left:'+x+'%;opacity:'+(0.41+((i*3)%8)*.063)+';--ny-r:'+(2+((i*13)%7)*(phoneMode ? .26 : .42))+'px;--ny-d:'+dur+'s;--ny-offset:'+(-start*dur)+'s;--ny-a:'+(phoneMode?1.8:5+i%5)+'px';
   if((!phoneMode||x>2) && x<36){
    e.classList.add('ny-edge');
    if(phoneMode ? i%2===0&&x<32 : i%2)e.classList.add('ny-low');
    e.style.setProperty('--ny-alpha',e.style.opacity);
    e.style.setProperty('--ny-d',((phoneMode?4:2.6)+i%4*.41)+'s');
    e.style.setProperty('--ny-a',(i%3?-5:6)+'px');
   }
  });
 }
 function play(){
  const show=active&&inside&&!!current&&!document.hidden;
  if(show&&!img.hasAttribute('src'))img.src=TREE;
  layer.toggleAttribute('data-live',show&&!reduce.matches);
 }
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.target===current){inside=e.isIntersecting&&e.intersectionRatio>0;play()}});
 function fit(){
  if(!active)return;
  const mobile=phone.clientWidth>0&&phone.clientHeight>0;
  const node=mobile?phone:desk.clientWidth>0&&desk.clientHeight>0?desk:null;
  if(node!==current){
   io.disconnect();inside=false;current=node;layer.remove();
   if(node){node.appendChild(layer);io.observe(node)}
  }
  if(!node){play();return}
  const w=node.clientWidth,h=node.clientHeight,tab=!mobile&&innerWidth<=1100;
  const kind=mobile?'m':tab?'t':'d';
  if(kind!==size){snow(mobile,tab);size=kind}
  let height=Math.min(h*.843,w*.213),mid=.676*w-height*.25,base=h*.092;
  if(!mobile&&!tab&&w<1250){
   const left=node.getBoundingClientRect().left;
   const safeRight=.676*w;
   for(const label of node.querySelectorAll('.gvs-intro-trust a,.gvs-intro-trust span')){
    const range=document.createRange();range.selectNodeContents(label);
    for(const box of range.getClientRects())if(box.width)height=Math.min(height,2*Math.max(0,safeRight-(box.right-left)-6));
   }
   mid=safeRight-height*.25;
  }
  if(mobile){
   if(w<345){height=38;mid=76;base=6}
   else{height=Math.min(.56*h,82,Math.max(62,.44*w-86))-4;mid=Math.max(160,.429*w);base=35}
  }
  layer.style.setProperty('--ny-mid',mid+'px');
  layer.style.setProperty('--ny-base',base+'px');
  layer.style.setProperty('--ny-h',height+'px');
  play();
 }
 const ro=new ResizeObserver(fit);ro.observe(desk);ro.observe(phone);
 reduce.addEventListener?.('change',play);document.addEventListener('visibilitychange',play);
 stop=()=>{active=false;io.disconnect();ro.disconnect();reduce.removeEventListener?.('change',play);document.removeEventListener('visibilitychange',play);img.onload=null;layer.remove();style.remove()};
 fit();
}
window.GidVmsHoliday={get NEW_YEAR_ENABLED(){return enabled},set NEW_YEAR_ENABLED(value){set(value)}};
set(NEW_YEAR_ENABLED);
})();
