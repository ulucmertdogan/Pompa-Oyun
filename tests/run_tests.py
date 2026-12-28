#!/usr/bin/env python3
"""Pumpz otomatik test paketi.

Kullanım:  python3 tests/run_tests.py            (tüm testler + tempo botu, ~5 dk)
           python3 tests/run_tests.py --hizli    (tempo botu hariç, ~1 dk)
Gereken:   pip install playwright && playwright install chromium
Oyunu yerel bir HTTP sunucusunda (GitHub Pages gibi ayrı dosyalarla) açar.
Ekran görüntüleri tests/out/ klasörüne yazılır.
"""
import sys, os, re, threading, functools, http.server, socketserver, time, random
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tests', 'out'); os.makedirs(OUT, exist_ok=True)
FAST = '--hizli' in sys.argv
CHROME = next((p for p in ['/usr/bin/google-chrome', '/usr/bin/chromium'] if os.path.exists(p)), None)
HOOK = "setInterval(tick,100);\n"

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
PORT = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{PORT}/index.html'
GAME = open(os.path.join(ROOT, 'game.js'), encoding='utf-8').read()
assert GAME.count(HOOK) == 1, 'game.js içindeki test bağlantı noktası bulunamadı'
VER = re.search(r"const VER='([^']+)'", open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()).group(1)

results = []
def check(name, ok, info=''):
    results.append((name, bool(ok), info)); print(('  ✓ ' if ok else '  ✗ ') + name + (f'  [{info}]' if info else ''), flush=True)

def open_page(p, extra='', init='', lang='tr', vp=(390, 844)):
    b = p.chromium.launch(executable_path=CHROME) if CHROME else p.chromium.launch()
    ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=2, accept_downloads=True)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    js = GAME.replace(HOOK, HOOK + "window.__E=x=>eval(x);\n" + extra + "\n", 1)
    pg.route(re.compile(r'.*/game\.js(\?.*)?$'), lambda r: r.fulfill(body=js, content_type='application/javascript'))
    pg.route(re.compile(r'.*/sw\.js$'), lambda r: r.fulfill(body='', content_type='application/javascript'))
    pg.add_init_script(f"if(!sessionStorage.getItem('pzT')){{sessionStorage.setItem('pzT','1');localStorage.clear();localStorage.setItem('pompaLang','{lang}');indexedDB.deleteDatabase('pumpz');}}" + init)
    pg.goto(URL); pg.wait_for_timeout(1500)
    return b, pg, errs

def E(pg, x): return pg.evaluate('x=>__E(x)', x)
CL = "mq.length=0;$('modal').classList.remove('on');$('story').classList.remove('on');stOn=null;if(typeof epSc!=='undefined')epSc=null;document.querySelectorAll('.toast').forEach(t=>t.classList.remove('on'))"
MID = "S.life=5e6;S.money=2e6;S.lv=[60,30,26,12,3,0];S.emp=S.emp.map((x,i)=>i<3);S.done=4;S.refs=1;S.tenderShown=1;S.guideDone=1;S.pileTip=1;S.story=[0,1,2,3,4,5,6,7,8,9,10,11,12];S.un=['staff','prod','ipo','style','tasks','fair','mor'];applyUnl();"

def settle(pg, n=3):
    for _ in range(n): pg.wait_for_timeout(600); E(pg, CL)

