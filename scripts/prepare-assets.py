from pathlib import Path
from PIL import Image
import json,re,shutil
mapping={
'hero-sky':'Ss87WdLoqtNCvaghtqpXQxsznjk.png','hero-house':'0fHDe2iBdq8jcNJtLJtaRz2EiXc.png',
'about-installation':'yz7dpTXEV87kiBDV7C7XVI568Q.png','about-professional':'UAp3aOgZXmMPRG2Gr2r0ECoqzU.png','about-ground':'a90oHrEkk6XgBVRkNO3QkvDGRY.png','about-monitoring':'CMWpTocf0ACMliCG9uKO1okmlo.png',
'service-home':'KLec2lHNIL2FXAGxagNZs6yeAE.png','service-savings':'y20gbmvWCf91BsDb3MiOzpYwKQ.png','service-monitoring':'zSsNc6A7TsxzWG0fw5Xha8eu3Q.png','service-installation':'SpbvEPTkWhMgwMirh9WYaeeVbV8.png','service-sustainability':'PbMWA2lrkziF7IzfURSETqJLjys.png','service-efficiency':'vaK43sIdOULucegekA4FrMItMmY.png',
'benefits-rooftop':'rJ2H6Ncv80fdhQmNLuId0z3pU.png','project-residential':'vNBcifoGCmAEmxetYuSO67NOcU.jpg','project-commercial':'P5SaOdJhtAFwAXieRt7XgB1hTA.jpg','project-installation':'crtAPSC4ymJakXu1CagocBeUlUw.jpg','project-inspection':'u0s4V4MeDEaLubizTBg0qAdAWA.jpg',
'review-daniel':'Bf5PpwlHezvzdhBMuCDaUnAlihI.png','review-michael':'GrZJDb54VZqnUqcXML7yBiIv4.png','review-emily':'wIsnQzOQO7F4dx0Q5K8hVfy0RA.png','review-ethan':'MRQlFC5gFbT5QCAHVeGJa9iLEhg.png','review-james':'Q6jgEIElJXIApeLOFCWs5SsD5w.png','footer-solar':'kewGraGdkuDeNjnXK1JadnTgI0E.png'}
manifest=[]
allurls=json.loads(Path('reference/asset-urls.json').read_text())+json.loads(Path('reference/extra-urls.json').read_text())
for name,original in mapping.items():
 im=Image.open(Path('assets/originals',original)); im.thumbnail((1920,1920) if name.startswith('hero') else (1200,1200))
 dest=f'assets/images/{name}.webp';im.save(dest,'WEBP',quality=88,method=6)
 manifest.append({'name':name,'file':dest,'original':f'assets/originals/{original}','source':next((u for u in allurls if u.endswith(original)),''),'width':im.width,'height':im.height})
fonts={'heading':'co3UmWBnlCJ3U42vbbfdwMjzqHAXOdFzqU5PuefOzhOp-j94InI.woff2','body':'pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-QfwmS0v3_7Y.woff2','heading-medium':'co3UmWBnlCJ3U42vbbfdwMjzqHAXOdFzqU5PudXOzhOp-j94InI.woff2','ui':'gyBhhwUxId8gMGYQMKR3pzfaWI_RruM4mJPby1QNtA.woff2'}
for name,filename in fonts.items():shutil.copyfile(Path('assets/originals',filename),f'assets/fonts/{name}.woff2')
Path('assets/manifest.json').write_text(json.dumps(manifest,indent=2))
lines=['# Asset replacement guide','','All page imagery is local. Replace the named WebP file to change the image without editing the page. Keep its aspect ratio for the closest match. Originals are retained in `assets/originals/`.','','| Usage | Website file | Original source |','|---|---|---|']
for a in manifest:lines.append(f"| {a['name']} | `{a['file']}` | [Original]({a['source']}) |")
lines+=['','## Fonts','Local fonts: Host Grotesk (heading), Instrument Sans (body), Geist (UI).','','## Video audit','No video elements or MP4/WebM media URLs were found in the reference home/contact pages and their downloaded modules. The about reel is a four-image animated slideshow, not a video.','','## Other assets','All additional discovered original images, SVGs and fonts are retained in `assets/originals/`. See `assets/source-inventory.json` for every URL. The Cosmo Solor wordmark is local editable SVG.','','## Sample content','Project descriptions and reference testimonials are demonstration content, labeled on the site. Replace these before using them as company claims. Business hours and social accounts remain unspecified.']
Path('ASSET-GUIDE.md').write_text('\n'.join(lines),encoding='utf8')
Path('assets/source-inventory.json').write_text(json.dumps([{'url':u,'file':'assets/originals/'+u.rsplit('/',1)[-1]} for u in allurls],indent=2))
print(f'{len(manifest)} optimized named images; {len(allurls)} source assets archived.')
