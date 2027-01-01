"""Seasonal update for a verified gidvms.ru homepage installation.
check, on, off, tiles-off, tiles-on, banner-off, banner-on, before.
"""
from pathlib import Path
import hashlib, json, os, re, sys, time, subprocess as sp
from concurrent.futures import ThreadPoolExecutor
os.umask(0o077)
work=Path(__file__).resolve().parent
if hashlib.sha256((work/'season31.py').read_bytes()).hexdigest()!='23401254a982a7ebeaf63d565e7090cd775dc0a2da9b3965d0bbbb6c6502826c':
    raise RuntimeError('Different version installed')
import season31 as prev
from season31 import need,sha,site,style,chunks
tag=b'<script id="gid-winter-2027">(()=>{"use strict";const NEW_YEAR_ENABLED = true;if(!window.ResizeObserver||!window.IntersectionObserver||window.GidVmsHoliday || location.pathname!=="/" || /(?:^|[?&])(?:gc|gs|gp|cart|q)=/.test(location.search))return;const urls=[["/gid-chpu-18/ny27-d1-c24dc648c95d.webp", "/gid-chpu-18/ny27-d2-d88bfaf4fe71.webp", "/gid-chpu-18/ny27-d3-885d754cf584.webp", "/gid-chpu-18/ny27-d4-c381ab68983d.webp"], ["/gid-chpu-18/ny27-m1-5fb84a2d53ed.webp", "/gid-chpu-18/ny27-m2-9446c8f5b8f7.webp", "/gid-chpu-18/ny27-m3-3d6d1df32564.webp", "/gid-chpu-18/ny27-m4-7a350207ed6d.webp"]];const css=`#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3]{--gvs-hero-still412:none!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box,#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide{background:#071115!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>img.gvs-hero-panorama{object-fit:cover!important;object-position:67% 55%!important}@media(min-width:1101px) and (max-width:1439px),(min-width:1101px) and (max-height:679px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>img.gvs-hero-panorama{object-fit:contain!important;object-position:64% center!important;mask-image:linear-gradient(to right,transparent 11%,black 25%)}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>.gvs-hero-copy{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:stretch!important;width:58%!important;gap:9px!important;padding:12px 0 12px 21px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-hero-benefits{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px 4px!important;font-size:11px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-intro-trust{align-self:stretch!important;font-size:11px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-actions{max-width:365px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-actions>.gvs-btn{font-size:12px!important;height:38px!important}}@media(max-width:640px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide{--size:77%;--edge:28%}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide:nth-child(3){--size:76%;--edge:24%}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide:nth-child(4){--size:69%;--edge:31%}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide>img.gvs-h30-photo{width:min(var(--size),305px)!important;height:auto!important;inset:auto 0 0 auto!important;aspect-ratio:1.5!important;object-fit:contain!important;mask-image:linear-gradient(to bottom,transparent,#000 13%),linear-gradient(to right,transparent,black 10%);mask-composite:intersect}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide::after{background:linear-gradient(to right,#071115 23%,#071115db var(--edge),transparent calc(var(--edge) + 10%))!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy{inset:13px auto auto 0!important;transform:none!important;padding:0 12px!important;width:100%!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy h2{font-size:clamp(15px,4.2vw,18px)!important;margin:0 0 13px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy p{width:35%!important;max-width:150px!important;line-height:1.35!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy .gvs-btn{padding:8px 9px!important;margin-top:12px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-controls{justify-content:flex-start!important;left:14px!important}}@media(max-width:365px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy{padding:0 10px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy p{width:56%!important;max-width:162px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy .gvs-btn{font-size:11px!important;padding:6px 6px!important}}@media(min-width:450px) and (max-width:640px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-slide>img.gvs-h30-photo{width:min(68%,360px)!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-copy p{width:31%!important}}@media(min-width:641px) and (max-width:1100px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36].gvs-hero[data-ny-v3]{display:block!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box{height:clamp(236px,26vw,278px)!important;min-height:0!important;grid-template-columns:35% 33% 32%!important;grid-template-rows:minmax(0,1fr)!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-image.gvs-product-shelf{grid-area:1/3!important;padding:6px 8px 6px 0!important;min-height:0}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>.gvs-hero-copy{display:flex!important;flex-direction:column;justify-content:center;gap:8px;min-height:0;padding:14px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy h2{font-size:clamp(17px,2.1vw,22px)!important;line-height:1.15!important;margin:0!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy p{font-size:12px!important;line-height:1.25!important;margin:0!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-actions{margin:0!important;width:100%!important;grid-template-columns:1fr 1fr!important;gap:6px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-btn{min-width:0!important;min-height:35px!important;height:35px!important;font-size:11px!important;line-height:1.1!important;padding:0 3px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-hero-benefits{display:grid!important;grid-template-columns:1fr 1fr!important;font-size:10px!important;gap:4px!important;padding-top:6px!important;margin:0!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-hero-benefits li{font-size:10px!important;line-height:1.2!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-intro-trust{margin:0!important;gap:8px!important;font-size:10px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-shelf-heading h2{font-size:13px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-h30-desktop-controls{display:flex!important;justify-content:center;}}@media(min-width:641px) and (max-width:1100px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>img.gvs-hero-panorama{object-fit:contain!important;object-position:50% 50%!important;mask-image:linear-gradient(to bottom,transparent 0%,black 13%,black 87%,transparent)}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-actions>.gvs-btn{white-space:normal!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy .gvs-hero-benefits{line-height:1.15!important}}@media(min-width:641px) and (max-width:1100px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>img.gvs-hero-panorama{--safe:max(0px,calc(50% - 12.40234vw + 5px));mask-image:linear-gradient(to bottom,transparent var(--safe),black calc(var(--safe) + 10px),black calc(100% - var(--safe) - 10px),transparent calc(100% - var(--safe)))}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-copy{background:linear-gradient(to right,#061012dd,#06101288 72%,transparent)!important}}@media(min-width:641px) and (max-width:760px){#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box{height:268px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box>.gvs-hero-copy{gap:6px!important;padding:10px 6px 10px 10px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box .gvs-hero-copy h2{font-size:16px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box .gvs-hero-copy p{font-size:11.5px!important}#gvs-shop#gvs-shop#gvs-shop [data-static-hero36][data-ny-v3] .gvs-hero-box .gvs-hero-copy .gvs-intro-trust{gap:4px!important}}.gid-winter,.gid-winter *{pointer-events:none!important;user-select:none!important;box-sizing:border-box}.gid-winter{position:absolute!important;inset:0;overflow:hidden;border-radius:inherit;z-index:4;contain:strict;isolation:isolate;--ny-run:paused}.gid-winter[data-live]{--ny-run:running}.gid-winter .ny-air,.gid-winter .ny-lane{display:block;position:absolute;top:0;left:0;height:100%;width:100%;overflow:hidden}.gid-winter .ny-lane{width:var(--ny-r);animation:ny-drift27 var(--ny-d) linear infinite;animation-delay:var(--ny-offset);animation-play-state:var(--ny-run);overflow:visible}.gid-winter .ny-lane::before{content:"";display:block;width:100%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 3px #d9f3ffb0}.gid-winter .ny-soft::before{filter:blur(.9px)}.gid-winter .ny-air{z-index:2;pointer-events:none}@keyframes ny-drift27{0%{transform:translate3d(0,-4%,0);opacity:0}9%,91%{opacity:var(--ny-alpha)}25%{transform:translate3d(var(--ny-a),22%,0)}50%{transform:translate3d(0,48%,0)}75%{transform:translate3d(calc(-1 * var(--ny-a)),74%,0)}100%{transform:translate3d(0,100%,0);opacity:0}}@media(prefers-reduced-motion:reduce){.gid-winter .ny-air{display:none!important}.gid-winter .ny-lane{animation:none!important}}`;const choose=()=>innerWidth<=640?urls[1]:urls[0];function preload(){const art=choose();const hero=new Image;hero.fetchPriority="high";if(art)hero.src=art[0];window.GVSHomeCover627=hero;return true;}let enabled=false,stop;function set(value){const on=value===true;if(on===enabled)return;enabled=on;if(!on){stop?.();stop=null;return}let observer;function disconnect(){observer?.disconnect();document.removeEventListener("DOMContentLoaded",finish)}function finish(){disconnect();if(enabled)tryMount()}function tryMount(){const hero=document.querySelector("#gvs-shop main>[data-static-hero36]");const desk=hero?.querySelector(".gvs-hero-box"),phone=hero?.querySelector(".gvs-mobile-slider.gvs-hero30");if(!desk||!phone||hero.querySelector(".gid-winter"))return false;disconnect();mount(desk,phone);return true;}if(!tryMount()&&document.readyState==="loading"){observer=new MutationObserver(tryMount);observer.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",finish,{once:true});stop=disconnect;}}function mount(desk,phone){const slides=Array.from(phone.querySelectorAll(".gvs-h30-slide"));const photos=slides.map(s=>s.querySelector(".gvs-h30-photo"));const pan=desk.querySelector(".gvs-hero-panorama");if(photos.length!==4||!pan||photos.some(p=>!p))return;const hero=desk.closest("[data-static-hero36]");const baseSet=choose()||urls[0];hero.setAttribute("data-ny-v3","");const saved=[...photos,pan].map(el=>[el,el.dataset.src,el.getAttribute("src")]);photos.forEach((p,i)=>{p.dataset.src=baseSet[i]});pan.dataset.src=baseSet[0];pan.removeAttribute("src");photos[0].removeAttribute("src");let prev=null;const index=()=>Math.max(0,slides.findIndex(s=>!s.hidden));function sync(){if(!prev)return;const i=index(),el=prev===urls[0]?pan:photos[i];const target=prev[i];if(el.getAttribute("src")!==target)el.src=target;}const watch=new MutationObserver(sync);for(const el of [pan,...photos])watch.observe(el,{attributes:true,attributeFilter:["src"]});for(const s of slides)watch.observe(s,{attributes:true,attributeFilter:["hidden"]});function layout(mobile){const set=urls[mobile?1:0];if(set===prev)return;prev=set;sync();}const cleanup=()=>{watch.disconnect();hero.removeAttribute("data-ny-v3");for(const [el,data,src] of saved){el.dataset.src=data;if(src)el.src=src;else el.removeAttribute("src")}};const add=(parent,cls,tag="span")=>{let e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e};const style=document.createElement("style");style.textContent=css;style.id="gid-winter-style";document.head.appendChild(style);const layer=document.createElement("div");layer.className="gid-winter";layer.setAttribute("aria-hidden","true");layer.inert=true;const air=add(layer,"ny-air");const reduce=matchMedia("(prefers-reduced-motion: reduce)");let current=null,size="",inside=false,active=true;function snow(phoneMode,tablet){const lanes=phoneMode?[2.5,9,16,24,33,42,49,56,66,74,86,96]:tablet?[2,8,13,19,25,32,39,47,51,58,65,71,77,85,91,97]:[1.4,6,9,14,17,21,26,30,34,41,43,48,52,55,59,62,66,71,76,80,83,87,91,95,98];air.replaceChildren();lanes.forEach((x,i)=>{const e=add(air,"ny-lane"+(i%5===3?" ny-soft":""));const dur=(phoneMode?12:11)+((i*37)%(phoneMode?76:89))/10;const start=(i*.382+.103)%1;const alpha=(x<34||x>68 ? .45 : .60)+((i*3)%8)*.04;e.style.cssText="left:"+x+"%;--ny-alpha:"+alpha+";--ny-r:"+(2+((i*13)%7)*(phoneMode ? .31 : .46))+"px;--ny-d:"+dur+"s;--ny-offset:"+(-start*dur)+"s;--ny-a:"+(phoneMode?3+i%3:6+i%6)+"px";});}function play(){const show=active&&inside&&!!current&&!document.hidden;layer.toggleAttribute("data-live",show&&!reduce.matches);}const io=new IntersectionObserver(es=>{for(const e of es)if(e.target===current){inside=e.isIntersecting&&e.intersectionRatio>0;play()}});function fit(){if(!active)return;const mobile=phone.clientWidth>0&&phone.clientHeight>0;const node=mobile?phone:desk.clientWidth>0&&desk.clientHeight>0?desk:null;if(node!==current){io.disconnect();inside=false;current=node;layer.remove();if(node){node.appendChild(layer);io.observe(node)}}if(!node){play();return}layout(mobile);const w=node.clientWidth,h=node.clientHeight,tab=!mobile&&innerWidth<=1100;const kind=mobile?"m":tab?"t":"d";if(kind!==size){snow(mobile,tab);size=kind}play();}const ro=new ResizeObserver(fit);ro.observe(desk);ro.observe(phone);reduce.addEventListener?.("change",play);document.addEventListener("visibilitychange",play);stop=()=>{active=false;io.disconnect();ro.disconnect();reduce.removeEventListener?.("change",play);document.removeEventListener("visibilitychange",play);cleanup();layer.remove();style.remove()};fit();}window.GidVmsHoliday={preload,get NEW_YEAR_ENABLED(){return enabled},set NEW_YEAR_ENABLED(value){set(value)}};set(NEW_YEAR_ENABLED);})();</script>'
fileset={"desktop/1.webp": ["/gid-chpu-18/ny27-d1-c24dc648c95d.webp", "c24dc648c95d41f623ced2760ee5610be148d8dfd39ee8a896b47fa28782ac7f"], "desktop/2.webp": ["/gid-chpu-18/ny27-d2-d88bfaf4fe71.webp", "d88bfaf4fe71b34f376656614aa23195ae9ce75db0a0d4b580ec1aa39cbc9961"], "desktop/3.webp": ["/gid-chpu-18/ny27-d3-885d754cf584.webp", "885d754cf584ee3e853fc791075a21799ecf6424a5df52b09729142e8d709337"], "desktop/4.webp": ["/gid-chpu-18/ny27-d4-c381ab68983d.webp", "c381ab68983d9edcd7f0599aa443cd19862772b4ba7654e7b6610078a0da6c74"], "mobile/1.webp": ["/gid-chpu-18/ny27-m1-5fb84a2d53ed.webp", "5fb84a2d53edff67484347651794e39af6ecf9015aaf291abfad7c6012e901e6"], "mobile/2.webp": ["/gid-chpu-18/ny27-m2-9446c8f5b8f7.webp", "9446c8f5b8f701e4c937691cb1086c0c12990aede3409dd415bf9d3ae59f48dd"], "mobile/3.webp": ["/gid-chpu-18/ny27-m3-3d6d1df32564.webp", "3d6d1df325648c3bc7bd8d7f96a7f79f85c2386aa6ab48e369116b27f4463935"], "mobile/4.webp": ["/gid-chpu-18/ny27-m4-7a350207ed6d.webp", "7a350207ed6da209da1f5b4d7f31b18b54e8b1e231da2964533f5a38113ecfcc"]}
originals=b'https://static.tildacdn.pub/tild3634-3632-4730-b931-353563643238/--.webp\nhttps://static.tildacdn.com/tild6233-3861-4261-a338-383739313237/01-banner-zerkala-16.webp\nhttps://static.tildacdn.com/tild3139-3634-4232-b931-353135623665/02-banner-dushevaya-.webp\nhttps://static.tildacdn.com/tild3933-6539-4264-b737-626266366365/03-banner-installyat.webp\n'
source='https://raw.githubusercontent.com/Santehsalon-coder/gidvms-tilda-photos/68fcd4d3927c377cad31d20d08ae87cb09650e61/new-year-2027/hero/v3/'
start=b'<script>GVSNativeBlocks.header(10,document.currentScript)</script>'
end=start.replace(b'<script>',b'<script>window.GidVmsHoliday?.preload?.()||')
addon=b"sub_filter '"+start+b"' '"+end+b"';\n"
variants={'on':tag+style,'banner':tag,'tiles':style,'before':prev.variants['on'],'off':b''}
def state(data):
    base=data
    mode=None
    for k in ('on','banner'):
        values,ref=chunks(variants[k])
        prefix=values+addon
        if prefix in data:
            need(data.count(prefix)==1 and data.count(ref)==1,'Unknown insertion')
            base=data.replace(prefix,b'').replace(ref,b'')
            mode=k
            break
    need(start not in base and end not in base,'Other preload substitution')
    old,prior=prev.state(base)
    if mode:
        need(old=='off','Unexpected other release')
    else:
        mode={'on':'before','tiles':'tiles','off':'off'}[old]
    states={'before':prior['on'],'tiles':prior['tiles'],'off':prior['off']}
    oldV,oldRef=chunks(prev.variants['on'])
    for k in ('on','banner'):
        vals,ref=chunks(variants[k])
        states[k]=prior['on'].replace(oldV,vals+addon).replace(oldRef,ref)
    need(states[mode]==data,'Unexpected placement')
    return mode,states