with sync_playwright() as p:
    print(f'Pumpz {VER} test ediliyor…')
    # 1 — açılış ve ilk dakikalar
    print('1. Açılış ve ilk oyun')
    b, pg, errs = open_page(p)
    check('Sürüm game.js ile aynı', E(pg, 'VER') == VER, VER)
    pg.wait_for_timeout(4500)
    check('Açılış sahnesi kendiliğinden kapanıyor', E(pg, "$('splash').classList.contains('out')"))
    settle(pg)
    check('Ana ekran Fabrika', E(pg, 'sec') == 'd')
    check('İlk adım: Döküm\'ü aç', 'Döküm' in E(pg, "$('nxT').textContent"), E(pg, "$('nxT').textContent"))
    E(pg, "$('nxt').click()"); pg.wait_for_timeout(300); E(pg, "document.querySelector('[data-buy=\"0\"]').click()"); settle(pg, 1)
    check('Döküm açıldı', E(pg, 'S.lv[0]') == 1)
    for _ in range(15): pg.click('.sntap', force=True); pg.wait_for_timeout(40)
    check('Döküm\'e dokunmak pompa üretiyor', E(pg, 'S.taps') >= 15)
    settle(pg, 2); pg.screenshot(path=f'{OUT}/01_ilk_ekran.png')
    E(pg, "setSec('o')"); pg.wait_for_timeout(300); E(pg, "document.querySelector('[data-oacc]').click()"); settle(pg, 1)
    check('İlk sipariş kabul edildi', E(pg, '!!S.order'))
    E(pg, "setSec('d')")
    for _ in range(60):
        if E(pg, '!S.order'): break
        pg.click('.sntap', force=True); pg.wait_for_timeout(60)
    settle(pg, 2)
    check('İlk sipariş teslim edildi', E(pg, 'S.done') >= 1)
    check('Sipariş parası istasyonda bekliyor', E(pg, 'stTot()') > 0, E(pg, 'fmtM(stTot())'))
    m0 = E(pg, 'S.money'); E(pg, "$('pillC').click()")
    check('"Topla" parayı kasaya geçiriyor', E(pg, 'S.money') > m0 and E(pg, 'stTot()') < 1)
    E(pg, "S.money=40000;S.pile=[0,0,0,0,0,0];S.order=null;S.prod=S.prod.map((x,i)=>i===0)"); pg.wait_for_timeout(500); E(pg, "S.pile=[0,0,0,0,0,0];nxtUI()")
    check('Alınabilir pompa modeli öneriliyor', 'Yeni ürün' in E(pg, "$('nxT').textContent"), E(pg, "$('nxT').textContent")[:60])
    E(pg, "$('nxt').click()"); pg.wait_for_timeout(400)
    check('Öneri Pompalar listesine götürüyor', E(pg, "sec")=='m' and E(pg, "!!document.querySelector('[data-prod=\"1\"]')"))
    E(pg, "setSec('d')"); E(pg, "S.pile=[500,0,0,0,0,0]"); pg.wait_for_timeout(2500)
    r = pg.evaluate("(()=>{const p=document.getElementById('pillC').getBoundingClientRect(),n=document.getElementById('bnav').getBoundingClientRect();return [p.bottom<=n.top+8,p.width>300]})()")
    check('Topla şeridi alt menünün üstünde ve tam genişlikte', all(r), str(r))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 2 — ekonomi kuralları
    print('2. Ekonomi kuralları')
    b, pg, errs = open_page(p); settle(pg)
    bad = E(pg, "(()=>{let bad=0;for(let t=0;t<300;t++){S.lv=[0,1,2,3,4].map(()=>Math.floor(Math.random()*320)).concat([0]);const i=Math.floor(Math.random()*5);const a=rate();S.lv[i]++;if(rate()<a-1e-9)bad++;}return bad})()")
    check('Hiçbir yükseltme üretimi düşürmüyor (300 durum)', bad == 0, f'{bad} hata')
    E(pg, "S.life=1e12;S.money=5.2e19;S.lv=[289,253,260,240,220,150];S.emp=S.emp.map(()=>true);S.done=40;S.guideDone=1;S.story=[0,1,2,3,4,5,6,7,8,9,10,11,12,13];")
    E(pg, "S.epL=[{k:'lv',i:2,v:273}].concat(Array(10).fill(0).map(()=>({k:'earn'})));S.epI=0;epSig=''"); pg.wait_for_timeout(500)
    t = E(pg, 'S.epL[0]')
    ok = t['k'] != 'lv' or E(pg, f"cost({t['i']},{t['v']}-S.lv[{t['i']}])<=epBud()*3")
    check('Gülgün seviye hedefi paraya göre makul', ok, str(t))
    if t['k'] == 'lv': check('Seviye hedefi ödülü maliyetin en az %30\'u', E(pg, 'epRew(S.epL[0])>=S.epL[0].c*.3'))
    E(pg, "S.sk={r:Date.now()+3e5};S.money=1e30;(()=>{const f=S.offers.find(o=>o.kind!=='hotel')||S.offers[0];S.order=Object.assign({},f,{done:0,t:40,paid:f.cost,need:f.need*1e9});S.order.done=S.order.need-rate()*44;})()")
    h = E(pg, 'ordHelp(S.order,44)')
    lv0 = E(pg, 'S.lv.slice()'); E(pg, f"stGo('{h[1]}')")
    check('"Yetişmiyor" önerisi gerçekten yetiştiriyor', h[1][0] == 'm' and E(pg, '(S.order.need-S.order.done)/rate()<=S.order.t'), h[0][:60])
    E(pg, 'S.order.t=-25'); check('Gecikmiş siparişte ceza söyleniyor', '%' in E(pg, 'ordHelp(S.order,30)[0]'))
    E(pg, "S.order=null;S.prod=S.prod.map(()=>true);S.money=1e15;S.lv=[289,253,260,240,220,150];S.map=[0,1,2,3,4,5,6,7];S.life=1e30;S.offers=[]")
    pg.wait_for_timeout(500)
    check('Fabrika zirvedeyken yeni ülke öneriliyor', 'ülke' in E(pg, "$('nxT').textContent") or E(pg, 'stageIdx()') < 4, E(pg, "$('nxT').textContent")[:60])
    check('300 sonrası her 100 seviyede ×2', E(pg, 'mile(400)/mile(399)') == 2 and E(pg, 'nextMile(310)') == 400)
    check('İlk 200 seviyede fiyatlar değişmedi', abs(E(pg, '(()=>{const a=S.lv[1];S.lv[1]=150;const c=cost(1,10);S.lv[1]=a;return c/(1500*1.17**150*(1.17**10-1)/.17)})()') - 1) < 1e-9)
    E(pg, "S.order=null;S.lv=[60,30,26,12,3,0];S.emp=S.emp.map((x,i)=>i<3)"); pg.wait_for_timeout(400)
    check('Üstte net kazanç yazıyor', 'net' in E(pg, "$('rate').textContent"), E(pg, "$('rate').textContent"))
    E(pg, "tq.length=0;$('rate').click()"); pg.wait_for_timeout(600)
    check('Kazanç satırına dokununca gider dökümü', 'bakım' in E(pg, "$('toast').textContent"))
    r = E(pg, "(()=>{let f=mkTender(false,false,true);if(!f)return null;S.offers.push(f);openT(f);if(!f.op)return null;mq.length=0;$('modal').classList.remove('on');bidOpen(f,Object.keys(BIDS)[0]);return $('modal').classList.contains('on')})()")
    check('İhale sonucu penceresi açılıyor', r is None or r, 'ihale yok' if r is None else '')
    E(pg, "S.order=null;S.ac={};S.emp=S.emp.map(()=>false);S.lv=[30,12,0,0,0,0];S.money=1e5;S.pile=[0,500,0,0,0,0];setSec('d');renderList()"); pg.wait_for_timeout(500)
    check('Talaşlı toplayıcısı ucuz (≤ ₺50 bin)', E(pg, 'acCost(1)') <= 5e4, E(pg, 'fmtM(acCost(1))'))
    E(pg, "document.querySelector('#list [data-ac=\"1\"]').click()"); pg.wait_for_timeout(300)
    check('Toplayıcı alınınca para kendiliğinden kasaya', E(pg, 'stAuto(1)') and E(pg, 'S.pile[1]') == 0)
    E(pg, "S.offers.forEach(f=>{if(f.kind!=='hotel'){f.rev=1;f.cost=0;}})")
    check('Gelire göre önemsiz sipariş önerilmiyor', E(pg, 'bestOffer().best') is None)
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3 — Gülgün zinciri ve sahne
    print('3. Gülgün Hanım\'ın bölüm zinciri')
    b, pg, errs = open_page(p); E(pg, MID); settle(pg)
    check('Zincir oluştu (11 hedef)', E(pg, 'S.epL&&S.epL.length') == 11)
    inv0 = E(pg, 'S.inv||0')
    for _ in range(14):
        E(pg, "(()=>{const t=S.epL&&S.epL[S.epI];if(!t)return;const q=EPT[t.k];if(q.abs){if(t.k==='hire')S.emp[t.e]=true;else S.lv[t.i]=Math.max(S.lv[t.i],t.v);}else{const key={earn:'life',coll:'colN',lb:'lb',del:'done',tnd:'refs',win:'tWon',trd:'trades',fair:'fairs'}[t.k];if(key)S[key]=(S[key]||0)+t.n;else if(t.k==='camp')t.b=-99;}})()")
        pg.wait_for_timeout(220)
        if E(pg, 'S.ep') > 1: break
    check('Zincir bitince bölüm atlıyor ve +%10 veriyor', E(pg, 'S.ep') == 2 and E(pg, 'S.inv||0') == inv0 + 1)
    check('Erol & Gülgün sahnesi açılıyor', E(pg, "$('story').classList.contains('on')"), E(pg, "$('sTx').textContent")[:50])
    pg.screenshot(path=f'{OUT}/03_bolum_sahnesi.png')
    for _ in range(6): E(pg, "$('sNext').click()")
    check('Sahne kapanıyor', not E(pg, "$('story').classList.contains('on')"))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3b — fuar pazarlık masası
    print('3b. Fuar pazarlık masası')
    b, pg, errs = open_page(p); E(pg, MID); settle(pg)
    E(pg, "$('game').classList.add('on');$('grid').style.display='none';$('negBox').hidden=false;window.__W=-1;negStart(3,w=>{window.__W=w;$('game').classList.remove('on');$('negBox').hidden=true})")
    check('Pazarlık masası açılıyor', E(pg, "!$('negBox').hidden&&!!$('negBox').querySelector('.nface')"))
    pg.screenshot(path=f'{OUT}/03b_pazarlik.png')
    pm0 = E(pg, 'neg.f.pm'); cap = E(pg, 'neg.cap')
    E(pg, "neg.cap=9;negAct('up')")
    check('Fiyat artışı kabul edilince fiyat yükseliyor', abs(E(pg, 'neg.f.pm') - pm0 - .1) < 1e-6)
    E(pg, "neg.cap=neg.f.pm;negAct('up');negAct('up');negAct('up');negAct('up')")
    check('Sabır bitince müşteri cezasız kalkıyor', E(pg, "!!$('negBox').querySelector('[data-n=next]')") and E(pg, 'S.offers.filter(o=>o.fair).length') == 0)
    E(pg, "negAct('next')"); r0 = E(pg, 'neg.f.rev'); E(pg, "negAct('ok');negAct('next');negAct('no')")
    check('Anlaşma Siparişler\'e özel sipariş olarak düşüyor', E(pg, 'window.__W') == 1 and E(pg, 'S.offers.filter(o=>o.fair).length') == 1)
    pg.wait_for_timeout(1500)
    check('Fuar siparişi yenilemede silinmiyor', E(pg, 'S.offers.filter(o=>o.fair).length') == 1)
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3c — yılbaşı etkinliği (tarih sahte: 31 Aralık 23:00 ve 10 Ocak)
    print('3c. Yılbaşı etkinliği')
    FAKE = lambda iso: "(()=>{const _D=Date,OFF=new _D('%s').getTime()-_D.now();class FD extends _D{constructor(...a){if(a.length)super(...a);else super(_D.now()+OFF)}static now(){return _D.now()+OFF}};window.Date=FD;})();" % iso
    b, pg, errs = open_page(p, init=FAKE('2026-12-31T23:00:00')); pg.wait_for_timeout(4500); E(pg, MID); settle(pg)
    check('Yılbaşı etkinliği açık', E(pg, 'nyOn()'))
    E(pg, CL + ";setSec('d');renderList()")
    check('İstasyonlarda yılbaşı süsleri var', E(pg, "document.querySelectorAll('#list .nyst').length") > 0)
    E(pg, "S.offers=S.offers.filter(o=>!o.ny);nyOrder()")
    check('Yılbaşı siparişi %50 fazla ödüyor', E(pg, "(()=>{const f=S.offers.find(o=>o.ny);return f&&f.pm===1.5})()"))
    E(pg, CL + ";nyGift()"); m0 = E(pg, 'S.money'); bt0 = E(pg, 'S.bt||0')
    pg.screenshot(path=f'{OUT}/03c_yilbasi_hediye.png')
    E(pg, "document.querySelector('.nyGift').click()")
    check('Hediye kutusu ödül veriyor', E(pg, 'S.money') > m0 or E(pg, 'S.bt||0') > bt0)
    E(pg, CL + ";S.nyS=null;nyTick(.1)")
    check('Gece yarısı sahnesi açılıyor', E(pg, "$('story').classList.contains('on')") and 'Yılbaşı' in E(pg, "$('sCh').textContent"))
    pg.wait_for_timeout(900); E(pg, "mq.length=0;$('modal').classList.remove('on');$('bubble').classList.remove('on')"); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/03c_yilbasi_sahne.png')
    for _ in range(12): E(pg, "if($('story').classList.contains('on'))$('sNext').click()")
    check('Sahne bir kez oynuyor', not E(pg, "$('story').classList.contains('on')") and (E(pg, "nyTick(.1),$('story').classList.contains('on')") is False))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()
    b, pg, errs = open_page(p, init=FAKE('2027-01-10T12:00:00')); E(pg, MID); settle(pg); E(pg, CL + ";setSec('d');renderList()")
    check('8 Ocak sonrası süs yok', not E(pg, 'nyOn()') and E(pg, "document.querySelectorAll('#list .nyst').length") == 0)
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3d — son: Erol Bey fabrikayı devrediyor
    print('3d. Son: fabrika devri')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500); E(pg, MID + "S.mega=5;S.hoDone=0;S.boss=null;S.story.push(STORY.length-1)"); settle(pg)
    E(pg, CL + ";hoTick()")
    check('Megaproje bitince ad soruluyor', E(pg, "!!document.querySelector('.hoAsk')"))
    pg.fill('#hoIn', 'Uluç'); pg.click('[data-g=b]'); pg.screenshot(path=f'{OUT}/03d_ad.png'); pg.click('#hoGo')
    check('Devir sahnesi adla konuşuyor', E(pg, "$('story').classList.contains('on')") and 'Uluç' in E(pg, "$('sTx').textContent"))
    for _ in range(4): E(pg, "$('sNext').click()")
    pg.wait_for_timeout(500); pg.screenshot(path=f'{OUT}/03d_devir.png')
    for _ in range(8): E(pg, "if(epSc)$('sNext').click()")
    E(pg, "modal('Deneme','x','ok')")
    check('Sahne sırasında pencere üstüne binmiyor', E(pg, "!$('modal').classList.contains('on')&&mq.length>0")); E(pg, 'mq.length=0')
    check('Jenerik akıyor', E(pg, "!!document.querySelector('.crd')"))
    pg.wait_for_timeout(5000); pg.screenshot(path=f'{OUT}/03d_jenerik.png'); E(pg, "document.querySelector('.crs').click()"); pg.wait_for_timeout(800)
    check('Jenerik sonrası sahne', E(pg, "$('story').classList.contains('on')") and 'Pazartesi' in E(pg, "$('sT').textContent"))
    for _ in range(8): E(pg, "if(epSc)$('sNext').click()")
    pg.wait_for_timeout(300)
    check('Patron kaydediliyor ve bir kez oynuyor', E(pg, "S.hoDone===1&&S.boss.n==='Uluç'&&BNAME()==='Uluç Bey'") and (E(pg, "hoTick(),!!document.querySelector('.hoAsk')") is False))
    check('Devir tekrar izlenebiliyor', E(pg, "megaSig='';megaUI(),!!document.querySelector('[data-mega=ho]')"))
    check('Albüme anahtar fotoğrafı eklendi', E(pg, "S.alb.some(e=>e.m==='boss')"))
    E(pg, "S.boss.n='<b>x</b>';megaSig='';megaUI()")
    check('Ad güvenli gösteriliyor', E(pg, "!$('megaBox').querySelector('b b')"))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3e — patron modu: holding
    print('3e. Patron modu: Holding')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500); E(pg, MID + "S.mega=5;S.hoDone=1;S.boss={n:'Uluç',g:'b'};S.cnMax=2;S.cn=2;S.story.push(STORY.length-1)"); settle(pg)
    E(pg, CL + ";setSec('d');dSub='hq';renderList()")
    check('Holding sekmesi açılıyor', E(pg, "subOk('d','hq')&&document.querySelectorAll('#list .hqb').length===2"))
    E(pg, "S.money=hqCost(0)*50;renderList()"); m0 = E(pg, 'S.money')
    E(pg, "document.querySelector('#list [data-hq=\"0\"]').click()")
    check('Müdür atanınca şube açılıyor', E(pg, 'hqLv(0)') == 1 and E(pg, 'S.money') < m0)
    r = E(pg, 'hqRate()'); e0 = E(pg, 'S.hqEarn||0'); pg.wait_for_timeout(1500)
    check('Şube pasif gelir getiriyor', r > 0 and E(pg, 'S.hqEarn') > e0, E(pg, 'fmtM(hqRate())'))
    E(pg, "renderList()")
    check('Hedef tamam, ödül alınabiliyor', E(pg, "!document.querySelector('#list [data-hq=g]').disabled"))
    E(pg, "document.querySelector('#list [data-hq=g]').click()")
    check('Hedef ilerliyor', E(pg, 'S.hqG') == 1)
    E(pg, "S.offers=S.offers.filter(o=>o.hq==null);hqOrder()")
    check('Şube siparişi geliyor', E(pg, "(()=>{const f=S.offers.find(o=>o.hq===0);return !!f&&f.pm>=1.4})()"))
    pg.wait_for_timeout(1200); E(pg, CL + ";$('bubble').classList.remove('on');setSec('d');dSub='hq';renderList();document.querySelector('#list .hqh').scrollIntoView({block:'start'})"); pg.wait_for_timeout(400); pg.screenshot(path=f'{OUT}/03e_holding.png')
    E(pg, "S.last=Date.now()-3600e3;save()")
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3f — haftalık meydan okuma
    print('3f. Haftalık meydan okuma')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500); E(pg, MID); settle(pg)
    E(pg, "S.wk=null;wkTick(2)")
    check('Haftalık kart kapalı başlıyor, dokununca açılıyor', E(pg, "$('wkBox').querySelectorAll('.wkt').length===0&&($('wkBox').querySelector('[data-wkh]').click(),true)&&$('wkBox').querySelectorAll('.wkt').length===3"))
    check('Haftalık kart Siparişler\'de görünüyor', E(pg, "$('wkBox').style.display!=='none'&&$('wkBox').querySelectorAll('.wkt').length===3"))
    check('Görevler herkese aynı (aynı hafta = aynı görevler)', E(pg, "JSON.stringify(wkTasks())===JSON.stringify(wkTasks())") and E(pg, "wkNo()") > 2900)
    check('Sandık görevler bitmeden kapalı', E(pg, "$('wkBox').querySelector('[data-wk]').disabled"))
    E(pg, "[0,1,2].forEach(j=>{const x=wkT(j);S[x.k]=(S.wk.b[x.k]||0)+wkN(x)+1});wkAcc=1;wkTick(1)")
    check('Görevler tamamlanıyor', E(pg, "S.wk.got.every(Boolean)"))
    m0 = E(pg, 'S.money'); E(pg, CL + ";$('wkBox').querySelector('[data-wk]').click()")
    check('Sandık nakit ve süs veriyor', E(pg, 'S.money') > m0 and E(pg, '(S.wdeco||[]).length') == 1 and E(pg, 'S.wk.open') == 1)
    pg.wait_for_timeout(1500); E(pg, CL + ";$('bubble').classList.remove('on');setSec('o');wkSig='';wkUI();$('wkBox').scrollIntoView({block:'start'})"); pg.wait_for_timeout(400); E(pg, CL); pg.screenshot(path=f'{OUT}/03f_haftalik.png')
    E(pg, "S.wk.k=1;wkTick(2)")
    check('Yeni haftada görevler yenileniyor', E(pg, "S.wk.k===wkNo()&&!S.wk.open&&!S.wk.got.some(Boolean)"))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3g — koleksiyon albümü
    print('3g. Koleksiyon albümü')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500); E(pg, MID + "S.ach=[0,1,2,3];"); settle(pg)
    E(pg, CL + ";tab='a';aSub='col';renderList()")
    check('Koleksiyon sekmesi 4 bölüm gösteriyor', E(pg, "document.querySelectorAll('#list .cols').length") == 4)
    check('Eksik parçada ipucu var', E(pg, "!!document.querySelector('#list .coli:not(.ok) small')"))
    E(pg, "S.ach=ACH.map((_,i)=>i);renderList()"); m0 = E(pg, 'S.money')
    E(pg, "document.querySelector('#list [data-colr=ach]').click()")
    check('Bölüm tamamlanınca ödül alınıyor', E(pg, 'S.money') > m0 and E(pg, 'S.colR.ach') == 1 and E(pg, "!document.querySelector('#list [data-colr=ach]')"))
    E(pg, "S.colP=0;renderList()")
    pct = E(pg, 'colPct(colSecs())*100')
    if pct >= 25:
        E(pg, "document.querySelector('#list [data-colp]').click()")
    check('Yüzde ödülü (%25) alınabiliyor', pct < 25 or E(pg, 'S.colP') == 25, f'%{int(pct)}')
    pg.wait_for_timeout(1200); E(pg, CL + ";$('bubble').classList.remove('on');setSec('m');document.querySelector('.tabs button[data-tab=a]').click();aSub='col';renderList();document.querySelector('#list .colh').scrollIntoView({block:'start'})"); pg.wait_for_timeout(400); E(pg, CL)
    pg.screenshot(path=f'{OUT}/03g_koleksiyon.png')
    E(pg, "colSecs=()=>[{k:'x',ic:'',t:'x',it:[{ok:true,n:'a',h:'',ic:''}]}];S.colP=75;renderList();document.querySelector('#list [data-colp]').click()")
    check('%100 olunca özel sahne ve altın çerçeve', E(pg, "S.colGold===1&&$('story').classList.contains('on')"))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3h — efsane olarak baştan başla
    print('3h. Baştan başla (efsane)')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500)
    E(pg, MID + "S.mega=5;S.hoDone=1;S.boss={n:'Uluç',g:'b'};S.cn=2;S.cnMax=2;S.hq={0:3,1:2};S.order=null;S.ach=[0,1,2,3,4,5,6,7,8,9];S.deco=[0,1];S.wdeco=[3];S.colP=25;S.tdone=6;"); settle(pg)
    E(pg, "setSec('d');dSub='hq';renderList()")
    pct0 = E(pg, 'colPct(colSecs())'); r0 = E(pg, 'achMul()/3**S.cn')
    check('Kart Holding sekmesinde', E(pg, "!!document.querySelector('#list [data-leg=go]')"))
    pg.wait_for_timeout(1200); E(pg, CL + ";$('bubble').classList.remove('on');document.querySelector('#list .legc').scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/03h_efsane.png')
    E(pg, "S.order=null;renderList();document.querySelector('#list [data-leg=go]').click()")
    check('İlk dokunuş sıfırlamıyor, onay istiyor', E(pg, "$('gm').classList.contains('on')&&!S.leg"))
    E(pg, "$('gmY').click()"); check('İkinci onay gerekiyor', E(pg, "!S.leg&&legArmed()"))
    E(pg, "S.order=null;renderList();document.querySelector('#list [data-leg=go]').click()")
    pg.wait_for_timeout(8000)
    st = E(pg, "JSON.stringify([S.leg,S.cn||0,S.hoDone||0,S.hq||0,S.lv.reduce((a,b)=>a+b,0),S.emp.some(Boolean),S.mega||0,S.story.length])")
    check('Yeniden açılınca ilerleme sıfır, eski kayıt geri gelmiyor', st.startswith('[1,0,0,0,0,false,0,0'), st)
    check('Koleksiyon aynen duruyor', abs(E(pg, 'colPct(colSecs())') - pct0) < 1e-9 and E(pg, 'S.ach.length>=10&&S.deco.length===2&&S.wdeco.length===1&&S.colP===25'), f"{pct0:.3f} -> {E(pg, 'colPct(colSecs())'):.3f}")
    check('Üretim çarpanı ×2', E(pg, "(()=>{const a=achMul(),l=S.leg;S.leg=0;const b=achMul();S.leg=l;return a/b})()") == 2)
    check('Yıldız başlıkta', 'Efsane ★' in E(pg, "$('legS').textContent"))
    pg.screenshot(path=f'{OUT}/03h_yeni.png'); settle(pg)
    E(pg, "setSec('d');renderList();document.querySelector('[data-buy=\"0\"]').click()"); pg.wait_for_timeout(800)
    check('Yeni oyun oynanıyor', E(pg, 'S.lv[0]') >= 1)
    check('Haftalık ilerleme taşınıyor, kazanç hedefi küçülüyor', E(pg, "(()=>{S.wk={k:wkNo(),b:{done:2,earned:1e9},inc:1e6,T:[1,10,20],got:[0,0,0],open:0};S.done=7;S.earned=2e9;const n=fresh();wkCarry(n);return n.wk.b.done===-5&&n.wk.inc===50&&Math.abs(n.wk.b.earned+5e4)<1})()"))
    check('Holding kapalı', not E(pg, "subOk('d','hq')"))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 3i — günlük hediye takvimi ve fısıltı
    print('3i. Günlük hediye ve fısıltı')
    b, pg, errs = open_page(p); pg.wait_for_timeout(4500); E(pg, MID); settle(pg)
    check('Bugün alındıysa takvim çıkmıyor', E(pg, "!giftDue()&&!document.querySelector('.gfm')"))
    E(pg, CL + ";$('bubble').classList.remove('on');S.dy={d:'2026-1-1',s:2};giftTick()")
    check('Kaçan günlerden sonra kaldığı yerden devam', E(pg, "!!document.querySelector('.gfm')&&document.querySelectorAll('.gfb.got').length===2"))
    pg.wait_for_timeout(500); pg.screenshot(path=f'{OUT}/03i_takvim.png'); m0 = E(pg, 'S.money'); E(pg, 'S.bt=0')
    E(pg, "document.querySelector('[data-gift=open]').click()")
    check('3. kutu nakit ve ×2 veriyor', E(pg, 'S.money') > m0 and E(pg, 'S.bt>100&&S.dy.s===3'))
    E(pg, "document.querySelector('[data-gift=ok]').click()")
    check('Takvim kapanıyor, aynı gün tekrar çıkmıyor', E(pg, "giftTick(),!document.querySelector('.gfm')&&!giftOn"))
    E(pg, CL + ";$('bubble').classList.remove('on');S.dy={d:'2026-1-1',s:6};giftShow();document.querySelector('[data-gift=open]').click()")
    check('7. kutuda Erol Bey konuşuyor', E(pg, "document.querySelector('.gfm').textContent.includes('Erol Bey')&&S.dy.s===7"))
    pg.screenshot(path=f'{OUT}/03i_yedinci.png')
    E(pg, "document.querySelector('[data-gift=ok]').click();S.dy.d='2026-1-1';giftShow()")
    check('8. günde yeni tur başlıyor', E(pg, "document.querySelectorAll('.gfb.got').length") == 0)
    E(pg, "document.querySelector('[data-gift=open]').click();document.querySelector('[data-gift=ok]').click()")
    E(pg, CL + ";$('game').classList.add('on');$('grid').style.display='none';$('negBox').hidden=false;negStart(1,()=>{});$('negBox').querySelector('[data-n=tip]').click()")
    pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/03i_fisilti.png')
    check('Fısıltı bir kez', E(pg, "!!document.querySelector('.ntip')&&!$('negBox').querySelector('[data-n=tip]')"))
    bad = E(pg, """(()=>{let bad=0;for(let q=0;q<400;q++){negStart(1,()=>{});const k0=negTip().p,m=k0.match(/Fiyatı (\\d+) kez/);if(m){for(let i=0;i<+m[1];i++){const pt=neg.pat;negAct('up');if(neg.pat<pt)bad++;}const pt=neg.pat;negAct('up');if(neg.pat>=pt)bad++;}else if(k0.includes('ortada')){const a=neg.f.pm;negAct('up');if(!(neg.f.pm>a&&neg.pat>0))bad++;}}return bad})()""")
    check('Gülgün Hanım\'ın fiyat ipucu hep doğru (400 masa)', bad == 0, f'{bad} hata')
    E(pg, "$('reset').click();$('reset').click()")
    check('Sıfırladıktan sonra ilk istasyon alınabiliyor', E(pg, 'S.lv[0]===0&&S.money>=cost(0,1)'))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 4 — yedekleme
    print('4. Yedekleme')
    b, pg, errs = open_page(p); E(pg, MID + "S.life=5e6;S.intro={};S.bkLast=Date.now()-8*864e5;save()")
    for _ in range(8):
        pg.wait_for_timeout(700); E(pg, "mq.length=0;$('modal').classList.remove('on');$('story').classList.remove('on');stOn=null")
        if E(pg, "$('gm').classList.contains('on')"): break
    check('Haftalık Gülgün yedek hatırlatması', E(pg, "$('gm').classList.contains('on')") and 'Yedek' in E(pg, "$('gmT').textContent"))
    try:
        with pg.expect_download(timeout=5000) as d: pg.click('#gmY')
        txt = open(d.value.path()).read(); check('Yedek dosyası iniyor', len(txt) > 100, d.value.suggested_filename)
    except Exception as e: check('Yedek dosyası iniyor', False, str(e)[:60])
    E(pg, 'idbSave(true)'); pg.wait_for_timeout(500); life = E(pg, 'S.life')
    pg.evaluate("localStorage.removeItem('pompaFab');sessionStorage.removeItem('pzRest')"); pg.reload(); pg.wait_for_timeout(3000)
    check('Kayıt silinince ikinci kopyadan geri geliyor', E(pg, 'S.life') >= life * .99, E(pg, 'fmtM(S.life)'))
    check('Sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

    # 5 — ekran görüntüleri (açık ve koyu tema)
    print('5. Ekran görüntüleri')
    for theme in ['light', 'dark']:
        b, pg, errs = open_page(p); E(pg, MID + f"document.documentElement.dataset.theme='{theme}';"); settle(pg)
        for s in 'doeim':
            E(pg, f"setSec('{s}')"); E(pg, 'renderList()'); settle(pg, 1); pg.evaluate('window.scrollTo(0,0)')
            pg.screenshot(path=f'{OUT}/05_{theme}_{s}.png')
        ov = pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.scrollWidth>b.clientWidth+4).map(b=>b.textContent.trim().slice(0,20))")
        check(f'Taşan buton yazısı yok ({theme})', not ov, ', '.join(ov[:4]))
        check(f'Sayfa hatası yok ({theme})', not errs, '; '.join(errs[:2])); b.close()

    # 6 — tempo botu
    if not FAST:
        print('6. Tempo botu (hızlandırılmış ~1,7 saat oyun)')
        bot = open(os.path.join(ROOT, 'tests', 'bot.js'), encoding='utf-8').read()
        init = "if(!window.__VT){let vt=0;const d0=Date.now();window.__VT={adv:ms=>{vt+=ms}};performance.now=()=>vt+1000;Date.now=()=>d0+vt;}"
        b, pg, errs = open_page(p, extra=bot, init=init, lang='en'); first = None; t0 = time.time()
        while E(pg, '__BOT.T()') < 2 * 3600:
            for t, e in E(pg, '__BOT.run(1200,1)'):
                if 'ABROAD' in e and first is None: first = t
                if 'stage' in e or 'ABROAD' in e: print(f'     {t//3600}:{t%3600//60:02d}  {e}')
            if first: break
        check('İlk ülkeye 1:15–1:50 arasında varılıyor', first and 4500 <= first <= 6600, f'{first//60 if first else "—"} dk')
        check('Botta sayfa hatası yok', not errs, '; '.join(errs[:2])); b.close()

bad = [r for r in results if not r[1]]
print(f'\n{len(results)-len(bad)}/{len(results)} test geçti.' + (' Başarısız: ' + ', '.join(r[0] for r in bad) if bad else ''))
sys.exit(1 if bad else 0)
