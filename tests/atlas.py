import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
u=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((360,740),(1280,800)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');g.set_default_timeout(5000);err=[];g.on('pageerror',lambda e:err.append(str(e)));g.route('http*://**',lambda r:r.abort())
        g.goto(u);g.get_by_role('link',name='Atlas').click()
        def c(n):
            m={'Comparer':'⚖️ Comparer','Lieux':'📍 Lieux','Branches':'🌿 Branches','Sanctuaires':'🕌 Lieux sacrés'}
            if n in m:
                g.get_by_role('button',name='☰ Explorer').click();n=m[n]
            g.get_by_role('button',name=n,exact=True).click()
        shot=lambda n:(g.wait_for_timeout(300),g.screenshot(path=tempfile.gettempdir()+f'/{n}{w}.png'))
        def home():
            while g.locator('#retour').is_visible():c('Retour')
        shot('p');c('Grèce');c('Zeus');c('Héra');print(g.locator('#panel h3').first.inner_text());c('Retour');print('avant',g.locator('#panel h3').first.inner_text());home()
        c('Égypte');c('Osiris');shot('f');home();c('Comparer');c('Abraham');home()
        for lieu,fig,v in (('Japon','Amaterasu','Izanagi'),('Inde védique','Shiva','Ganesh'),('Mésopotamie','Marduk','Tiamat'),('Mexique central','Huitzilopochtli','Coatlicue'),('Aotearoa (Māori)','Tāne','Ranginui')):
            c('Lieux');c(lieu);c(fig);c(v);home()
        print('nouveaux ok, sans fiche:',g.evaluate('[...new Set(LIENS.flatMap(e=>[e[0],e[2]]))].filter(n=>!FICHES[n])'))
        c('Lieux');c('Grèce');c('Zeus');print(g.locator('#panel b').first.inner_text());home()
        n=lambda t:g.locator('#labels').get_by_role('button',name=t,exact=True).click()
        for chemin in (('Christianisme','Protestantisme','Luthéranisme'),('Islam','Chiisme','Ismaéliens','Druzes')):
            c('Branches')
            for t in chemin:n(t)
            print('branche',g.locator('#panel h3').inner_text());home()
        c('Sanctuaires');g.locator('#labels').get_by_role('button',name='Delphes',exact=True).click();print('site',g.locator('#panel h3').inner_text());home()
        c('☰ Explorer');c('📖 Lire les religions');n=g.locator('#lecture .carte').count()
        for i in range(n):
            g.locator('#lecture .carte').nth(i).click();c('← Religions')
        print('fiches',n);g.locator('#lecture .carte[data-n="Christianisme"]').click();c('Textes sacrés');print('passages',g.locator('#lecture details').count(),g.locator('#lecture .v').count());g.wait_for_timeout(700);g.screenshot(path=tempfile.gettempdir()+f'/rel{w}.png');g.locator('#globe').click();home()
        c('☰ Explorer');c('🕰️ Frise chronologique')
        g.locator('#frise').fill('-2000');print('lieux',g.locator('#labels button').count())
        print(w,'errors',err)
    b.close()