def html_ok(page,mode):
    wanted=variants[mode]
    for key in (b'gid-winter-2027',b'gid-ny27-tiles'):
        need(page.count(key)==int(key in wanted),'Unknown live release')
    need(not wanted or page.count(wanted)==1,'Different live version')
    active=mode in ('on','banner')
    need(page.count(end)==int(active) and page.count(start)==int(not active),'Unexpected preload')
    return site.normal(page.replace(end,start),wanted)
def stage(base,write):
    def get(item):
        key,(name,digest)=item
        p=base / Path(name).name
        need(not p.is_symlink(),'Unexpected static path')
        if p.is_file():
            data=p.read_bytes()
        else:
            need(write,'Missing asset')
            data=sp.check_output(['curl','-fsSL','--proto','=https','--max-time','25','--retry','2',source+key])
        need(sha(data)==digest and data[8:12]==b'WEBP','Wrong asset '+key)
        return name,data
    with ThreadPoolExecutor(4) as pool:
        files=dict(pool.map(get,fileset.items()))
    need(len(files)==8,'Missing asset')
    site.validate_assets(base,files,stage=write)
def check_live(mode,norm):
    for i in range(8):
        time.sleep(0.55)
        try:
            page=site.local('/')
            if html_ok(page,mode)==norm:
                print('HTML verified:',mode,len(page),sha(page),flush=True)
                return
        except (RuntimeError,sp.CalledProcessError):
            continue
    raise RuntimeError('Homepage verification failed')

