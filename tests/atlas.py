from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (360,1280):
        g=b.new_page(viewport={'width':w,'height':800});g.set_default_timeout(5000);err=[];g.on('pageerror',lambda e:err.append(str(e)))
        g.goto(__import__('pathlib').Path(__file__).resolve().parent.parent.joinpath('index.html').as_uri());g.get_by_role('link',name='Atlas').click()
        g.get_by_role('button',name='Grèce',exact=True).click();g.get_by_role('button',name='Ouvrir le réseau de Zeus').click()
        g.locator('#reseau button',has_text='Héra').click();h=g.locator('#reseau h2').inner_text()
        g.locator('#frise').fill('-2000');n=g.locator('#lieux button').count()
        pass
        print(w,h,n,'errors',err,g.evaluate('document.documentElement.scrollWidth>innerWidth'))
    b.close()
