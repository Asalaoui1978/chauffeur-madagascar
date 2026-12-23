import json,urllib.request,urllib.parse,io,os,time
from PIL import Image,ImageDraw
H={'User-Agent':'chauffeurmadagascar.com photo selection (malalarick@gmail.com)'}
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read()
        except Exception as e: err=e; time.sleep(4*(k+1))
    raise err
C=json.load(open('cand.json'))
r=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',generator='search',gsrnamespace=6,gsrlimit=14,gsrsearch='intitle:Antananarivo (lac OR rova OR vue OR view OR panorama) filetype:bitmap',prop='imageinfo',iiprop='size|extmetadata',iiextmetadatafilter='LicenseShortName|Artist'))))
C['antananarivo']=[]
for p in r['query']['pages'].values():
    i=p['imageinfo'][0]; C['antananarivo'].append(p['title'][5:]); print('TANA',p['title'][5:],i['width'],i['height'],{k:v['value'][:80] for k,v in i['extmetadata'].items()})
os.makedirs('planches',exist_ok=True)
for lieu,fs in C.items():
    ims=[]
    for f in fs:
        try: im=Image.open(io.BytesIO(get('https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(f)+'?width=500'))).convert('RGB'); im.thumbnail((330,240)); ims.append((f,im))
        except Exception as e: print('ECHEC',lieu,f,e)
        time.sleep(1)
    n=5; o=Image.new('RGB',(n*335,((len(ims)+n-1)//n)*265),'white'); d=ImageDraw.Draw(o)
    for k,(f,im) in enumerate(ims): x,y=k%n*335,k//n*265; o.paste(im,(x,y)); d.text((x+3,y+244),f'{k} {f.encode("ascii","replace").decode()[:50]}',fill='black')
    o.save(f'planches/{lieu}.jpg',quality=85); print(lieu,len(ims))
