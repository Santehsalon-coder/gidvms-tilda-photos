"""Upgrade an existing verified homepage-only winter installation.
Commands: check, on, off, previous. No changes to other pages or files.
Keep next to the original switch.py and its paths.json.
"""
from pathlib import Path
import hashlib, json, os, re, sys, time, subprocess as sp
work=Path(__file__).resolve().parent
def sha(data):
    return hashlib.sha256(data).hexdigest()
def need(x,message):
    if not x:
        raise RuntimeError(message)
need(sha((work/'switch.py').read_bytes())=='0124d73d697fe556733ae6fa3a366ae3786ccf1baa8bf07b90635d8273255250','Unrecognized deployment library')
import switch as site
old=b'<script defer fetchpriority="low" id="gid-winter-2027" src="/gid-chpu-18/winter-efa06e61b698.js"></script>'
source=r"""(()=>{
"use strict";
const NEW_YEAR_ENABLED = true;
const TREE="/gid-chpu-18/gidvms-tree-305d2aa3b08c.webp";
if(!window.ResizeObserver||!window.IntersectionObserver||window.GidVmsHoliday || location.pathname!=="/" || /(?:^|[?&])(?:gc|gs|gp|cart|q)=/.test(location.search))return;
const css=`
.gid-winter,.gid-winter *{pointer-events:none!important;user-select:none!important;box-sizing:border-box}
.gid-winter{position:absolute!important;inset:0;overflow:hidden;border-radius:inherit;z-index:4;contain:strict;isolation:isolate;--ny-run:paused}
.gid-winter[data-live]{--ny-run:running}
.gid-winter .ny-pine{position:absolute;bottom:var(--ny-base);left:var(--ny-mid);width:calc(var(--ny-h) / 2);height:var(--ny-h);transform:translateX(-50%)}
.gid-winter:not([data-loaded]) .ny-pine{background:center/contain no-repeat url(data:image/webp;base64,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)}
.gid-winter:not([data-loaded]) .ny-pine>img{visibility:hidden!important}
.gid-winter .ny-pine>img{display:block!important;position:relative!important;inset:auto!important;margin:0!important;padding:0!important;border:0!important;max-width:none!important;width:100%!important;height:100%!important;object-fit:contain!important}
.gid-winter .ny-pine::before,.gid-winter .ny-pine::after{content:"";position:absolute}
.gid-winter .ny-pine::before{inset:-1% -6% -3%;background:radial-gradient(ellipse at 50% 77%,#ffb73a2e,transparent 65%)}
.gid-winter .ny-pine::after{top:94%;left:-10%;width:120%;height:17%;z-index:-1;background:radial-gradient(ellipse 52% 18% at 50% 29%,#100c05e6,transparent),radial-gradient(ellipse 6% 55% at 44% 34%,#ffcc7aa6,transparent),radial-gradient(ellipse 4% 48% at 60% 35%,#ffd18780,transparent),radial-gradient(ellipse 4% 47% at 24% 31%,#f7b34778,transparent),radial-gradient(ellipse at 49% 35%,#ffad306e,transparent 70%);filter:blur(1.3px)}
.gid-winter .ny-lamp{position:absolute;width:9%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(#fffde2 2%,#ffe39fce 13%,#ffc25959 37%,transparent 73%);animation:ny-glow27 4.9s ease-in-out infinite alternate;animation-play-state:var(--ny-run)}
@keyframes ny-glow27{0%,30%{opacity:.04}75%{opacity:.8}100%{opacity:.26}}
.gid-winter .ny-air,.gid-winter .ny-lane{display:block;position:absolute;top:0;left:0;height:100%;width:100%;overflow:hidden}
.gid-winter .ny-lane{width:var(--ny-r);animation:ny-drift27 var(--ny-d) linear infinite;animation-delay:var(--ny-offset);animation-play-state:var(--ny-run);overflow:visible}
.gid-winter .ny-lane::before{content:"";display:block;width:100%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 3px #d9f3ffb0}
.gid-winter .ny-soft::before{filter:blur(.9px)}
.gid-winter .ny-air{z-index:2;pointer-events:none}
@media(max-width:640px){.gid-winter .ny-pine::after{filter:blur(.65px)}}
@keyframes ny-drift27{0%{transform:translate3d(0,-4%,0);opacity:0}9%,91%{opacity:var(--ny-alpha)}25%{transform:translate3d(var(--ny-a),22%,0)}50%{transform:translate3d(0,48%,0)}75%{transform:translate3d(calc(-1 * var(--ny-a)),74%,0)}100%{transform:translate3d(0,100%,0);opacity:0}}
@media(prefers-reduced-motion:reduce){.gid-winter .ny-lamp,.gid-winter .ny-air{display:none!important}.gid-winter .ny-lamp,.gid-winter .ny-lane{animation:none!important}}
`;
let enabled=false,stop;
function set(value){
 const on=value===true;
 if(on===enabled)return;
 enabled=on;
 if(!on){stop?.();stop=null;return}
 const img=new Image(360,720);
 img.alt="";img.draggable=false;img.decoding="sync";img.loading="eager";img.fetchPriority="high";
 const requestTree=()=>{if(!img.hasAttribute("src"))img.src=TREE};
 if(matchMedia("(max-width:640px),(min-width:1101px)").matches)requestTree();
 let observer;
 function disconnect(){observer?.disconnect();document.removeEventListener("DOMContentLoaded",finish)}
 function finish(){disconnect();if(enabled)tryMount()}
 function tryMount(){
  const hero=document.querySelector("#gvs-shop main>[data-static-hero36]");
  const desk=hero?.querySelector(".gvs-hero-box"),phone=hero?.querySelector(".gvs-mobile-slider.gvs-hero30");
  if(!desk||!phone||hero.querySelector(".gid-winter"))return false;
  disconnect();mount(desk,phone,img,requestTree);return true;
 }
 if(!tryMount()&&document.readyState==="loading"){
  observer=new MutationObserver(tryMount);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener("DOMContentLoaded",finish,{once:true});stop=disconnect;
 }
}
function mount(desk,phone,img,requestTree){
 const add=(parent,cls,tag="span")=>{let e=document.createElement(tag);e.className=cls;parent.appendChild(e);return e};
 const style=document.createElement("style");style.textContent=css;style.id="gid-winter-style";document.head.appendChild(style);
 const layer=document.createElement("div");layer.className="gid-winter";layer.setAttribute("aria-hidden","true");layer.inert=true;
 const pine=add(layer,"ny-pine"),air=add(layer,"ny-air");
 pine.appendChild(img);
 const loaded=()=>{if(img.naturalWidth===360)layer.setAttribute("data-loaded","")};
 img.onload=loaded;
 if(img.complete)loaded();
 [[45,19],[58,30],[38,41],[46,49],[70,53],[34,65],[52,76],[74,87],[24,93]].forEach(([x,y],i)=>{
  let e=add(pine,"ny-lamp");e.style.left=x+"%";e.style.top=y+"%";e.style.animationDelay=(-i*1.72)+"s";e.style.animationDuration=(3.6+(i%5)*.51)+"s";
 });
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 let current=null,size="",inside=false,active=true;
 function snow(phoneMode,tablet){
  const lanes=phoneMode?[2.5,9,16,24,33,42,49,56,66,74,86,96]:tablet?[2,8,13,19,25,32,39,47,51,58,65,71,77,85,91,97]:[1.4,6,9,14,17,21,26,30,34,41,43,48,52,55,59,62,66,71,76,80,83,87,91,95,98];
  air.replaceChildren();
  lanes.forEach((x,i)=>{
   const e=add(air,"ny-lane"+(i%5===3?" ny-soft":""));
   const dur=(phoneMode?12:11)+((i*37)%(phoneMode?76:89))/10;
   const start=(i*.382+.103)%1;
   const alpha=(x<34||x>68 ? .45 : .60)+((i*3)%8)*.04;
   e.style.cssText="left:"+x+"%;--ny-alpha:"+alpha+";--ny-r:"+(2+((i*13)%7)*(phoneMode ? .31 : .46))+"px;--ny-d:"+dur+"s;--ny-offset:"+(-start*dur)+"s;--ny-a:"+(phoneMode?3+i%3:6+i%6)+"px";
  });
 }
 function play(){
  const show=active&&inside&&!!current&&!document.hidden;
  if(current)requestTree();
  layer.toggleAttribute("data-live",show&&!reduce.matches);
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
  const kind=mobile?"m":tab?"t":"d";
  if(kind!==size){snow(mobile,tab);size=kind}
  let height=Math.min(h*.843,w*.213),mid=.676*w-height*.25,base=h*.092;
  if(!mobile&&!tab&&w<1250){
   const left=node.getBoundingClientRect().left;
   const safeRight=.676*w;
   for(const label of node.querySelectorAll(".gvs-intro-trust a,.gvs-intro-trust span")){
    const range=document.createRange();range.selectNodeContents(label);
    for(const box of range.getClientRects())if(box.width)height=Math.min(height,2*Math.max(0,safeRight-(box.right-left)-6));
   }
   mid=safeRight-height*.25;
  }
  if(mobile){
   if(w<345){height=38;mid=76;base=6}
   else{height=Math.min(.56*h,82,Math.max(62,.44*w-86))-4;mid=Math.max(160,.429*w);base=35}
  }
  layer.style.setProperty("--ny-mid",mid+"px");
  layer.style.setProperty("--ny-base",base+"px");
  layer.style.setProperty("--ny-h",height+"px");
  play();
 }
 const ro=new ResizeObserver(fit);ro.observe(desk);ro.observe(phone);
 reduce.addEventListener?.("change",play);document.addEventListener("visibilitychange",play);
 stop=()=>{active=false;io.disconnect();ro.disconnect();reduce.removeEventListener?.("change",play);document.removeEventListener("visibilitychange",play);img.onload=null;layer.remove();style.remove()};
 fit();
}
window.GidVmsHoliday={get NEW_YEAR_ENABLED(){return enabled},set NEW_YEAR_ENABLED(value){set(value)}};
set(NEW_YEAR_ENABLED);
})();
"""
body=''.join(line.strip() for line in source.splitlines()).encode()
tag=b'<script id="gid-winter-2027">'+body+b'</script>'
need(sha(tag)=='cc20b8bdb778e32e3c8d7e90fd1078d9315d56e899392d32fb96e42f4812d179' and not set(tag).intersection(b"'$\\\n\r"),'Invalid script')
# Keep every quoted Nginx parameter under the parser limit.
chunks=[tag[i:i+3200] for i in range(0,len(tag),3200)]
names=[b'gidpine31v'+str(i).encode() for i in range(len(chunks))]
values=b''.join(b"set $"+n+b" '"+s+b"';\n" for n,s in zip(names,chunks))
ref=b''.join(b'${'+n+b'}' for n in names)
variants={'on':tag,'previous':old,'off':b''}
def state(data):
    need(data.count(ref)<=1 and data.count(old)<=1,'Duplicate module')
    if ref in data:
        need(data.count(values)==1 and old not in data,'Invalid module')
        base=data.replace(values,b'').replace(ref,b'')
        mode='on'
    elif old in data:
        base=data.replace(old,b'')
        mode='previous'
    else:
        base=data
        mode='off'
    need(b'gidpine31v' not in base and b'gid-winter-2027' not in base,'Other release detected')
    legacy=site.model(base,old,True)
    p=legacy.index(old)
    line=legacy.rfind(b'\n',0,p)+1
    need(legacy[line:p].lstrip().startswith(b'sub_filter '),'Unexpected insertion rule')
    target=legacy[:line]+values+legacy[line:p]+ref+legacy[p+len(old):]
    states={'previous':legacy,'off':base,'on':target}
    need(states[mode]==data,'Unexpected placement')
    return mode,states
