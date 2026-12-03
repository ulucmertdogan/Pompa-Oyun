#!/usr/bin/env python3
"""Oyun sonu ekonomi ölçümü: bot 3 ülke boyunca oynar, sonra son ülkede kalıp oynamaya devam eder.
Her 10 oyun dakikasında 'en ucuz seviye kaç dakikalık kazanca denk' yazar.
Kullanım: python3 tests/econ.py [--ulke 3] [--kal 1.5] [--eski]   (--eski: depodaki son sürümle karşılaştır)
"""
import sys, os, re, subprocess, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
arg = lambda k, d: type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
CN, STAY = arg('--ulke', 3), arg('--kal', 1.5)
GAME = subprocess.run(['git', '-C', ROOT, 'show', 'HEAD:game.js'], capture_output=True, text=True).stdout if '--eski' in sys.argv else open(os.path.join(ROOT, 'game.js'), encoding='utf-8').read()
BOT = open(os.path.join(ROOT, 'tests', 'bot.js'), encoding='utf-8').read()
HOOK = "setInterval(tick,100);\n"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
CHROME = next((p for p in ['/usr/bin/google-chrome', '/usr/bin/chromium'] if os.path.exists(p)), None)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME) if CHROME else p.chromium.launch(); pg = b.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    js = GAME.replace(HOOK, HOOK + "window.__E=x=>eval(x);\nwindow.__NOAB=%d;\n" % CN + BOT + "\n", 1)
    pg.route(re.compile(r'.*/game\.js(\?.*)?$'), lambda r: r.fulfill(body=js, content_type='application/javascript'))
    pg.route(re.compile(r'.*/sw\.js$'), lambda r: r.fulfill(body='', content_type='application/javascript'))
    pg.add_init_script("let vt=0;const d0=Date.now();window.__VT={adv:ms=>{vt+=ms}};performance.now=()=>vt+1000;Date.now=()=>d0+vt;localStorage.clear();localStorage.setItem('pompaLang','en');")
    pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html'); pg.wait_for_timeout(1500)
    E = lambda x: pg.evaluate('x=>__E(x)', x)
    reach = None; last = (0, 0)
    print('süre   ülke aşama  seviyeler                 kazanç/dk     en ucuz seviye = ? dk')
    while True:
        T = E('__BOT.T()')
        for t, e in E('__BOT.run(600,1)'):
            if 'ABROAD' in e or 'stage' in e: print(f'  {t//3600}:{t%3600//60:02d}  {e}')
        cn = E('S.cn||0')
        if cn >= CN and E('stageIdx()') >= 3 and reach is None: reach = T; print(f'  >> {CN}. ülkede zirve: {T//3600}:{T%3600//60:02d}')
        T2 = E('__BOT.T()')
        if T2 // 600 != T // 600:
            earn = E('S.earned'); pm = (earn - last[1]) / max(1, (T2 - last[0])) * 60; last = (T2, earn)
            r = E('Math.min(...DEPTS.map((_,i)=>S.lv[i]>0?cost(i,1):Infinity))') / max(pm, 1e-9)
            print(f'{T2//3600}:{T2%3600//60:02d}   {cn}    {E("stageIdx()")}    {str(E("S.lv")):25s} {E("fmtM("+str(pm)+")"):>12s}   {r:8.1f}')
        if reach is not None and T2 - reach > STAY * 3600: break
        if T2 > 12 * 3600: print('  (12 saat sınırı)'); break
    print('hatalar:', errs[:3]); b.close()
