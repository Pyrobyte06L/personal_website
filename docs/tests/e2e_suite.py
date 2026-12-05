import json
from playwright.sync_api import sync_playwright

B = 'http://127.0.0.1:4173'
R = []


def rec(id, name, ok, info=''):
    R.append({'id': id, 'name': name, 'result': 'PASS' if ok else 'FAIL', 'info': str(info)[:160]})


LANGS = ['kk', 'ru', 'en', 'fr']
PAGES = ['', 'projects', 'education', 'activities', 'plans', 'contact', 'privacy']
NAV = ['', 'projects', 'education', 'activities', 'plans', 'contact']

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(viewport={'width': 1366, 'height': 900})
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)

    bad = 0
    for page in PAGES:
        for i, target in enumerate(NAV):
            pg.goto(f'{B}/en/{page}'); pg.wait_for_timeout(100)
            pg.locator('.main-nav__list a').nth(i).click(); pg.wait_for_timeout(100)
            if not pg.url.endswith(f'/en/{target}') or pg.locator('.main-nav__list a[aria-current=page]').count() != 1:
                bad += 1
    rec('T-01', 'Navigation: 6 nav links x 7 pages reach the right page, aria-current set', bad == 0, f'{42 - bad}/42 ok')

    bad = []
    for page in PAGES:
        for src in LANGS:
            for dst in LANGS:
                if src == dst:
                    continue
                pg.goto(f'{B}/{src}/{page}'); pg.wait_for_timeout(80)
                pg.locator(f'header .lang-switch a[hreflang={dst}]').click(); pg.wait_for_timeout(80)
                if not (pg.url.endswith(f'/{dst}/{page}') and pg.evaluate('document.documentElement.lang') == dst):
                    bad.append(f'{src}->{dst} {page}')
    rec('T-02', 'Language switching: 7 pages x 12 language pairs keep the page and set <html lang>', not bad, f'{84 - len(bad)}/84 ok')

    titles = {}
    desc_ok = True
    for l in LANGS:
        for page in PAGES:
            pg.goto(f'{B}/{l}/{page}'); pg.wait_for_timeout(80)
            titles[(l, page)] = pg.title()
            if not pg.evaluate("document.querySelector('meta[name=description]').content"):
                desc_ok = False
    distinct = len(set(titles.values()))
    rec('T-03', 'Localized <title> and meta description on 28 page/language combinations', distinct >= 27 and desc_ok, f'{distinct} distinct titles')

    pg.goto(f'{B}/kk/education'); pg.wait_for_timeout(300)
    txt = pg.inner_text('body')
    rec('T-04', 'Kazakh-specific letters rendered as text on /kk/ (UTF-8)', all(c in txt for c in 'әғқңөұүі'), ''.join(sorted(set(c for c in txt if c in 'әғқңөұүһі'))))

    hrefs = set()
    for page in PAGES:
        pg.goto(f'{B}/en/{page}'); pg.wait_for_timeout(120)
        hrefs |= set(pg.eval_on_selector_all('a[href^="/"]', 'els=>els.map(e=>e.getAttribute("href"))'))
    broken = []
    for h in sorted(hrefs):
        pg.goto(B + h); pg.wait_for_timeout(100)
        if pg.locator('.not-found').count():
            broken.append(h)
    rec('T-05', 'Internal links: every internal href on all pages resolves (no 404 page)', not broken, f'{len(hrefs)} links, broken={broken}')

    ext = set()
    for page in PAGES:
        pg.goto(f'{B}/en/{page}'); pg.wait_for_timeout(100)
        ext |= set(pg.eval_on_selector_all('a[target=_blank]', 'els=>els.map(e=>e.href+"|"+e.rel)'))
    rec('T-06', 'External links open in a new tab with rel="noopener noreferrer" (AC-04)', all('noopener' in e and 'noreferrer' in e for e in ext), f'{len(ext)} external links')

    pg.goto(f'{B}/kk/projects'); pg.wait_for_timeout(200)
    rec('T-07', 'Deep link /kk/projects loads directly (SPA rewrite)', pg.locator('h1').inner_text() == 'Жобалар')
    pg.goto(f'{B}/ru/unknown-page'); pg.wait_for_timeout(200)
    rec('T-08', 'Unknown URL shows localized 404 with links (AC-13)', 'Такой страницы нет' in pg.inner_text('h1') and pg.locator('.not-found a').count() == 6)
    rec('T-09', 'No console errors while visiting all pages', not errs, errs[:2])
    ctx.close()

    bad = []
    for w in [360, 768, 1366, 1920]:
        c = b.new_context(viewport={'width': w, 'height': 900})
        q = c.new_page()
        for l in ['kk', 'fr']:
            for page in PAGES:
                q.goto(f'{B}/{l}/{page}'); q.wait_for_timeout(120)
                if q.evaluate('document.documentElement.scrollWidth') > w:
                    bad.append(f'{w}/{l}/{page}')
        c.close()
    rec('T-10', 'Responsive: no horizontal scroll at 360, 768, 1366, 1920 px (kk, fr, 7 pages)', not bad, f'56 checks, failing={bad}')

    c = b.new_context(viewport={'width': 1366, 'height': 900})
    q = c.new_page()
    q.goto(f'{B}/en/'); q.wait_for_timeout(300)
    seen = []
    for _ in range(40):
        q.keyboard.press('Tab')
        seen.append(q.evaluate("(()=>{const e=document.activeElement;const s=getComputedStyle(e);return [e.tagName,e.className,s.outlineStyle!=='none'||s.boxShadow!=='none']})()"))
    vis = all(s[2] for s in seen if s[0] in ('A', 'BUTTON'))
    rec('T-11', 'Keyboard: first Tab = skip link, every focused link/button shows a focus outline (AC-09)', seen[0][1] == 'skip-link' and vis, f'{len(seen)} tab stops checked')
    q.goto(f'{B}/en/education'); q.wait_for_timeout(300)
    q.focus('#tab-completed'); q.keyboard.press('ArrowRight'); q.wait_for_timeout(100)
    rec('T-12', 'ARIA tabs: arrow keys move between portfolio tabs', q.evaluate('document.activeElement.id') == 'tab-inProgress' and q.get_attribute('#tab-inProgress', 'aria-selected') == 'true')
    c.close()

    c = b.new_context(viewport={'width': 375, 'height': 800})
    q = c.new_page()
    q.goto(f'{B}/fr/plans'); q.wait_for_timeout(300)
    q.click('.menu-btn'); q.wait_for_timeout(150)
    opened = q.locator('#mobile-menu').count() == 1 and q.locator('#mobile-menu .mobile-menu__list a').count() == 6 and q.locator('#mobile-menu .lang-switch a').count() == 4
    q.keyboard.press('Escape'); q.wait_for_timeout(100)
    esc = q.locator('#mobile-menu').count() == 0 and q.evaluate('document.activeElement.classList.contains("menu-btn")')
    q.click('.menu-btn'); q.click('#mobile-menu .lang-switch a[hreflang=kk]'); q.wait_for_timeout(200)
    rec('T-13', 'Mobile menu (375 px): 6 pages + 4 languages, Escape closes and returns focus, language change keeps page (AC-05)', opened and esc and q.url.endswith('/kk/plans'), f'opened={opened} esc={esc} url={q.url}')
    c.close()

    c = b.new_context(viewport={'width': 1366, 'height': 900}, reduced_motion='reduce')
    q = c.new_page()
    q.goto(f'{B}/en/'); q.wait_for_timeout(200)
    op = q.evaluate("getComputedStyle(document.querySelector('.fib-square')).opacity")
    dash = q.evaluate("getComputedStyle(document.querySelector('.spiral-arc')).strokeDashoffset")
    rec('T-14', 'Reduced motion: final state shown without animation (AC-10)', op == '1' and dash in ('0', '0px'), f'opacity={op} dashoffset={dash}')
    c.close()

    c = b.new_context(viewport={'width': 1366, 'height': 900})
    q = c.new_page()
    reqs = []
    q.on('request', lambda r: reqs.append(r.url) if '/api/' in r.url else None)
    msgs = {}
    for l in LANGS:
        q.goto(f'{B}/{l}/contact'); q.wait_for_timeout(200)
        q.click('button[type=submit]'); q.wait_for_timeout(150)
        msgs[l] = q.inner_text('#cf-email-error')
    rec('T-15', 'Form validation messages in all 4 languages, no request sent (AC-06)', len(set(msgs.values())) == 4 and not reqs, json.dumps(msgs, ensure_ascii=False)[:150])
    q.goto(f'{B}/en/contact'); q.wait_for_timeout(200)
    html = q.content()
    q.click('text=Show e-mail'); q.wait_for_timeout(100)
    rec('T-16', 'E-mail hidden in HTML until "Show e-mail" (AC-12)', 'msklyar06' not in html and 'msklyar06@gmail.com' in q.content())
    okp = True
    for l in LANGS:
        q.goto(f'{B}/{l}/projects'); q.wait_for_timeout(150)
        q.locator('footer .site-footer__links a').nth(2).click(); q.wait_for_timeout(150)
        okp = okp and q.url.endswith(f'/{l}/privacy') and q.locator('section.prose').count() == 6
    rec('T-17', 'Privacy link in the footer opens the privacy statement in the current language, 6 sections (AC-11)', okp)
    q.goto(f'{B}/en/'); q.wait_for_timeout(300)
    unl = q.evaluate("[...document.querySelectorAll('svg:not([aria-hidden=true]),canvas:not([aria-hidden=true]),img:not([alt])')].length")
    rec('T-18', 'Decorative SVG/canvas are aria-hidden; no image without alt text', unl == 0, f'{unl} unlabeled')
    c.close()
    b.close()

json.dump(R, open('/home/claude/tsis01/_test/suite-results.json', 'w'), ensure_ascii=False, indent=1)
for r in R:
    print(r['id'], r['result'], r['name'], '|', r['info'])
