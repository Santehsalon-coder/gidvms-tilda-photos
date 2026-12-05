"""Read the capped Tilda listing in price and creation windows, checking exact native rows and order."""
import concurrent.futures,math
from collections import defaultdict
def gather_pages(read,first,part,size,check):
 total=int(first['total']);pages=[first]
 with concurrent.futures.ThreadPoolExecutor(3)as pool:pages+=list(pool.map(read,range(2,math.ceil(total/size)+1)))
 for n,p in enumerate(pages,1):check(part,p,n,total,size)
 rows=[r for p in pages for r in p['products']]
 if len({str(r['uid'])for r in rows})!=total:raise ValueError('Unstable filtered listing '+part)
 return rows
def recover_large(part,read,native_first,check,size=100):
 # A boundary can match several price ranges when a product has editions with distinct prices.
 # Use inclusive bounds, deduplicate by UID, and verify membership using both native creation orders.
 def slices(lo,hi):
  first=read(part,1,size,prices=(lo,hi));total=int(first['total'])
  if total>4600:
   pivot=(lo+hi)//2 if hi is not None and lo is not None else (max(1000,lo*2)if hi is None else hi//2)
   if (lo is not None and pivot<=lo)or(hi is not None and pivot>=hi):raise ValueError('Cannot subdivide price range '+part)
   return slices(lo,pivot)+slices(pivot,hi)
  return [gather_pages(lambda n:read(part,n,size,prices=(lo,hi)),first,part,size,check)]
 pools=[]
 for bounds in ((None,10000),(10000,30000),(30000,65000),(65000,None)):
  pools+=slices(*bounds)
 products={}
 def add(r):
  uid=str(r['uid'])
  if uid in products and any(products[uid].get(k)!=r.get(k) for k in ('uid','externalid','sku','brand','partuids','sort','price','priceold')):raise ValueError('Category membership or order changed during snapshot '+part+' '+uid)
  products[uid]=r
 for group in pools:
  for row in group:add(row)
 def window(direction):
  found=[];seen=set();start=read(part,1,size,created=direction);decl=int(start['total'])
  for offset in range(1,math.ceil(decl/size)+1,5):
   with concurrent.futures.ThreadPoolExecutor(3)as pool:batch=list(pool.map(lambda n:start if n==1 else read(part,n,size,created=direction),range(offset,min(math.ceil(decl/size)+1,offset+5))))
   for n,d in enumerate(batch,offset):
    if n>1 and int(d['slice'])==1:
     if [r['uid']for r in d['products']]!=[r['uid']for r in start['products']]:raise ValueError('Native window reset changed '+part)
     return found
    check(part,d,n,decl,size)
    for r in d['products']:
     uid=str(r['uid'])
     if uid in seen:raise ValueError('Duplicate in native window '+part)
     seen.add(uid);found.append(r)
   # Two windows covering >60% each have an overlap large enough for an independent identity check.
   if direction and len(found)>len(products)*.61:break
  return found
 directions=[window('asc'),window('desc')]
 sets=[{str(x['uid'])for x in v}for v in directions]
 if not sets[0]&sets[1] and int(native_first['total'])<10000:raise ValueError('Disjoint native creation windows '+part)
 # Also recover unpriced items if pricing filters excluded them; a nonempty priced row must agree.
 for rr in directions:
  for r in rr:
   if str(r['uid']) not in products and r.get('price') not in ('',None,'0','0.0000'):raise ValueError('Priced item missing from price partition '+part)
   add(r)
 if (sets[0]|sets[1])!=products.keys():
  # Tilda can reset both native date windows after 5,500 rows. Check every
  # priced member in an independent partition with different inclusive boundaries.
  other={}
  for bounds in ((None,16000),(16000,42000),(42000,90000),(90000,None)):
   for group in slices(*bounds):
    for row in group:other[str(row['uid'])]=row
  if set(other)!={str(r['uid'])for g in pools for r in g}:raise ValueError('Independent category partitions disagree '+part)
  for uid,row in other.items():add(row)
 declared=int(native_first['total'])
 if declared!=len(products) and not(declared==10000 and len(products)>declared):raise ValueError('Unverified category total '+part)
 prefix=window(None);ids=[str(x['uid'])for x in prefix];remaining=products.keys()-set(ids)
 if not set(ids)<=products.keys():raise ValueError('Native prefix not in partitions '+part)
 for r in prefix:add(r)
 tail=sorted((products[uid]for uid in remaining),key=lambda r:int(r['sort']))
 ranks=[int(r['sort'])for r in tail]
 if len(ranks)!=len(set(ranks)):raise ValueError('Ambiguous native display order '+part)
 result=prefix+tail;positions={str(r['uid']):i for i,r in enumerate(result)}
 for group in pools:
  # Some merchandise is manually ordered differently by Tilda depending on filters.
  # Verify the recovered tail in every independently fetched default-order price window.
  order=[positions[str(r['uid'])]for r in group if str(r['uid']) in remaining]
  if order!=sorted(order):raise ValueError('Inconsistent default order in native category tail '+part)
 reread=read(part,1,size)
 if [x['uid']for x in reread['products']] != [x['uid']for x in native_first['products']]:raise ValueError('Category changed during snapshot '+part)
 return result