def choice(mode,current):
    if mode=='before':
        return 'before'
    need(mode!='previous','Unexpected mode')
    return prev.choice(mode,current)
def main():
    mode=sys.argv[1]
    conf,base=map(Path,json.loads((work/'paths.json').read_text()))
    need(conf.is_absolute() and conf.name=='locations.inc' and conf.is_file() and not conf.is_symlink() and base.name=='gid-chpu-18','Unknown site')
    original=conf.read_bytes()
    current,states=state(original)
    selected=choice(mode,current)
    target=states[selected]
    need(state(target)==(selected,states),'Rollback check failed')
    before=site.local('/')
    norm=html_ok(before,current)
    print('Live:',current,'HTML',len(before),'normalized',sha(norm),'config',sha(original),flush=True)
    print('Catalog:',[x.decode() for x in sorted(set(re.findall(rb'/fast18/([0-9]+)/',before)))][:4],flush=True)
    if selected in ('on','banner') and current!=selected:
        need(sha(norm)=='b84e3b97dd785ebe15424c6035ee7ff94ec6add3673c17002ee83ddd0945773b','Review changed homepage first')
    if selected in ('on','banner') and site.shutil.which('node'):
        sp.run(['node','--check'],input=tag.split(b'>',1)[1][:-9],check=True)
    sp.run(['nginx','-t','-q'],check=True)
    if target==original:
        if selected in ('on','banner'):
            stage(base,False)
        print('No changes. OK')
        return
    name='before-hero3-'+str(time.time_ns())
    backup=work/(name+'.inc')
    backup.write_bytes(original)
    (work/(name+'.html')).write_bytes(before)
    need(backup.read_bytes()==original and (work/(name+'.html')).read_bytes()==before,'Backup mismatch')
    print('Backup',backup.name,flush=True)
    (work/(name+'-originals.txt')).write_bytes(originals)
    if selected in ('on','banner'):
        stage(base,True)
    need(html_ok(site.local('/'),current)==norm,'Homepage changed')
    site.replace(conf,original,target)
    try:
        site.reload()
        check_live(selected,norm)
    except BaseException:
        site.replace(conf,target,original)
        site.reload()
        print('Rolled back.',flush=True)
        check_live(current,norm)
        raise
    print('Done',selected,sha(target),flush=True)
if __name__=='__main__':
    main()
