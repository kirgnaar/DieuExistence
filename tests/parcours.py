from pathlib import Path
import tempfile
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((360,740),(1280,800)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');g.set_default_timeout(5000);err=[]
        g.on('pageerror',lambda e:err.append(str(e)));g.route('http*://**',lambda r:r.abort())
        g.goto((Path(__file__).resolve().parent.parent/'index.html').as_uri())
        c=lambda n:g.get_by_role('button',name=n,exact=True).click()
        g.wait_for_timeout(500);g.screenshot(path=tempfile.gettempdir()+f'/u{w}.png')
        c('Chaîne');c('Une explication');g.locator('#v summary',has_text='Approfondir').click();print('refs',g.locator('#v summary',has_text='Autres références').inner_text());g.locator('#v summary',has_text='Textes').click();print('cit',g.locator('#v blockquote').count());c('L’objection')
        for i in range(7):
            c('J’accorde' if i<3 else 'Je doute')
            if i<6:c('Galaxie suivante')
        g.wait_for_timeout(300);g.screenshot(path=tempfile.gettempdir()+f'/s{w}.png')
        g.fill('textarea','note');c('Tester au laboratoire')
        for n in ('Parfaitement bon','Tout-puissant','Le monde contient de grandes souffrances'):c(n)
        print('tension',g.locator('#v .box:visible').count(),g.evaluate('D.m[6]'));c('Retour');c('Chaîne');c('La personne')
        c('Retour');print('bilan',g.locator('#v h3:visible').inner_text(),'| etapes',g.locator('#v p:visible').count());c('1. Une explication');print('lien ok',g.evaluate('item'));c('Retour');c('Chaîne') if False else None;c('La personne')
        print('reach',g.evaluate('reach()'))
        c('Retour');c('Retour')
        c('Hypothèses');c('Fondement');print('art',g.locator('#v article:visible').count());t=lambda n:g.locator('#v').get_by_role('button',name=n,exact=True).click();t('L’argument');print('premisses',g.locator('#v li').count());t('Objections');t('Comparer');t('Dieu personnel');print('duel',g.locator('#duel p').count());t('Comprendre');print('liens',g.locator('#v article:visible a').count());c('Retour');print('galaxies',g.locator('#labels button:visible').count());c('Origine inconnue');print('neuve',g.locator('#v article:visible h3').inner_text());c('Retour');c('Retour')
        c('Le test');c('Il veut qu’on le connaisse');c('Les animaux souffrent');print('res',g.locator('#res h3').nth(1).inner_text());g.locator('#v summary',has_text='votre exemple').click();v=g.locator('#v');v.get_by_role('button',name='Normal',exact=True).nth(0).click();v.get_by_role('button',name='Surprenant',exact=True).nth(1).click();print('mien',g.locator('#mien').inner_text());c('Retour')
        c('Faits');print('faits',g.locator('#labels button:visible').count());c('Lisbonne, 1755 : la Providence en procès');c('Retour');c('Retour');c('Faits');c('Le réglage fin');g.locator('#v button:visible').click();print('saut',g.evaluate('[at,item]'));c('Retour');c('Retour')
        c('Récit');g.get_by_role('button',name='Oui',exact=True).click();c('C’est concevable');c('Oui, elle change');print('vide',g.evaluate('D.p'));g.locator('#v summary',has_text='Avicenne').click();print('orig',g.locator('#v details[open] a').count());c('Retour')
        c('Arguments');c('Le mal');g.locator('#v article:visible summary',has_text='Textes').click();print('cit',g.locator('#v article:visible blockquote').count());print('refs arg',g.locator('#v article:visible summary',has_text='Autres références').inner_text());print('arg',g.locator('#v article:visible h3').inner_text());c('Retour');c('Retour')
        c('Carnet');g.fill('#n','essai');g.reload();print('saved',g.evaluate('D.n'))
        print(w,'errors',err)
    b.close()
