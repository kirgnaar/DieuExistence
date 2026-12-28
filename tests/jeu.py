from pathlib import Path
from playwright.sync_api import sync_playwright
u=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
BOT='''(mode)=>{const C={};for(let n=0;n<300;n++){S=neuf();S.v=['Compassion','Savoir'];commencer(0);let k=0;while(!S.fin&&k++<400){if(S.succ){heriter(0);continue}
let a=['precher','aider','prince','texte','disciple','punir'][Math.random()*6|0],i=Math.random()*8|0;
if(mode=='futé'){const l=Z.map((z,i)=>i).filter(lie);i=l.sort((x,y)=>S.z[x].f-S.z[y].f)[0];a=S.dis.length<1?'disciple':S.txt<3&&S.coh<75?'texte':S.z[i].res>.3?'aider':'precher'}
if(mode=='brutal')a=Math.random()<.5?'prince':'punir';agir(a,i);annee()}C[S.fin?S.fin[0]:'bloqué']=(C[S.fin?S.fin[0]:'bloqué']||0)+1}S=neuf();return C}'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((360,740),(1280,800)):
        g=b.new_page(viewport={'width':w,'height':h});g.set_default_timeout(5000);err=[];g.on('pageerror',lambda e:err.append(str(e)));g.route('http*://**',lambda r:r.abort())
        g.goto(u);g.get_by_role('link',name='Jeu').click()
        c=lambda n:g.get_by_role('button',name=n).first.click()
        c('Compassion');c('Savoir');c('Méditerranée');g.wait_for_timeout(2200);c('Pause');a=g.evaluate('S.an');g.wait_for_timeout(1500);print('pause tient',a>0 and g.evaluate('S.an')==a)
        c('Prêcher');c('×4');g.wait_for_timeout(2000);print('accéléré',g.evaluate('S.an')-a>=5);c('Pause')
        x=g.evaluate('S.an');g.reload();print('sauvé',g.evaluate('S.an')==x);g.screenshot(path=f'/tmp/j{w}.png')
        print(w,'errors',err)
    for m in ('hasard','futé','brutal'):print(m,g.evaluate(BOT,m))
    b.close()
