/* Pumpz test botu: oyunu hızlandırılmış zamanda kendi kendine oynar. Sadece testlerde yüklenir. */
window.__BOT=(()=>{const L=[];let T=0,lastSt=0,lastMap=0,lastCn=0,TAPS=1,firstT=null;
function tender(f,k){const t=tPlan(f,k);S.money-=t.cost;S.order={kind:'hotel',tt:f.tt,city:f.city,red:f.red,c:f.c,need:tNeed(f),done:0,rev:tRev(f),t:t.d,wait:t.wait,strat:k,stage:'prod',paid:t.cost};S.offers=S.offers.filter(x=>x!==f);S.acc=(S.acc||0)+1;}
function std(f){S.money-=f.cost;S.order=Object.assign({},f,{done:0,t:f.d,paid:f.cost});S.offers=S.offers.filter(x=>x!==f);S.acc=(S.acc||0)+1;}
function step(){
  if(T%10===0&&S.pile){for(let i=0;i<6;i++){if(S.pile[i]>0){S.colN=(S.colN||0)+1;}S.money+=S.pile[i];S.pile[i]=0;}}
  if(typeof epSc!=='undefined'&&epSc){epSc=null;$('story').classList.remove('on');}
  if($('gm').classList.contains('on')&&$('gmT').textContent.match(/Backup|Yedek/)){$('gmN').click();}
  for(let k=0;k<TAPS;k++){S.taps++;produce(tapPow(),true);}
  if($('bubble').classList.contains('on')){bubbleFn=null;$('bubble').classList.remove('on');}
  mq.length=0;$('modal').classList.remove('on');$('story').classList.remove('on');
  const o=S.order;if(o&&o.kind==='hotel'&&o.done>=o.need&&o.wait<=0&&o.stage!=='test'){o.stage='test';o.td=testDur();o.test=o.td;}
  let reserve=0;
  if(!S.order&&!abEl()){let best=null,need=Infinity;const r=rate()+TAPS*tapPow();
    for(const f of S.offers.slice()){if(f.kind==='hotel'&&f.op&&!f.bid){let bk='B',bv=-1;for(const k of ['A','B','C']){const v=f.ch[k]*BIDS[k][0];if(v>bv){bv=v;bk=k;}}const w0=S.tWon||0;bidOpen(f,bk);L.push([T,'bid '+f.tt+' '+bk+' ch'+f.ch[bk]+' '+((S.tWon||0)>w0?'WON':'lost')]);}}
    for(const f of S.offers){if(f.kind==='hotel'&&!(f.op&&!f.bid)){if(f.tt==='dc')f.red=true;for(const k of ['B','A']){const p=tPlan(f,k);if(p.est>p.d)continue;need=Math.min(need,p.cost);if(S.money>=p.cost){const sc=p.net/p.est*1.3;if(!best||sc>best.sc)best={f,k,sc};}}}
      else{calcOffer(f);if(!S.prod[f.p])continue;const est=f.need/Math.max(r,.001);if(est>f.d)continue;need=Math.min(need,f.cost);if(S.money<f.cost)continue;const sc=(f.rev-f.cost)/est;if(!best||sc>best.sc)best={f,sc};}}
    if(best){if(best.k){tender(best.f,best.k);L.push([T,'tender '+best.f.tt+' '+best.k]);}else std(best.f);}else if(need<Infinity)reserve=need;}
  for(let g=0;g<60;g++){let c=null;
    DEPTS.forEach((_,i)=>{if(i>0&&S.lv[i-1]===0&&S.lv[i]===0)return;const x=cost(i,1);if(!c||x<c.x)c={x,a:()=>{S.lv[i]++;S.lb++;S.ug=1;}};});
    PRODUCTS.forEach((p,i)=>{if(S.prod[i]||(i>0&&!S.prod[i-1])||!has('prod'))return;if(!c||p.c<c.x)c={x:p.c,a:()=>{S.prod[i]=true;}};});
    if(has('staff'))EMPS.forEach((e,i)=>{if(S.emp[i])return;if(!c||e.c<c.x)c={x:e.c,a:()=>{S.emp[i]=true;}};});
    ['hr','log','pur'].forEach(k=>{if(!offOn(k)||offLv(k)>=20)return;const x=offCost(k);if(!c||x<c.x)c={x,a:()=>{if(!S.off)S.off={};S.off[k]=offLv(k)+1;}};});
    EMPS.forEach((e,i)=>{if(!S.emp[i]||!offOn('hr')||!trnable(i)||trnLv(i)>=5)return;const x=trnCost(i);if(!c||x<c.x)c={x,a:()=>{if(!S.trn)S.trn={};S.trn[i]=trnLv(i)+1;}};});
    if(!c||S.money-c.x<reserve)break;S.money-=c.x;c.a();}
  if(has('ipo')){rivInit();for(const r of rivAct()){const own=S.rown[r.t]||0;if(own>=.51){const c=premium(r);if(S.money-reserve>c){acquire(r,c);L.push([T,'ACQUIRE '+r.t+' for '+fmtM(c)]);}}else{const c=.1*rivVal(r);if(S.money-reserve>c*2){S.money-=c;S.rown[r.t]=Math.min(.51,own+.1);}}}}
  if(S.emp[4]){const R=rdInit();if(!R.cur){for(const k of ['u','t','i']){const j=R.d[k]||0;if(j<5&&S.money-reserve>rdCost(k,j)){rdStart(k);L.push([T,'RD '+k+j]);break;}}}}
  if(certOn()&&!S.certCur&&(S.cert||0)<5&&S.money-reserve>CERT[S.cert||0][2]){certStart();L.push([T,'CERT '+(S.cert||0)]);}
  if(abOK()&&!(window.__NOAB&&(S.cn||0)>=window.__NOAB)){$('abB').click();if(gmOk)$('gmY').click();}
  if(bchoice){const bb=document.querySelector('#bch button');if(bb)bb.click();}
  if(S.gq&&S.gq.ok&&$('gqB'))$('gqB').click();if($('gvis').classList.contains('on')&&!$('gvis').dataset.r)$('gvis').click();$('gm').classList.remove('on');
  const st=stageIdx(),m=(S.map||[]).length,cn=S.cn||0;
  if(cn!==lastCn){L.push([T,'ABROAD -> country '+cn+' mul '+achMul().toFixed(1)]);lastCn=cn;lastSt=0;lastMap=0;}
  if(st!==lastSt){L.push([T,'stage '+st+' '+STAGES[st][1]]);lastSt=st;}
  if(m!==lastMap){L.push([T,'regions '+m]);lastMap=m;}
}
return {run(n,taps){TAPS=taps;for(let i=0;i<n;i++){__VT.adv(1000);tick();step();T++;if(T%1800===0)L.push([T,'snap rate '+fmt(rate())+' money '+fmtM(S.money)+' lv '+S.lv.join(',')+' emp '+S.emp.filter(Boolean).length+' prod '+S.prod.filter(Boolean).length]);}const out=L.splice(0);return out;},T:()=>T,ep:()=>[S.ep,S.epI,S.inv,S.cn]};})();