def html_ok(page,mode):
    wanted=variants[mode]
    need(page.count(b'gid-winter-2027')==int(bool(wanted)) and (not wanted or page.count(wanted)==1),'Unknown live release')
    return site.normal(page,wanted)
def check_live(mode,norm):
    for i in range(7):
        time.sleep(0.55)
        try:
            page=site.local('/')
            if html_ok(page,mode)==norm:
                print('HTML verified:',mode,len(page),sha(page),flush=True)
                return
        except (RuntimeError,sp.CalledProcessError):
            continue
    raise RuntimeError('Homepage verification failed')
def main():
    mode=sys.argv[1]
    need(mode in ('check','previous','off','on'),'Mode')
    conf,base=map(Path,json.loads((work/'paths.json').read_text()))
    need(conf.is_absolute() and conf.name=='locations.inc' and conf.is_file() and not conf.is_symlink() and base.name=='gid-chpu-18','Unknown site')
    original=conf.read_bytes()
    current,states=state(original)
    target=states[current if mode=='check' else mode]
    need(state(target)[1]==states,'Rollback check failed')
    before=site.local('/')
    norm=html_ok(before,current)
    print('Live:',current,'HTML',len(before),'normalized',sha(norm),'config',sha(original),flush=True)
    if mode!='off':
        files,orig_tag=site.assets(base)
        need(orig_tag==old,'Unrecognized local release')
        site.validate_assets(base,files)
        if site.shutil.which('node'):
            sp.run(['node','--check'],input=body,check=True)
    sp.run(['nginx','-t','-q'],check=True)
    if target==original:
        print('No changes. OK')
        return
    name='before-snow-'+str(time.time_ns())
    backup=work/(name+'.inc')
    backup.write_bytes(original)
    (work/(name+'.html')).write_bytes(before)
    need(backup.read_bytes()==original,'Backup mismatch')
    print('Backup',backup.name,flush=True)
    site.replace(conf,original,target)
    try:
        site.reload()
        check_live(mode,norm)
    except BaseException:
        site.replace(conf,target,original)
        site.reload()
        print('Rolled back.',flush=True)
        check_live(current,norm)
        raise
    print('Done',mode,sha(target),flush=True)
if __name__=='__main__':
    main()
