"""Install the reviewed homepage decoration, or remove only its script tag.
Run from a private work directory with a verified locations.before backup.
Pass prepare <config> <static_dir> once. Then use on, off, or check.
The local files are served by the shop. No remote JS is executed.
"""
from pathlib import Path
import hashlib, json, os, re, shutil, subprocess as sp, sys, tempfile, time
from urllib.request import urlopen

work = Path(__file__).resolve().parent
release = '568e7ad405cba070ad23eaccce111c07a55c1289'
source = 'https://raw.githubusercontent.com/Santehsalon-coder/gidvms-tilda-photos/'
files = {'winter.js':'9db53e9a2947fd6e12c7c4cb80d87aed1ca2b574aa7e0a02d5a4c7a3bdd0db64',
         'gidvms-tree.webp':'305d2aa3b08c4e0c3d855ed67f5dec3f175435251b4fd48e76cb5f03e458c6db'}
def need(ok, msg):
    if not ok:
        raise RuntimeError(msg)
def sha(x):
    return hashlib.sha256(x).hexdigest()
def get_asset(name):
    dst = work / name
    if dst.exists():
        data = dst.read_bytes()
    else:
        for folder in (release+'/new-year-2027-review/', 'new-year-2027-preview-20261228/new-year-2027-review/'):
            try:
                with urlopen(source+folder+name, timeout=14) as r:
                    data = r.read(140000)
                break
            except OSError:
                if folder.startswith('new-year-2027-'):
                    raise
        need(sha(data)==files[name], 'Wrong source '+name)
        with dst.open('xb') as f:
            f.write(data)
    need(sha(data)==files[name], 'Wrong local '+name)
    return data

def local(path):
    return sp.check_output(['curl','-fsS','--noproxy','*','--max-time','12',
        '--resolve','gidvms.ru:443:127.0.0.1','https://gidvms.ru'+path])
def assets(base):
    need(re.fullmatch(r'[a-z0-9-]+',base.name), 'Unexpected asset directory')
    prefix='/'+base.name+'/'
    img=get_asset('gidvms-tree.webp')
    imgpath=prefix+'gidvms-tree-'+sha(img)[:12]+'.webp'
    org=get_asset('winter.js')
    old=(source+'holiday-assets-2027/new-year-2027/gidvms-tree.webp').encode()
    need(org.count(old)==1, 'Image link changed')
    js=org.replace(old,imgpath.encode())
    if shutil.which('node'):
        sp.run(['node','--check'],input=js,check=True)
    jspart=prefix+'winter-'+sha(js)[:12]+'.js'
    return {imgpath:img, jspart:js}, ('<script defer fetchpriority="low" id="gid-winter-2027" src="'+jspart+'"></script>').encode()
def model(original, tag, enabled):
    need(original.count(tag)<=1,'Duplicate tag')
    clean=original.replace(tag,b'')
    need(b'gid-winter-2027' not in clean, 'Other release found')
    start=list(re.finditer(rb'(?m)^[ \t]*location\s+=\s+/\s*\{',clean))
    need(len(start)==1,'Expected one homepage rule')
    a=start[0].end()
    stop=re.search(rb'(?m)^\s*location\s',clean[a:])
    area=clean[a:a+stop.start()] if stop else clean[a:]
    sub=rb"""(?m)^[ \t]*sub_filter\s+'<meta charset="utf-8" />'\s+'\$\{[a-zA-Z0-9_]+\}(?=';)"""
    found=list(re.finditer(sub,area))
    need(len(found)==1, 'Expected one existing homepage head insertion')
    at=a+found[0].end()
    new=clean[:at]+tag+clean[at:]
    need(original==clean or original==new,'Location changed')
    return new if enabled else clean
def normal(html,tag):
    need(b'rec3443452601' in html and b'gid-pre21' in html and b'gid-anchor54' in html, 'Unexpected home')
    return re.sub(rb'/fast18/[0-9]+/',b'/fast18/_/',html.replace(tag,b''))
def validate_assets(base,fileset,stage=False):
    for rel,data in fileset.items():
        p=base / Path(rel).name
        if stage and not p.exists():
            with p.open('xb') as f:
                f.write(data)
        need(not p.is_symlink() and p.read_bytes()==data, 'Existing asset differs')
        if stage:
            # Only these two verified public assets, never private backups.
            need(p.is_file() and p.stat().st_nlink==1, 'Expected one regular asset')
            p.chmod(0o644)
        need(local(rel)==data,'Served asset differs: '+rel)
        print('Asset OK',rel,len(data),flush=True)
def replace(conf,old,new):
    fd,tmp=tempfile.mkstemp(dir=conf.parent,prefix='.winter-')
    try:
        with os.fdopen(fd,'wb') as f:
            f.write(new)
            f.flush()
            os.fsync(f.fileno())
        shutil.copystat(conf,tmp)
        st=conf.stat()
        os.chown(tmp,st.st_uid,st.st_gid)
        os.utime(tmp,None)
        need(conf.read_bytes()==old,'Concurrent change, stop')
        os.replace(tmp,conf)
    finally:
        if os.path.exists(tmp):
            os.unlink(tmp)
def reload():
    sp.run(['nginx','-t','-q'],check=True)
    sp.run(['systemctl','reload','nginx'],check=True)
def verify(before,tag,on):
    for _ in range(6):
        time.sleep(0.65)
        try:
            page=local('/')
            if page.count(tag)==int(on) and normal(page,tag)==normal(before,tag):
                print('Home verified. Enabled:',on,'bytes:',len(page),flush=True)
                return
        except (RuntimeError,sp.CalledProcessError):
            pass
    raise RuntimeError('Homepage check failed')
def main():
    mode=sys.argv[1]
    need(mode in ('prepare','on','off','check'),'Expected prepare/on/off/check')
    prefs=work/'paths.json'
    if mode=='prepare':
        args=sys.argv[2:]
    else:
        args=json.loads(prefs.read_text())
    conf,base=map(Path,args)
    need(conf.is_absolute() and not conf.is_symlink() and conf.is_file() and base.is_absolute() and base.is_dir(),'Paths invalid')
    original=conf.read_bytes()
    if mode=='prepare':
        need(original==(work/'locations.before').read_bytes(),'Refresh backup first')
    fileset,tag=assets(base)
    on=mode in ('prepare','on')
    if mode=='check':
        on=tag in original
    new=model(original,tag,on)
    before=local('/')
    normal(before,tag)
    need(before.count(tag)==original.count(tag),'Different live version')
    sp.run(['nginx','-t','-q'],check=True)
    if mode!='off':
        validate_assets(base,fileset,mode=='prepare')
    if mode=='prepare':
        (work/'home.before').write_bytes(before)
        prefs.write_text(json.dumps(args))
        print('Ready. Changed bytes:',len(new)-len(original),'Config unchanged.',flush=True)
        return
    if new==original:
        verify(before,tag,on)
        return
    key=work/('before-'+str(time.time_ns())+'.inc')
    shutil.copy2(conf,key)
    need(key.read_bytes()==original,'Backup mismatch')
    print('Backup',key.name,'SHA256',sha(original),flush=True)
    replace(conf,original,new)
    try:
        reload()
        verify(before,tag,on)
    except BaseException:
        replace(conf,new,original)
        reload()
        print('Rolled back.',flush=True)
        verify(before,tag,tag in original)
        raise
    print('Done',sha(new),flush=True)
if __name__=='__main__':
    main()
