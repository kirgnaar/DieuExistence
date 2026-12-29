from pathlib import Path
from playwright.sync_api import sync_playwright
u=(Path(__file__).resolve().parent.parent/'jeu.html').as_uri()
BOT='''([mode,obj,dur])=>{const C={};for(let n=0;n<200;n++){S=neuf();S.v=['Compassion','Savoir'];S.obj=obj;S.dur=dur;commencer(0);while(!S.fin){if(S.ev){choisir(0);continue}if(S.succ){heriter(0);continue}
if(mode=='fute'){S.b.forEach(b=>{if(b.r)S.z[b.i].res=Math.max(0,S.z[b.i].res-.2);else S.inf+=4});S.b=[];const l=Z.map((z,i)=>i).filter(lie),i=l.sort((x,y)=>S.z[x].f-S.z[y].f)[0],sk=Object.keys(SK).find(k=>!a_(k)&&(!SK[k][3]||a_(SK[k][3])));
if(S.cd==0)pouvoir(i);talent();if(S.dis.length<1)former(0);else if(sk){acheter(sk);if(S.inf>45)agir('precher',i)}else agir(S.z[i].res>.3||S.opp>60?'aider':'precher',i)}else agir(['prince','punir'][Math.random()*2|0],Math.random()*8|0);annee()}C[S.fin[0]]=(C[S.fin[0]]||0)+1}S=neuf();return C}'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((360,740),(1280,800)):
        g=b.new_page(viewport={'width':w,'height':h});g.set_default_timeout(5000);err=[];g.on('pageerror',lambda e:err.append(str(e)));g.route('http*://**',lambda r:r.abort())
        g.goto(u);c=lambda n:g.get_by_role('button',name=n).first.click()
        c('Compassion');c('Savoir');c('1000 ans');c('Méditerranée');c('×8');g.wait_for_timeout(3000);c('❚❚');print('an',g.evaluate('S.an>10'))
        g.evaluate('S.ren=40;S.xp=20;S.succ=false;S.ev={k:0,i:0};maj()');g.locator('#panel .choix').first.click();print('choix',g.evaluate('[S.ev,Math.round(S.ren)]'));g.evaluate('S.ren=40;S.ev=null;maj()');c('Arbre');c('Récits populaires');c('Acquérir');print('skill',g.evaluate('S.sk'));g.screenshot(path=f'/tmp/a{w}.png');c('Guide');g.locator('#panel button',has_text='· 3').first.click();g.locator('#panel .don').click();g.evaluate('S.ev=null;S.succ=true;maj()');g.locator('#panel p button').first.click();print('heritier',g.evaluate('S.trait'));c('Journal');g.evaluate('S.ev=null;maj()');c('Monde');c('Prêcher')
        a=g.evaluate('S.an');g.reload();print('sauve',g.evaluate('S.an')==a);print(w,'errors',err);g.screenshot(path=f'/tmp/j{w}.png')
    for m in ('fute','brutal'):
        for o,d in (('conv',200),('conv',500),('conv',1000),('pres',500),('sage',500)):print(m,o,d,g.evaluate(BOT,[m,o,d]))
    for d in (200,500,1000):print('difficile',d,g.evaluate(BOT.replace("S.dur=dur;","S.dur=dur;S.dif=1.6;"),['fute','conv',d]))
    print('duree du guide',g.evaluate('(()=>{let a=0;for(let n=0;n<2000;n++){let age=30,y=0;while(!(age>=65&&Math.random()<(age-62)/130)){age++;y++}a+=y}return Math.round(a/2000)})()'))
    b.close()
