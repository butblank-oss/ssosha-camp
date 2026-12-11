/* 캠핑수첩: 때찌·때꾸와 갈 캠핑장 후보 (GitHub Pages 판)
 * 데이터 원본: camps.json (캠핑장 id는 고정값) · 사진: photos.json (Actions가 고캠핑에서 받아요)
 * 저장: 이 브라우저(localStorage) + 로그인하면 Supabase camp_note 표에 공유 */
"use strict";
/* 2D 정보 그림 아이콘 (맬리 기준: 선 없는 단색 면 · asset 색 · 같은 색 2단계) */
const ICONS={"all": "<rect x=\"3\" y=\"3\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#3182F6\"/><rect x=\"18\" y=\"3\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#3182F6\" fill-opacity=\".42\"/><rect x=\"3\" y=\"18\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#3182F6\" fill-opacity=\".42\"/><rect x=\"18\" y=\"18\" width=\"11\" height=\"11\" rx=\"3\" fill=\"#1B64DA\"/>", "city": "<rect x=\"3\" y=\"12\" width=\"11\" height=\"17\" rx=\"2\" fill=\"#3182F6\" fill-opacity=\".42\"/><rect x=\"12\" y=\"4\" width=\"17\" height=\"25\" rx=\"2\" fill=\"#3182F6\"/><rect x=\"16\" y=\"9\" width=\"3\" height=\"3\" rx=\"1\" fill=\"#fff\"/><rect x=\"22\" y=\"9\" width=\"3\" height=\"3\" rx=\"1\" fill=\"#fff\"/><rect x=\"16\" y=\"15\" width=\"3\" height=\"3\" rx=\"1\" fill=\"#fff\"/><rect x=\"22\" y=\"15\" width=\"3\" height=\"3\" rx=\"1\" fill=\"#fff\"/><rect x=\"18\" y=\"22\" width=\"5\" height=\"7\" rx=\"1\" fill=\"#1B64DA\"/>", "near": "<circle cx=\"24\" cy=\"9\" r=\"4.5\" fill=\"#FFC342\"/><path d=\"M1 25C7 14 15 14 21 21c3-3 7-4 10-1v9H1z\" fill=\"#03B26C\" fill-opacity=\".42\"/><path d=\"M1 29c6-7 17-9 30-3v3z\" fill=\"#03B26C\"/>", "west": "<path d=\"M2 12c3-3 6-3 9 0s6 3 9 0 7-3 10 0v6c-3-3-7-3-10 0s-6 3-9 0-6-3-9 0z\" fill=\"#3182F6\" fill-opacity=\".42\"/><path d=\"M2 21c3-3 6-3 9 0s6 3 9 0 7-3 10 0v8H2z\" fill=\"#3182F6\"/>", "east": "<path d=\"M1 28 11 11l6 9 5-7 9 15z\" fill=\"#03B26C\" fill-opacity=\".42\"/><path d=\"M4 28 14 14l10 14z\" fill=\"#03B26C\"/>", "cc": "<path d=\"M2 20C7 7 13 9 17 15c4-6 9-6 13 5z\" fill=\"#03B26C\" fill-opacity=\".42\"/><ellipse cx=\"16\" cy=\"22.5\" rx=\"14\" ry=\"6.5\" fill=\"#3182F6\"/>", "dog": "<ellipse cx=\"16\" cy=\"17\" rx=\"9.5\" ry=\"10\" fill=\"#FFC342\"/><path d=\"M7.5 6C4 6.5 2.5 11 3.5 17c.6 2.5 3 3 4.5.5l1.5-9z\" fill=\"#F5A100\"/><path d=\"M24.5 6c3.5.5 5 5 4 11-.6 2.5-3 3-4.5.5l-1.5-9z\" fill=\"#F5A100\"/><circle cx=\"12.5\" cy=\"16\" r=\"1.6\" fill=\"#F5A100\"/><circle cx=\"19.5\" cy=\"16\" r=\"1.6\" fill=\"#F5A100\"/><ellipse cx=\"16\" cy=\"21\" rx=\"2.6\" ry=\"2\" fill=\"#F5A100\"/>", "fire": "<path d=\"M16 2c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-8 5-10 0 3 1 5 3 6 0-5 1-9 1-13z\" fill=\"#F5A100\"/><path d=\"M16 15c1 3 5 5 5 8.5a5 5 0 0 1-10 0c0-3 2-4 3-6 1 1 1.5 2 2 3z\" fill=\"#FFC342\"/>", "power": "<path d=\"M19 2 6 18h8l-2 12 14-17h-8l2-11z\" fill=\"#FFC342\"/><path d=\"M14 18h-1l-1 12 6-7z\" fill=\"#F5A100\"/>", "car": "<path d=\"M5 15l3-7h16l3 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z\" fill=\"#3182F6\"/><path d=\"M10 10.5h12l2 4.5H8z\" fill=\"#E8F3FF\"/><circle cx=\"9\" cy=\"25\" r=\"3.2\" fill=\"#1B64DA\"/><circle cx=\"23\" cy=\"25\" r=\"3.2\" fill=\"#1B64DA\"/>", "fence": "<rect x=\"2\" y=\"11\" width=\"28\" height=\"3.5\" rx=\"1.5\" fill=\"#F5A100\" fill-opacity=\".42\"/><rect x=\"2\" y=\"20\" width=\"28\" height=\"3.5\" rx=\"1.5\" fill=\"#F5A100\" fill-opacity=\".42\"/><path d=\"M4 9l2.5-4L9 9v19H4zM13.5 9 16 5l2.5 4v19h-5zM23 9l2.5-4L28 9v19h-5z\" fill=\"#F5A100\"/>", "heater": "<rect x=\"6\" y=\"3\" width=\"20\" height=\"23\" rx=\"5\" fill=\"#F04452\" fill-opacity=\".42\"/><rect x=\"10\" y=\"8\" width=\"12\" height=\"2.5\" rx=\"1.25\" fill=\"#F04452\"/><rect x=\"10\" y=\"13\" width=\"12\" height=\"2.5\" rx=\"1.25\" fill=\"#F04452\"/><rect x=\"10\" y=\"18\" width=\"12\" height=\"2.5\" rx=\"1.25\" fill=\"#F04452\"/><rect x=\"8\" y=\"25\" width=\"5\" height=\"4\" rx=\"1.5\" fill=\"#F04452\"/><rect x=\"19\" y=\"25\" width=\"5\" height=\"4\" rx=\"1.5\" fill=\"#F04452\"/>", "sun": "<circle cx=\"16\" cy=\"16\" r=\"7\" fill=\"#FFC342\"/><circle cx=\"28.0\" cy=\"16.0\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"4.0\" cy=\"16.0\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"16.0\" cy=\"28.0\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"16.0\" cy=\"4.0\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"24.5\" cy=\"24.5\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"7.5\" cy=\"24.5\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"24.5\" cy=\"7.5\" r=\"2\" fill=\"#F5A100\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"2\" fill=\"#F5A100\"/>", "clock": "<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#3182F6\"/><rect x=\"14.8\" y=\"8\" width=\"2.5\" height=\"9.5\" rx=\"1.25\" fill=\"#fff\"/><rect x=\"14.8\" y=\"15\" width=\"8\" height=\"2.5\" rx=\"1.25\" fill=\"#fff\"/>", "check": "<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#03B26C\"/><path d=\"M9 16.5l2.2-2.2 3.3 3.3 7.3-7.3L24 12.5l-9.5 9.5z\" fill=\"#fff\"/>", "thumb": "<rect x=\"3\" y=\"14\" width=\"6\" height=\"14\" rx=\"1.5\" fill=\"#1B64DA\"/><path d=\"M11 28V14l5-10c2 0 3.5 1.5 3 4l-1 4h7a3 3 0 0 1 3 3.4l-1.4 9A3 3 0 0 1 23.6 28z\" fill=\"#3182F6\"/>", "tent": "<path d=\"M16 4 3 27h26z\" fill=\"#03B26C\"/><path d=\"M16 13l-5.5 14h11z\" fill=\"#03B26C\" fill-opacity=\".42\"/>", "leaf": "<path d=\"M27 4C13 4 5 11 5 21c0 2 .4 4 1 6 2-6 7-11 14-14-5 4-9 9-11 15 9 1 18-6 18-24z\" fill=\"#03B26C\"/>", "pin": "<path d=\"M16 2a10 10 0 0 0-10 10c0 7 10 18 10 18s10-11 10-18A10 10 0 0 0 16 2z\" fill=\"#F04452\"/><circle cx=\"16\" cy=\"12\" r=\"4\" fill=\"#fff\"/>", "ruler": "<rect x=\"2\" y=\"10\" width=\"28\" height=\"12\" rx=\"2.5\" fill=\"#3182F6\"/><rect x=\"7\" y=\"10\" width=\"2\" height=\"5\" rx=\"1\" fill=\"#fff\"/><rect x=\"12\" y=\"10\" width=\"2\" height=\"7\" rx=\"1\" fill=\"#fff\"/><rect x=\"17\" y=\"10\" width=\"2\" height=\"5\" rx=\"1\" fill=\"#fff\"/><rect x=\"22\" y=\"10\" width=\"2\" height=\"7\" rx=\"1\" fill=\"#fff\"/>", "moon": "<path d=\"M19 3a13 13 0 1 0 10 21A11 11 0 0 1 19 3z\" fill=\"#1B64DA\"/><circle cx=\"25\" cy=\"8\" r=\"2\" fill=\"#FFC342\"/>", "pan": "<rect x=\"21\" y=\"15\" width=\"10\" height=\"4\" rx=\"2\" fill=\"#B0B8C1\"/><circle cx=\"13\" cy=\"17\" r=\"10.5\" fill=\"#B0B8C1\"/><circle cx=\"13\" cy=\"17\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"13\" cy=\"17\" r=\"3\" fill=\"#FFC342\"/>", "toilet": "<circle cx=\"10\" cy=\"6.5\" r=\"3.2\" fill=\"#3182F6\"/><rect x=\"6.5\" y=\"11\" width=\"7\" height=\"17\" rx=\"3\" fill=\"#3182F6\"/><circle cx=\"22\" cy=\"6.5\" r=\"3.2\" fill=\"#3182F6\" fill-opacity=\".42\"/><path d=\"M22 11c3 0 4 1 5 4l2 9h-14l2-9c1-3 2-4 5-4z\" fill=\"#3182F6\" fill-opacity=\".42\"/>"};
/* 이모지로 부르면 같은 그림으로 바꿔요 */
const ICO={"🐶":"dog","🔥":"fire","⚡":"power","🚗":"car","🐾":"fence","🌡️":"heater","☀️":"sun","🚶":"car","📐":"ruler","🌙":"moon","🏕️":"tent","🍳":"pan","🚻":"toilet"};
const NEED_ICO={stay:"tent",day:"sun",noji:"leaf",m40:"pin",h1:"clock",dogday:"dog",fire:"fire",clean:"thumb",heat:"heater",w11:"power",fence:"fence",ok:"check"};
const ic=(n,cls="")=>ICONS[n]?`<svg class="ic3 ${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`:"";
const noEmoji=t=>String(t).replace(/^[^0-9A-Za-z가-힣]+\s*/,"");
let R={},D=[],PICKS=[],DROP=[],CALLS=[],GC={camps:{}},NEAR=[];
const byId=id=>D.find(d=>d.id===id);
const stayOk=d=>!d.noji&&d.stay!==false;
const dayOk=d=>d.noji||(d.daySt?d.daySt==="ok":(d.day||[]).length>0);
const NEEDS=[["stay","🏕️ 1박 가능",stayOk],["day","☀️ 당일 가능",dayOk],["noji","🌿 무료·노지",d=>!!d.noji],["m40","📍 40분 이내",d=>mins(d)&&mins(d)<=40],["h1","🚗 1시간 이내",d=>mins(d)&&mins(d)<=60],["dogday","🐶 반려견 OK",d=>dogOk(d)],["fire","🔥 장작 OK",d=>d.fire==="ok"],["clean","👍 후기 주의 빼기",d=>!d.rv||!["bad","warn"].includes(d.rv.lv)],["heat","🌡️ 난로 대여",d=>d.heat&&d.heat.st==="ok"],["w11","⚡ 1100W 이상",d=>d.w11],["fence","🐾 펜스",d=>d.fence]];
const RVL={bad:["🚩","후기 주의"],warn:["⚠️","참고할 단점"],mild:["💬","사소한 단점"],ok:["👍","후기 깨끗"]};
const CREDIT="사진: 고캠핑(한국관광공사)";const NCREDIT="사진: 네이버(캠핑장 제공)";let NPHOTO={};
function photoOf(d){const g=gco(d);if(g&&g.img)return {img:g.img,credit:CREDIT};const n=NPHOTO[d.id];if(n&&n.imgs&&n.imgs.length)return {img:n.imgs[0],credit:NCREDIT};return null}

/* 기록: {saved:[id], calls:[번호], notes:{id:글}, added:[캠핑장]} 하나로 모아 저장해요 */
const KEY="camp_note";
const local={get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let saved=new Set(),checked=new Set(),notes={},added=[],ratings={},edits={},picks=null,DEFAULT_PICKS=[];
function loadState(s){s=s||{};saved=new Set(s.saved||[]);checked=new Set(s.calls||[]);notes={...(s.notes||{})};ratings={...(s.ratings||{})};edits={...(s.edits||{})};picks=Array.isArray(s.picks)?new Set(s.picks):null;added=(s.added||[]).filter(a=>a&&a.id&&a.n)}
const snapshot=()=>({saved:[...saved],calls:[...checked].sort((a,b)=>a-b),notes,added,ratings,...(Object.keys(edits).length?{edits}:{}),...(picks?{picks:[...picks]}:{})});
const hasData=s=>!!(s&&((s.saved||[]).length||(s.calls||[]).length||Object.keys(s.notes||{}).length||(s.added||[]).length||Object.keys(s.ratings||{}).length||Object.keys(s.edits||{}).length||(s.picks||[]).length));
const same=(a,b)=>JSON.stringify(norm(a))===JSON.stringify(norm(b));
function norm(s){s=s||{};const n=s.notes||{};return {saved:[...(s.saved||[])].sort(),calls:[...(s.calls||[])].sort((a,b)=>a-b),notes:Object.keys(n).sort().map(k=>[k,n[k]]),added:[...(s.added||[])].sort((a,b)=>a.id<b.id?-1:1),ratings:Object.keys(s.ratings||{}).sort().map(k=>[k,s.ratings[k]]),edits:Object.keys(s.edits||{}).sort().map(k=>[k,s.edits[k]]),picks:[...(s.picks||[])].sort()}}
loadState(local.get(KEY,null));
let cmp=new Set();try{cmp=new Set(JSON.parse(localStorage.getItem("camp_note_cmp")||"[]"))}catch(e){}
let view="home",region="all",sort="dist",q="";const need=new Set();let animate=true;
function withEdits(d){const e=edits[d.id];if(!e)return d;const c={...d,mine:{}};
  for(const k in e){const o=e[k];if(!o||!o.st)continue;c.mine[k]=o;
    if(k==="dog2"){c.dog2=o.st;if(o.t)c.dogT=o.t;if(o.st==="ok")c.fit="ok"}
    else if(k==="fire"){c.fire=o.st;if(o.t)c.fireT=o.t}
    else if(k==="w"){c.wst=o.st;c.w=o.st==="no"?"":(o.t||c.w||"전기 있음");const n=+((o.t||"").match(/(\d{3,4})\s*w/i)||[])[1];if(n)c.w11=n>=1100}
    else if(k==="sz"){c.szSt=o.st;if(o.t)c.sz=o.t}
    else if(k==="mt"){c.mtSt=o.st;if(o.t)c.mt=o.t}
    else if(k==="ppl"){c.pplSt=o.st;if(o.t)c.pplT=o.t}
    else if(k==="guest"){c.guestSt=o.st;if(o.t)c.guestT=o.t}
    else if(k==="fence"){c.fenceSt=o.st;c.fence=o.st==="ok";if(o.t)c.fenceT=o.t}
    else if(k==="day"){c.daySt=o.st;if(o.t)c.dayT=o.t}
    else if(k==="auto"){c.auto=o.st==="ok"?true:o.st==="check"?"check":false;if(o.t)c.autoT=o.t}
    else if(k==="heat"){c.heat={st:o.st,t:o.t||(c.heat&&c.heat.t)||""}}
    else if(["tarp","cook","dog","toilet","park"].includes(k)){c.nj={...(c.nj||{})};if(k==="toilet"){c.nj.toiletSt=o.st;if(o.t)c.nj.toilet=o.t}else if(k==="park"){c.nj.parkSt=o.st;c.nj.park={st:o.st,t:o.t||(typeof c.nj.park==="string"?c.nj.park:(c.nj.park&&c.nj.park.t)||"")}}else c.nj[k]={st:o.st,t:o.t||(c.nj[k]&&c.nj[k].t)||""}}}
  return c}
function all(){return D.map(withEdits).concat(added.map(a=>({...a,user:true})),NEAR)}
/* 고캠핑 정보: 우리 후보는 id로, 주변 추천은 그 자체로 */
const gco=d=>d.g||GC.camps[d.id]||null;
const dist=d=>d.min?`약 ${hm(d.min)}`:d.km?`직선 ${d.km}km`:"거리 미입력";
function regionOf(a){
  if(/인천/.test(a))return "west";
  if(/충청|충북|충남|세종|대전/.test(a))return "cc";
  if(/서울|안양|의왕|군포|과천|광명|부천|시흥/.test(a))return "city";
  if(/안산|화성|평택|오산|수원|안성/.test(a))return "near";
  return "east";
}
function nearCamp(g){
  return {id:"gc"+g.gc,n:g.name,a:g.addr,r:regionOf(g.addr),km:g.km,p:0,min:0,near:true,g,gc:g.gc,
    fit:"check",dog2:"check",dogT:`고캠핑: 반려동물 ${g.pet}`,fire:"ok",fireT:"고캠핑: 개별 화로대",
    auto:/자동차야영장/.test(g.type)?true:"check",autoT:/자동차야영장/.test(g.type)?"고캠핑: 자동차야영장":"고캠핑 정보로는 차 옆 주차인지 알 수 없어요",
    w:g.sbrs.includes("전기")?"전기 있음 (W는 문의)":"",ask:"무게·마리 수, 때찌 짖음 괜찮은지",sc:"field"};
}

function seed(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>((h=Math.imul(h^h>>>15,2246822507)^Math.imul(h^h>>>13,3266489909))>>>0)/4294967296}
const SKY={day:["#7fc0ff","#e3f2ff","#fff7c2","#7fbf86","#3d7f58"],sunset:["#ff8a5c","#ffd59e","#fff2c9","#9c6178","#4b3557"],dusk:["#3a4b8c","#f3a17a","#ffe3b8","#4c4a7a","#272a4f"],night:["#0d1836","#2c3f73","#f4f1d0","#1f2b4c","#111a33"]};
function hills(r,y,amp){let d=`M0 260L0 ${(y+amp*(r()-.5)).toFixed(1)}`;for(let x=0;x<400;x+=100)d+=`Q${x+50} ${(y-amp*r()).toFixed(1)} ${x+100} ${(y+amp*(r()-.5)).toFixed(1)}`;return d+"L400 260Z"}
function thumb(d,uid){
  const ph=photoOf(d);
  if(ph)return `<img src="${esc(ph.img)}" alt="" loading="${uid==="h"||uid==="b"?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer" onerror="window.__noimg(this)" data-id="${esc(d.id)}" data-u="${uid}"><span class="credit">${ph.credit}</span>`;
  return art(d,uid);
}
/* 사진을 못 받으면 그림 썸네일로 바꿔요 */
window.__noimg=img=>{const d=all().find(x=>x.id===img.dataset.id);const c=img.nextElementSibling;if(c&&c.classList.contains("credit"))c.remove();img.outerHTML=d?art(d,img.dataset.u):""};
/* 사진 없는 곳: 때찌·때꾸 3D 장면 그림 (산·바다·호수·들판·도시) */
function art(d,uid){
  const r=seed(d.n);const sc=d.sc||["mtn","sea","lake","field"][Math.floor(r()*4)];
  return `<img class="scene" src="img/scene-${["mtn","sea","lake","field","city"].includes(sc)?sc:"field"}.jpg" alt="" loading="${uid==="h"||uid==="b"?"eager":"lazy"}" decoding="async">`;
}
function artSvg(d,uid){
  const r=seed(d.n);const t=["day","sunset","dusk","night"][Math.floor(r()*4)];const c=SKY[t];const id=uid+d.id;const sc=d.sc||["mtn","sea","lake","field"][Math.floor(r()*4)];
  let s=`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}" stop-opacity=".9"/><stop offset="1" stop-color="${c[4]}"/></linearGradient></defs><rect width="400" height="260" fill="url(#g${id})"/>`;
  if(t==="night")for(let i=0;i<26;i++)s+=`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*120).toFixed(0)}" r="${(r()*1.4+.4).toFixed(1)}" fill="#fff" opacity="${(r()*.6+.3).toFixed(2)}"/>`;
  const sx=60+r()*280,sy=t==="day"?50+r()*30:t==="night"?45:95+r()*25;
  s+=`<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${t==="night"?16:24}" fill="${c[2]}" opacity=".95"/>`;
  if(sc==="city"){for(let x=0;x<400;x+=22+r()*14){const h=40+r()*80;s+=`<rect x="${x.toFixed(0)}" y="${(190-h).toFixed(0)}" width="${(16+r()*12).toFixed(0)}" height="${h.toFixed(0)}" fill="${c[3]}" opacity=".75"/>`}s+=`<path d="${hills(r,200,20)}" fill="${c[4]}"/>`}
  else if(sc==="sea"){s+=`<path d="${hills(r,150,40)}" fill="${c[3]}" opacity=".55"/><rect y="160" width="400" height="100" fill="url(#w${id})"/>`;for(let i=0;i<6;i++)s+=`<rect x="${(r()*360).toFixed(0)}" y="${(172+i*13).toFixed(0)}" width="${(20+r()*40).toFixed(0)}" height="2" rx="1" fill="${c[2]}" opacity=".5"/>`;s+=`<path d="M0 260L0 222Q120 206 230 220T400 214L400 260Z" fill="${c[4]}"/>`}
  else if(sc==="lake"){s+=`<path d="${hills(r,140,60)}" fill="${c[3]}" opacity=".6"/><path d="${hills(r,165,40)}" fill="${c[3]}"/><rect y="182" width="400" height="78" fill="url(#w${id})" opacity=".9"/><path d="M0 260L0 224Q140 210 260 226T400 220L400 260Z" fill="${c[4]}"/>`}
  else if(sc==="field"){s+=`<path d="${hills(r,160,30)}" fill="${c[3]}" opacity=".6"/><path d="${hills(r,195,24)}" fill="${c[4]}"/>`;for(let i=0;i<5;i++){const x=20+r()*360;s+=`<path d="M${x.toFixed(0)} 205l10-34 10 34z" fill="${c[4]}" opacity=".9"/>`}}
  else{s+=`<path d="${hills(r,120,90)}" fill="${c[3]}" opacity=".5"/><path d="${hills(r,160,70)}" fill="${c[3]}"/><path d="${hills(r,205,30)}" fill="${c[4]}"/>`}
  const tx=200+r()*100;
  s+=`<circle cx="${(tx+62).toFixed(0)}" cy="234" r="22" fill="#ffb347" opacity="${t==="day"?.15:.35}"/><path d="M${tx.toFixed(0)} 240l28-44 28 44z" fill="#f6ead6"/><path d="M${(tx+28).toFixed(0)} 240l-9 0 9-18 9 18z" fill="#c9a77a"/><path d="M${(tx+56).toFixed(0)} 240l6-12 6 12z" fill="#ff7a2e"/><path d="M${(tx+59).toFixed(0)} 240l3-7 3 7z" fill="#ffd36b"/></svg>`;
  return s;
}
const won=n=>n?"₩"+Number(n).toLocaleString("ko-KR"):"가격 미입력";
const priceLbl=d=>d.near?"요금 문의":d.noji?(d.p?won(d.p):"무료"):won(d.p);const perLbl=d=>d.near?"":d.noji?(d.p?" /일":""):" /박";
const STW={ok:"ok",check:"check",no:"no"};
const hm=m=>!m?"거리 미입력":m<60?`${m}분`:`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:""}`;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const heartSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>';
const kw=d=>d.kw||d.n.replace(/^(강화|제천|태안|하남|용인|파주|여주|가평|포천|평택|화성|대부도|안양|의왕|안산|상암|인천|고양|충주|석모도|영흥도)\s/,"");
const gcUrl=d=>{const g=d.gc||(gco(d)&&gco(d).gc);return g?`https://www.gocamping.or.kr/bsite/camp/info/read.do?c_no=${encodeURIComponent(g)}`:(d.url&&d.url.includes("gocamping")?d.url:"")};
function links(d){
  const k=encodeURIComponent(kw(d));
  const cf=d.url&&d.url.includes("camfit")?d.url:`https://camfit.co.kr/search/result?keyword=${k}`;
  const a=[["캠핏","#21a366","C",cf],gcUrl(d)?["고캠핑","#3a6fd8","G",gcUrl(d)]:null,["카페 후기","#03c75a","N",`https://search.naver.com/search.naver?where=article&query=${k}`],["지도","#03c75a","M",`https://map.naver.com/p/search/${k}`]].filter(Boolean);
  return `<nav class="links" aria-label="바로가기" style="--n:${a.length}">${a.map(([l,c,i,u])=>`<a class="lk" href="${esc(u)}" target="_blank" rel="noopener"><b style="background:${c}">${i}</b>${l}</a>`).join("")}</nav>`;
}
function pool(){
  let r=all().filter(d=>view==="saved"?saved.has(d.id):!d.near);
  if(region!=="all")r=r.filter(d=>d.r===region);
  for(const k of need){const f=NEEDS.find(n=>n[0]===k);if(f)r=r.filter(f[2])}
  if(q){const t=q.toLowerCase();r=r.filter(d=>(d.n+d.a+(R[d.r]||[""])[0]).toLowerCase().includes(t))}
  return r.sort((a,b)=>sort==="score"?(starOf(b)-starOf(a))||(a.min||999)-(b.min||999):sort==="dist"?(a.min||999)-(b.min||999)||(a.p||0)-(b.p||0):(a.p||1e9)-(b.p||1e9)||(a.min||0)-(b.min||0));
}
function summary(d){if(d.noji){const t=d.nj||{};return [d.p?"🌿 저렴한 노지":"🌿 무료 노지",t.cook?({ok:"🍳 버너 취사 가능",no:"🚫 취사 금지",check:"🍳 취사 문의"})[t.cook.st]:"",t.toilet?"🚻 화장실":"",t.dog&&t.dog.st==="ok"?"🐶 반려견 가능":""].filter(Boolean).join(" · ")}return (d.solo||view==="solo")?[(d.day||[]).length?"☀️ 당일 가능":"",dogOk(d)?"🐶 반려견 가능":"",d.fire==="ok"?"🔥 불멍 가능":d.fire==="no"?"🚫 장작 안 됨":"🔥 불멍 문의",d.auto?"🚗 오토":"🚶 차 옆 주차 아님"].filter(Boolean).join(" · "):[d.dogT?`🐶 ${d.dogT}`:"",d.fire==="ok"?"🔥 불멍":d.fire==="no"?"🚫 장작 안 됨":"🔥 문의",d.fence?"🐾 펜스":""].filter(Boolean).join(" · ")}
/* ---------- 지금 주의 · 한 줄 결론 ---------- */
function alertsOf(d){const now=new Date();const md=`${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;const ymd=now.toISOString().slice(0,10);
  return (d.alert||[]).filter(a=>a.from&&a.to?(a.from<=a.to?md>=a.from&&md<=a.to:md>=a.from||md<=a.to):a.until?ymd<=a.until:true).map(a=>a.t)}
const shortWon=p=>p<10000?`${p.toLocaleString("ko-KR")}원`:p%10000===0?`${p/10000}만`:`${(p/10000).toFixed(1).replace(/\.0$/,"")}만`;
const farDog=d=>mins(d)>40;
function dogState(d){const t=d.nj||{};if(d.noji)return t.dog&&t.dog.st||"check";if(dogOk(d))return "ok";return d.dog2==="no"?"no":"check"}
function prosOf(d){const o=[];const t=d.nj||{};const m=mins(d);const a=sizeArea(d);
  if(m&&m<=40)o.push(`${m}분 거리`);
  if(d.noji&&!d.p)o.push("무료");else if(d.p&&d.p<=40000&&!d.near)o.push(d.noji?shortWon(d.p):`평일 ${shortWon(d.p)}`);
  if(a>=64)o.push("넓은 사이트");
  const lv=(d.brv&&d.brv.lv)||(d.rv&&d.rv.lv);if(lv==="ok")o.push("후기 깨끗");
  if(d.noji){if(t.tarp&&t.tarp.st==="ok")o.push("타프 OK");if(t.cook&&t.cook.st==="ok")o.push("버너 취사")}
  else if(d.fire==="ok")o.push("장작 OK");
  if(farDog(d)&&dogState(d)==="ok")o.push("🐶 OK");
  return o.slice(0,4)}
function conOf(d,skipAlert){const a=skipAlert?[]:alertsOf(d);if(a.length)return {t:a[0],hard:true};const t=d.nj||{};
  if(d.noji){if(t.cook&&t.cook.st==="no")return {t:"타프·취사 안 됨 (돗자리 피크닉용)"};if(t.cook&&t.cook.st==="check")return {t:"타프·취사 확인 필요"}}
  if(farDog(d)&&dogState(d)==="no")return {t:"반려견 동반 안 됨"};
  const b=d.brv&&["warn","bad"].includes(d.brv.lv)?d.brv:d.rv&&["warn","bad"].includes(d.rv.lv)?d.rv:null;
  if(b){const p=String(b.s).split(/,\s*/);return {t:p[p.length-1]}}
  const ar=sizeArea(d);if(ar&&ar<36)return {t:"사이트가 좁은 편"};
  if(!d.noji&&d.fire==="no")return {t:"장작 안 됨"};
  if(farDog(d)&&dogState(d)==="check")return {t:"반려견 가능한지 확인 필요"};
  const m=mins(d);if(m>100)return {t:`멀어요 (약 ${Math.round(m/10)*10}분)`};return null}
function verdict(d,inDetail){const p=prosOf(d),c=conOf(d,inDetail);return `<span class="vd">${p.length?`<span class="vp">👍 ${esc(p.join(" · "))}</span>`:""}${c?`<span class="vc${c.hard?" hard":""}">${c.hard?"⛔":"⚠️"} ${esc(c.t)}</span>`:""}</span>`}
function rvLine(d){if(!d.rv)return notes[d.id]?`<span class="rv mild">📝 내 메모 있음</span>`:"";const[i,l]=RVL[d.rv.lv];return `<span class="rv ${d.rv.lv}">${i} ${esc(d.rv.s)}</span>`}
function kindTags(d){const t=[];if(stayOk(d))t.push(`<i class="kt stay">🏕️ 1박</i>`);if(dayOk(d))t.push(`<i class="kt day">☀️ 당일</i>`);
  if(farDog(d)){const s=dogState(d);t.push(`<i class="kt dog ${s}">🐶 ${s==="ok"?"반려견 OK":s==="no"?"반려견 불가":"반려견 ?"}</i>`)}
  if(!d.noji&&d.fire)t.push(`<i class="kt fire ${d.fire==="ok"?"ok":d.fire==="no"?"no":"check"}">🔥 ${d.fire==="ok"?"장작 OK":d.fire==="no"?"장작 불가":"장작 ?"}</i>`);
  return t.join("")}
function metaLine(d){const a=[dist(d)];const sz=(d.sz||"").match(/\d+(?:\.\d+)?\s*[x×]\s*\d+(?:\.\d+)?\s*m?/);if(sz)a.push(sz[0].replace(/\s/g,"").replace(/m?$/,"m"));
  const noTent=d.tent===false||(d.noji&&d.nj&&d.nj.tarp&&d.nj.tarp.st==="no");if(noTent)a.push("텐트 불가");
  if(d.noji)a.push("노지");else if(d.fire==="ok")a.push("장작");if(!stayOk(d)&&dayOk(d))a.push("당일만");else if(dayOk(d)&&!d.noji)a.push("당일");return a.join(" · ")}
function rowFlag(d){const al=alertsOf(d);if(al.length)return `<small class="rf no">${esc(al[0])}</small>`;
  if(farDog(d)){const s=dogState(d);return `<small class="rf ${s}">${s==="ok"?"반려견 동반 가능":s==="no"?"반려견 동반 안 됨":"반려견 동반 확인 필요"}</small>`}return ""}
function card(d){return `<button class="row" data-open="${d.id}"><span class="rph">${thumb(d,"m")}</span><span class="rm"><b>${esc(d.n)}${isPick(d)?' <i class="pk" aria-label="지쏘 픽">💚</i>':""}</b><small>${esc(metaLine(d))}</small>${rowFlag(d)}</span><span class="rr"><b>${priceLbl(d)}</b><small>${mine(d)?"내 ★ "+mine(d).star.toFixed(1):"★ "+expected(d).toFixed(1)}</small></span></button>`}
function mini(d){return `<button class="mini" data-open="${d.id}"><span class="ph">${thumb(d,"m")}</span><b>${esc(d.n)}</b><small>${starTag(d,true)} · ${dist(d)}${d.near&&d.g.pet?` · 🐶 ${esc(d.g.pet)}`:""}${d.rv?` · ${RVL[d.rv.lv][0]}`:""}</small><span class="pr">${priceLbl(d)}<small style="font-weight:400">${perLbl(d)}</small></span></button>`}
function emptyBox(t,s){return `<div class="empty"><b>${t}</b><span>${s}</span>${need.size||region!=="all"||q?'<button class="link" data-reset>조건 초기화</button>':""}</div>`}
function renderCats(){
  const regs=view==="check"?[]:Object.keys(R).filter(k=>k==="all"||all().some(d=>d.r===k&&(view==="solo"?true:view==="saved"?saved.has(d.id):!d.solo)));
  if(!regs.includes(region))region="all";
  const el=document.getElementById("cats");el.innerHTML=regs.map(k=>`<button class="cat" role="tab" data-r="${k}" aria-selected="${region===k}"><i>${ic(k)}</i>${R[k][0]}</button>`).join("");el.hidden=view==="check";
  const n=need.size+(region!=="all"?1:0);const fc=document.getElementById("fcount");fc.hidden=!n;fc.textContent=n;
}
const chip=([k,l])=>`<button class="qc" data-need="${k}" aria-pressed="${need.has(k)}">${NEED_ICO[k]?ic(NEED_ICO[k],"sm")+noEmoji(l):l}${need.has(k)?'<span class="qx" aria-hidden="true">✕</span>':""}</button>`;
function quickRow(){return `<div class="quick bleed" role="group" aria-label="필터">${NEEDS.filter(n=>!["w11","fence","heat"].includes(n[0])).map(chip).join("")}${need.size>1?'<button class="qreset" data-reset>초기화</button>':""}</div>`}
/* 정렬: 목록 제목 오른쪽 (필터와 따로) */
const SORTS=[["dist","가까운 순"],["price","저렴한 순"],["score","평점 높은 순"]];
function sortCtl(){return `<div class="sortwrap"><button class="sortbtn" type="button" data-sortmenu aria-haspopup="true" aria-expanded="false">${SORTS.find(x=>x[0]===sort)[1]}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="sortmenu" role="menu" hidden>${SORTS.map(([k,l])=>`<button type="button" role="menuitemradio" aria-checked="${sort===k}" data-sortset="${k}">${l}${sort===k?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>':""}</button>`).join("")}</div></div>`}
const addBtn=`<button class="addbtn" data-add>＋ 캠핏에서 찾은 캠핑장 직접 추가</button>`;
function render(){
  renderCats();
  const v=document.getElementById("view");const r=pool();let h="";
  paintMapToggle();paintCmpBar();
  if(mapMode&&view!=="check"){h=quickRow()+`<div class="mapwrap bleed"><div id="map" role="region" aria-label="캠핑장 지도"></div><p class="maphint" id="maphint"></p></div>`;v.innerHTML=h;animate=false;
    document.querySelectorAll("[data-go]").forEach(b=>b.setAttribute("aria-current",b.dataset.go===view?"page":"false"));drawMap(r);return}
  if(view==="home"){
    h+=quickRow();
    if(!q&&!need.size&&region==="all"){const top=r.filter(d=>stayOk(d)&&!alertsOf(d).length).sort((a,b)=>expected(b)-expected(a))[0];
      if(top)h+=`<section class="tophero"><p class="hk">지금 가기 좋은 곳</p><button class="hcard" data-open="${top.id}"><span class="hph">${thumb(top,"h")}</span><span class="hb"><b>${esc(top.n)}</b><small>${esc(metaLine(top))}</small><span class="hp"><b>${priceLbl(top)}</b>${perLbl(top)} <em>★ ${expected(top).toFixed(1)}</em></span></span></button></section>`}
    h+=`<section class="sec list"><div class="sh"><h2>${region==="all"?"모든 캠핑장":R[region][0]} <small>${r.length}곳</small></h2>${r.length>1?sortCtl():""}</div>${r.length?`<div class="rows">${r.map(card).join("")}</div>`:emptyBox("조건에 맞는 곳이 없어요","조건을 하나 풀어보세요")}</section>`;
    h+=`<section class="sec">${addBtn}</section><p class="note">거리는 호계효성아파트에서 평일 차로 걸리는 대략 시간이에요. 가격은 평일 1박 기준(예약 화면·공식 안내·후기에서 확인한 날짜를 상세에 적어뒀어요). 조건 칸을 눌러 직접 확인한 내용으로 고칠 수 있어요.</p>${creditNote()}`;
  }else if(view==="solo"){
    const pk=r.filter(isPick);
    h+=quickRow()+(pk.length?`<section class="sec" style="margin-top:8px"><div class="sh"><h2>💚 지쏘 픽</h2><span>상세에서 💚로 넣고 빼요</span></div><div class="rail bleed">${pk.map(mini).join("")}</div></section>`:"")+`<section class="sec" style="margin-top:8px"><div class="sh"><h2>둘이서 가볍게 <small>${r.length}곳</small></h2>${r.length>1?sortCtl():""}</div><p class="hint" style="margin:-6px 0 12px">둘이서 가볍게 갈 수 있는 모든 곳 · 반려견과 갈 곳은 🐶 필터, 당일만은 ☀️ 필터</p>${r.length?`<div class="rows">${r.map(card).join("")}</div>`:emptyBox("조건에 맞는 곳이 없어요","조건을 하나 풀어보세요")}</section><section class="sec">${addBtn}</section>`;
  }else if(view==="saved"){
    h+=`<section class="sec" style="margin-top:16px"><div class="sh"><h2>찜한 캠핑장</h2><span>${r.length}곳</span></div>${r.length?`<div class="rows">${r.map(card).join("")}</div>`:emptyBox("아직 찜한 곳이 없어요","사진 오른쪽 위 하트를 눌러 모아보세요")}</section>`;
  }else{
    h+=accountBox()+`<section class="sec"><div class="sh"><h2>예약 전 전화 체크리스트</h2><span>${checked.size} / ${CALLS.length}</span></div><div class="list">${CALLS.map((c,i)=>`<label class="li"><input type="checkbox" data-call="${i}" ${checked.has(i)?"checked":""}><span>${c}</span></label>`).join("")}</div></section>
    <section class="sec"><div class="sh"><h2>내가 추가한 캠핑장</h2><span>${added.length}곳</span></div>${added.length?`<div class="rows">${added.map(a=>card({...a,user:true})).join("")}</div>`:""}<div style="margin-top:12px">${addBtn}</div></section>
    <section class="sec"><div class="sh"><h2>알아봤지만 안 되는 곳</h2><span>${DROP.length}곳</span></div><div class="list">${DROP.map(({n:a,why:b})=>`<div class="li drop"><b>${a}</b><span>${b}</span></div>`).join("")}</div></section>
    <section class="sec"><div class="sh"><h2>표시 설명</h2></div><div class="legend"><span>🚩 후기 주의 (관리·소음 문제 반복)</span><span>⚠️ 참고할 단점</span><span>💬 사소한 단점</span><span>👍 후기 깨끗</span></div></section>
    <p class="note">${syncNote()}</p>`;
  }
  v.innerHTML=`<div ${animate?"data-view":""}>${h}</div>`;animate=false;
  document.querySelectorAll("[data-go]").forEach(b=>b.setAttribute("aria-current",b.dataset.go===view?"page":"false"));
  const sn=document.getElementById("savedN");sn.hidden=!saved.size;sn.textContent=saved.size;
  const bn=document.getElementById("bn");
  if(bn)bn.addEventListener("scroll",()=>{const w=bn.firstElementChild.getBoundingClientRect().width+12;document.getElementById("bnpage").textContent=`${Math.min(PICKS.length,Math.round(bn.scrollLeft/w)+1)} / ${PICKS.length}`},{passive:true});
}
/* 바텀시트 */
const sheet=document.getElementById("sheet"),scrim=document.getElementById("scrim");let lastFocus=null,sheetFor=null,sheetBack=null;
/* 고치기 창처럼 상세에서 열린 창은 닫으면 상세로 돌아가요 */
function dismissSheet(){if(sheetBack){const id=sheetBack;sheetBack=null;detail(id)}else closeSheet()}
function openSheet(title,html,forId,bare){sheetBack=null;
  if(!sheet.classList.contains("on"))lastFocus=document.activeElement;sheetFor=forId||null;
  sheet.classList.toggle("bare",!!bare);sheet.scrollTop=0;
  document.getElementById("sheetTitle").textContent=title;document.getElementById("sheetBody").innerHTML=html;
  sheet.hidden=false;requestAnimationFrame(()=>{sheet.classList.add("on");scrim.classList.add("on")});
  document.getElementById("closeSheet").focus({preventScroll:true});document.documentElement.style.overflow="hidden";
}
function closeSheet(){sheet.classList.remove("on");scrim.classList.remove("on");document.documentElement.style.overflow="";sheetFor=null;
  setTimeout(()=>{if(!sheet.classList.contains("on"))sheet.hidden=true},430);if(lastFocus)lastFocus.focus({preventScroll:true})}
const STW_T={ok:"가능",check:"확인 필요",no:"안 됨"};
/* 인원: camps.json의 ppl {base,max,add,guest,guestT}. 내가 고친 값(pplT)이 있으면 그걸 먼저 보여줘요 */
const guestSt=d=>d.guestSt||((d.ppl||{}).guest)||"check";
const guestText=d=>d.guestT||((d.ppl||{}).guestT)||({ok:"방문객 가능",no:"방문객 금지"}[(d.ppl||{}).guest]||"방문객 확인 필요");
function pplText(d){if(d.pplT)return d.pplT;const p=d.ppl||{};return [p.base?`기준 ${String(p.base).replace(/^기준\s*/,"")}`:"",p.max||"",p.add||""].filter(Boolean).join(" · ")}
function cond(icon,label,state,text,ek,d){const m=d&&d.mine&&d.mine[ek];const st=state==="ok"?"ok":state==="no"?"no":"check";
  const word=ek==="ppl"?{ok:"방문객 OK",no:"방문객 금지",check:"방문객 ?"}[st]:["sz","mt"].includes(ek)?(st==="check"?"확인 필요":""):STW_T[st];
  const inner=`<i class="ci" aria-hidden="true">${ICO[icon]?ic(ICO[icon]):icon}</i><span class="cl"><b>${label}${m?' <em class="minetag">내가 확인</em>':""}</b><small>${esc(text)}</small></span>${word?`<span class="cs ${st}">${word}</span>`:""}`;
  return ek&&d&&!d.user?`<button type="button" class="crow" data-econd="${d.id}" data-ek="${ek}" data-el="${esc(label)}" aria-label="${esc(label)} 고치기">${inner}<span class="chev" aria-hidden="true">›</span></button>`:`<div class="crow">${inner}</div>`}
function gallery(d){
  const g=gco(d);const np=NPHOTO[d.id];const useG=g&&g.imgs&&g.imgs.length>=2;const imgs=useG?g.imgs:np&&np.imgs.length?np.imgs:[];const cr=useG?CREDIT:NCREDIT;
  if(imgs.length<2)return `<div class="hero">${thumb(d,"h")}</div>`;
  return `<div class="hero gal"><div class="galrow" id="gal">${imgs.map((u,i)=>`<img src="${esc(u)}" alt="" loading="${i?"lazy":"eager"}" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`).join("")}</div><span class="credit">${cr}</span><span class="galn" id="galn">1 / ${imgs.length}</span></div>`;
}
/* 우리 정보와 고캠핑 정보가 다르면 알려줘요 */
function diffs(d,g){
  if(!g)return [];const out=[];
  if(!d.solo&&g.pet==="불가능")out.push("고캠핑엔 반려동물 '불가능'으로 나와요");
  else if(!d.solo&&g.pet==="가능(소형견)"&&d.dog2==="ok"&&!/kg/.test(d.dogT||""))out.push("고캠핑엔 '소형견만' 가능으로 나와요");
  if(d.fire==="ok"&&g.fire==="불가")out.push("고캠핑엔 화로대 '불가'로 나와요");
  if(d.fire==="ok"&&g.fire==="공동취사장")out.push("고캠핑엔 화로대가 '공동'으로 나와요");
  if(d.fire==="check"&&g.fire==="개별"&&!d.near)out.push("고캠핑엔 개별 화로대 가능으로 나와요 (불멍 될 수도 있어요)");
  if(d.w11&&g.sbrs.length&&!g.sbrs.includes("전기"))out.push("고캠핑 시설 목록에 전기가 없어요");
  return out;
}
function gcBox(g,d){
  const fl=Object.entries(g.floor||{}).map(([k,v])=>`${k} ${v}`).join(" · ");
  const row=(i,l,t)=>t?`<div class="cd"><i>${i}</i><div>${l}<small>${t}</small></div></div>`:"";
  const tel=(g.tel||"").replace(/[^0-9-]/g,"");
  return `<details class="gcbox"><summary><span><b>🏕️ 고캠핑 정보</b>${g.intro?`<small>${esc(g.intro)}</small>`:""}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="conds">
   ${row("📞","전화",tel?`<a href="tel:${tel}">${esc(g.tel)}</a>`:"")}
   ${row("📅","운영",esc([g.season&&`${g.season}`,g.days].filter(Boolean).join(" · ")))}
   ${row("🪨","사이트 바닥",esc(fl))}
   ${row("🚿","시설",esc((g.sbrs||[]).join(" · ")))}
   ${row("🐶","반려동물",esc(g.pet))}
   ${row("🔥","화로대",esc(g.fire))}
   ${row("🔗","홈페이지·예약",[g.home&&`<a href="${esc(g.home)}" target="_blank" rel="noopener">홈페이지</a>`,g.book&&g.book!==g.home&&`<a href="${esc(g.book)}" target="_blank" rel="noopener">예약 페이지</a>`].filter(Boolean).join(" · "))}
  </div><small class="hint">출처: 고캠핑(한국관광공사) · ${esc(GC.updated||"")} 기준${d.near?" · 자동 추천이라 직접 확인 전이에요":""}</small></details>`;
}
const ASKK=[["mt",/매너타임|정숙/],["sz",/사이트 크기|사이즈/],["dog2",/마리|반려|강아지|애견|kg/],["fire",/장작|불멍|화로|숯/],["auto",/주차|차 옆|오토/],["heat",/난로|난방/],["w",/전기|\d+\s*W/i],["fence",/펜스|울타리/],["day",/당일|캠프닉|데이/]];
const askDone=(d,x)=>!!d.mine&&ASKK.some(([k,re])=>d.mine[k]&&re.test(x));
function detail(id){
  const d=all().find(x=>x.id===id);if(!d)return;
  let c="";
  if(d.noji){const t=d.nj||{};const cc=(i,l,o,k)=>cond(i,l,(o&&o.st)||"check",(o&&o.t)||"정보 없음 · 다녀와서 눌러 기록",k,d);c+=cc("🏕️","타프·그늘막",t.tarp,"tarp")+cc("🍳","버너 취사",t.cook,"cook")+cc("🚻","화장실",t.toilet?{st:t.toiletSt||(/확인 필요|재래식/.test(t.toilet)?"check":"ok"),t:t.toilet}:t.toiletSt?{st:t.toiletSt,t:""}:null,"toilet")+cc("🐶","반려견",t.dog,"dog")+cc("🚗","주차",t.park?(t.park.st?t.park:{st:"ok",t:t.park}):t.parkSt?{st:t.parkSt}:null,"park")}
  else{
  c+=cond("📐","사이트 크기",d.szSt||(d.sz?"ok":"check"),d.sz||"정보 없음 · 예약 화면이나 후기에서 확인","sz",d);
  c+=cond("🌙","매너타임",d.mtSt||(d.mt?"ok":"check"),d.mt||"정보 없음","mt",d);
  c+=cond("👥","인원·방문객",guestSt(d),[pplText(d)||"기준·최대 인원 정보 없음",guestText(d)].join(" · "),"ppl",d);
  c+=cond("🐶",farDog(d)?"반려견 2마리":"반려견 (가까워서 참고만)",d.dog2||"check",d.dogT||"정보 없음","dog2",d);
  c+=cond("🔥","장작 불멍",d.fire==="ok"?"ok":d.fire==="no"?"no":"check",d.fireT||(d.fire==="ok"?"화로대 사용 가능":d.fire==="no"?"금지":"정책에 없어서 확인 필요"),"fire",d);
  c+=cond("⚡","전기",d.wst||(d.w?"ok":"check"),d.w||(d.wst==="no"?"전기 없음":"정책에 W 표기 없음 · 전기장판은 대부분 OK"),"w",d);
  c+=cond("🚗","오토캠핑",d.auto===true?"ok":d.auto==="check"?"check":"no",d.autoT||(d.auto?"차를 사이트 옆에":"주차장에서 걸어서 이동"),"auto",d);
  c+=cond("🐾","펜스·울타리",d.fenceSt||(d.fence?"ok":"check"),d.fenceT||(d.fence?"반려견 사이트에 울타리":"정보 없음"),"fence",d);
  c+=d.heat?cond("🌡️","난로 대여",d.heat.st,d.heat.t||"","heat",d):cond("🌡️","난로 대여","check","정보 없음 · 겨울엔 전화로 물어보기","heat",d);
  }
  if(!d.noji)c+=d.daySt||!(d.day||[]).length?cond("☀️","당일(캠프닉)",d.daySt||"check",d.dayT||"당일 상품 정보 없음","day",d):cond("☀️","당일(캠프닉)","ok",`당일 상품 ${d.day.length}개${d.day.some(x=>x.dog===true)?" · 🐶 되는 상품 있음":""} · 아래 표 참고`);
  const rv=d.rv?`<div class="rvbox ${d.rv.lv}"><b>${RVL[d.rv.lv][0]} 후기 요약: ${RVL[d.rv.lv][1]}</b>${d.rv.pts.length?`<ul>${d.rv.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`:""}<small>캠핏 캠핑로그 최근 후기 키워드 분석 · 2026-11-09</small></div>`:(d.user||d.noji?"":`<div class="rvbox mild"><small>캠핏 후기가 없어 분석하지 못했어요. 아래 네이버 카페 후기로 확인해 보세요.</small></div>`);
  const g=gco(d);
  const asks=[...diffs(d,g),...(d.ask?d.ask.split(/\s*·\s*|,\s*/).filter(Boolean).filter(x=>!askDone(d,x)).map(x=>x.endsWith("?")?x:x):[]),...(d.askBlog?[d.askBlog]:[])];
  const facts=[d.plus,...(d.memo?d.memo.split(/\s*·\s*/):[]),...(d.extra||[])].filter(Boolean);
  const tel=g&&g.tel?g.tel.replace(/[^0-9-]/g,""):"";
  const book=d.noji?{u:`https://map.naver.com/p/search/${encodeURIComponent(d.kw||d.n)}`,t:"지도로 길찾기"}:d.near?{u:d.g.book||gcUrl(d),t:d.g.book?"예약 페이지":"고캠핑에서 보기"}:d.url?{u:d.url,t:"예약하러 가기"}:d.biz?{u:`https://m.booking.naver.com/booking/3/bizes/${encodeURIComponent(d.biz)}`,t:"네이버 예약하기"}:{u:`https://camfit.co.kr/search/result?keyword=${encodeURIComponent(kw(d))}`,t:"캠핏에서 찾기"};
  const heart=`<button type="button" class="dact" data-heart="${d.id}" aria-pressed="${saved.has(d.id)}">${saved.has(d.id)?"♥ 찜함":"♡ 찜"}</button>`;
  const facts2=facts.length?`<details class="dc fold"><summary><b>알아둘 것</b><span>${facts.length}개</span></summary><ul class="plain">${facts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:"";
  openSheet(d.n,`<section class="dc dtop">${gallery(d)}
   <div class="dt"><h3>${esc(d.n)}</h3>
    <p class="dmeta">${(R[d.r]||["지역 미입력"])[0]} · 집에서 차로 ${dist(d)}</p>
    ${d.a?`<p class="daddr"><span>${esc(d.a)}</span><button class="copy" data-copy="${esc(d.a)}">복사</button></p>`:""}
    <div class="dacts"><button type="button" class="dact" data-pick-toggle="${d.id}" aria-pressed="${isPick(d)}">${isPick(d)?"💚 지쏘 픽":"🤍 픽"}</button>${heart}<button type="button" class="dact cmpbtn in" data-cmp="${d.id}" aria-pressed="${cmp.has(d.id)}">${cmp.has(d.id)?"✓ 비교 담음":"＋ 비교에 담기"}</button></div>
    ${alertsOf(d).map(t=>`<p class="alertbox">${esc(t)}</p>`).join("")}</div></section>
   <section class="dc sum">${verdict(d,true)}${scoreBox(d)}</section>
   <section class="dc"><h4 class="dh">캠핑장 정보 <small>눌러서 고칠 수 있어요</small></h4><div class="clist">${c}</div></section>
   ${asks.length?`<section class="dc"><h4 class="dh">전화로 확인할 것</h4><ul class="plain">${asks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>`:""}
   ${spotsBox(d)?`<section class="dc">${spotsBox(d)}</section>`:""}
   ${sitesBox(d)?`<section class="dc">${sitesBox(d)}</section>`:""}
   ${dayBox(d)?`<section class="dc">${dayBox(d)}</section>`:""}
   ${(blogBox(d)||rv)?`<details class="dc fold"><summary><b>후기 요약</b><span>${d.brv?esc(String(d.brv.s).slice(0,22)):""}</span></summary>${blogBox(d)}${rv}</details>`:""}
   ${facts2}
   ${g?`<section class="dc">${gcBox(g,d)}</section>`:""}
   <section class="dc">${links(d)}</section>
   <section class="dc"><div class="memo-in"><b>내 메모</b><textarea id="noteText" placeholder="통화 결과, 다녀온 느낌 등을 적어두세요">${esc(notes[d.id]||"")}</textarea><div class="row"><span class="hint" id="noteState">${shared.mode==="live"?"공유 기록에 저장돼요":"이 브라우저에 저장돼요"}</span><span style="display:flex;gap:8px">${d.user?`<button class="sbtn danger" data-del="${d.id}">삭제</button><button class="sbtn ghost" data-edit="${d.id}">수정</button>`:""}<button class="sbtn" data-savenote="${d.id}">메모 저장</button></span></div></div></section>
   <div class="cta"><div class="p"><b>${priceLbl(d)}</b>${perLbl(d)}<small>${esc(d.ps||"")}</small></div>
    ${tel?`<a class="callbtn" href="tel:${tel}" aria-label="전화 걸기 ${esc(g.tel)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></a>`:""}
    <a class="go" href="${esc(book.u)}" target="_blank" rel="noopener">${book.t}</a></div>`,d.id,true);
}
function filterSheet(){
  openSheet("필터",`<div class="fs"><h4>지역</h4><div class="opts">${Object.keys(R).map(k=>`<button class="qc" data-r="${k}" aria-pressed="${region===k}">${R[k][0]}</button>`).join("")}</div><h4>꼭 필요한 것</h4><div class="opts">${NEEDS.map(chip).join("")}</div>${need.size?'<button class="link" data-reset style="margin-top:6px;padding-left:0">필터 모두 풀기</button>':""}</div>
  <div class="legend"><span>🚩 후기 주의</span><span>⚠️ 참고할 단점</span><span>💬 사소한 단점</span><span>👍 후기 깨끗</span></div>
  <button class="apply" data-close>${pool().length}곳 보기</button>`);
}
function addSheet(edit){
  const a=edit||{};const opt=(v,l,cur)=>`<option value="${v}" ${cur===v?"selected":""}>${l}</option>`;
  openSheet(edit?"캠핑장 수정":"캠핑장 직접 추가",`<p class="hint" style="margin:0">캠핏에서 찾은 곳을 적어두면 목록에 같이 나와요. 이름만 적어도 저장돼요.</p>
  <div class="links"><a class="lk" href="https://camfit.co.kr/search/result?reservationOptions=canBringPet&types=autoCamping" target="_blank" rel="noopener"><b style="background:#21a366">C</b>캠핏 반려견·오토 검색</a><a class="lk" href="https://camfit.co.kr/camp/exhibition?sort=priceAsc&exhibitionCode=E340&type=additional" target="_blank" rel="noopener"><b style="background:#21a366">C</b>반려견 기획전</a></div>
  <form class="form" id="addForm">
   <label>캠핑장 이름<input name="n" required value="${esc(a.n||"")}" placeholder="예: 강화 ○○캠핑장"></label>
   <label>캠핏 링크<input name="url" type="url" value="${esc(a.url||"")}" placeholder="https://camfit.co.kr/camp/..."></label>
   <div class="two"><label>누구랑<select name="solo">${opt("0","🐶 반려견과",a.solo?"1":"0")}${opt("1","🧺 둘이서",a.solo?"1":"0")}</select></label>
   <label>지역<select name="r">${Object.keys(R).filter(k=>k!=="all").map(k=>opt(k,R[k][0],a.r||"west")).join("")}</select></label></div>
   <label>주소<input name="a" value="${esc(a.a||"")}" placeholder="예: 인천 강화군 ○○면"></label>
   <div class="two"><label>평일 1박 (원)<input name="p" type="number" inputmode="numeric" min="0" step="1000" value="${a.p||""}"></label><label>범계에서 (분)<input name="min" type="number" inputmode="numeric" min="0" value="${a.min||""}"></label></div>
   <label>반려견 규정<input name="dogT" value="${esc(a.dogT||"")}" placeholder="예: 10kg 미만 2마리, 1마리 5천원"></label>
   <div class="two"><label>두 마리 가능?<select name="dog2">${opt("ok","✅ 확인됨",a.dog2)}${opt("check","📞 물어봐야 함",a.dog2||"check")}${opt("no","❌ 안 됨",a.dog2)}</select></label>
   <label>장작 불멍<select name="fire">${opt("ok","🔥 가능",a.fire)}${opt("check","❓ 모름",a.fire||"check")}${opt("no","🚫 금지",a.fire)}</select></label></div>
   <div class="two"><label>전력<input name="w" value="${esc(a.w||"")}" placeholder="예: 600W"></label><label>차 옆 주차<select name="auto">${opt("1","🚗 가능",a.auto===false?"0":"1")}${opt("0","🚶 안 됨",a.auto===false?"0":"1")}</select></label></div>
   <label>후기 메모<textarea name="memo" rows="3" placeholder="예: 화장실 깨끗, 매너타임 잘 지켜짐">${esc(a.memo||"")}</textarea></label>
   <button class="apply" type="submit">${edit?"수정 저장":"추가하기"}</button><span class="hint" id="addState"></span>
  </form>`);
  document.getElementById("addForm").addEventListener("submit",e=>{e.preventDefault();saveAdded(new FormData(e.target),edit&&edit.id)});
}
/* 저장 동작: 이 브라우저에 먼저 저장하고, 로그인돼 있으면 공유 기록에도 올려요 */
function commit(){local.set(KEY,snapshot());shared.push()}
function persist(){commit()}
function saveNote(id){
  const t=document.getElementById("noteText").value.trim().slice(0,2000);const st=document.getElementById("noteState");
  if(t)notes[id]=t;else delete notes[id];commit();
  st.textContent=shared.mode==="live"?"공유 기록에 저장됐어요 ✓":"이 브라우저에 저장됐어요 ✓";
  render();
}
function saveAdded(fd,editId){
  const o={n:String(fd.get("n")||"").trim().slice(0,60),url:String(fd.get("url")||"").trim().slice(0,300),solo:fd.get("solo")==="1"?1:0,r:fd.get("r"),a:String(fd.get("a")||"").slice(0,120),p:+fd.get("p")||0,min:+fd.get("min")||0,dogT:String(fd.get("dogT")||"").slice(0,80),dog2:fd.get("dog2"),fire:fd.get("fire"),w:String(fd.get("w")||"").slice(0,30),auto:fd.get("auto")==="1",memo:String(fd.get("memo")||"").slice(0,400),fit:fd.get("dog2")==="ok"?"ok":"check"};
  if(!o.n)return;if(o.url&&!/^https:\/\//.test(o.url))o.url="";
  o.id=editId||("u"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  added=added.filter(x=>x.id!==o.id).concat(o);commit();
  closeSheet();render();toast(editId?"수정했어요":"추가했어요");
}
function delAdded(id){
  added=added.filter(x=>x.id!==id);saved.delete(id);delete notes[id];commit();
  closeSheet();render();toast("삭제했어요");
}
document.addEventListener("click",e=>{
  const t=e.target.closest("button,[data-open]");if(!t)return;
  if(t.dataset.heart){const id=t.dataset.heart;saved.has(id)?saved.delete(id):saved.add(id);persist("saved");const sn=document.getElementById("savedN");sn.hidden=!saved.size;sn.textContent=saved.size;render();if(t.closest("#sheet"))detail(id);toast(saved.has(id)?"찜했어요":"찜에서 뺐어요");return}
  if(t.dataset.open){detail(t.dataset.open);return}
  if(t.dataset.go){location.hash=t.dataset.go;return}
  if(t.dataset.r){region=t.dataset.r;render();if(t.closest("#sheet"))filterSheet();return}
  if(t.dataset.need){const k=t.dataset.need;need.has(k)?need.delete(k):need.add(k);const inSheet=t.closest("#sheet");render();if(inSheet)filterSheet();return}
  if(t.hasAttribute("data-sortmenu")){const m=t.nextElementSibling;const open=m.hidden;closeSortMenus();m.hidden=!open;t.setAttribute("aria-expanded",open);if(open)m.querySelector('[aria-checked="true"]').focus();return}
  if(t.dataset.sortset){sort=t.dataset.sortset;render();const b=document.querySelector("[data-sortmenu]");if(b)b.focus({preventScroll:true});return}
  if(t.hasAttribute("data-reset")){const inSheet=t.closest("#sheet");need.clear();if(!inSheet&&!t.classList.contains("qreset")){region="all";q="";document.getElementById("q").value=""}render();if(inSheet)filterSheet();return}
  if(t.hasAttribute("data-close")||t.id==="closeSheet"){dismissSheet();return}
  if(t.hasAttribute("data-add")){addSheet();return}
  if(t.dataset.edit){addSheet(added.find(x=>x.id===t.dataset.edit));return}
  if(t.dataset.del){if(t.dataset.armed){delAdded(t.dataset.del)}else{t.dataset.armed="1";t.textContent="한 번 더 누르면 삭제"}return}
  if(t.dataset.savenote){saveNote(t.dataset.savenote);return}
  if(t.id==="openFilter"){e.preventDefault();filterSheet();return}
  if(t.dataset.copy){const s=t.dataset.copy;try{navigator.clipboard.writeText(s).then(()=>{t.textContent="복사됨"},()=>{t.textContent="길게 눌러 복사"})}catch(_){t.textContent="길게 눌러 복사"}}
});
scrim.addEventListener("click",dismissSheet);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sheet.classList.contains("on"))dismissSheet()});
document.addEventListener("change",e=>{if(e.target.dataset.call!==undefined){const i=+e.target.dataset.call;e.target.checked?checked.add(i):checked.delete(i);persist("calls");render()}});
document.getElementById("q").addEventListener("input",e=>{q=e.target.value.trim();if(view==="check")location.hash="home";else render()});
function route(){const h=location.hash.slice(1);view=["home","saved","check"].includes(h)?h:"home";if(h==="solo"){need.clear();need.add("day")}sort="score";if(sheet.classList.contains("on"))closeSheet();animate=true;render();window.scrollTo({top:0})}

/* ---------- 공유 기록 (Supabase camp_note 표의 'shared' 줄 하나) ---------- */
const shared={sb:null,table:"camp_note",user:null,mode:"off",timer:null,lastSent:"",ch:null,
  push(){
    if(this.mode!=="live")return;
    clearTimeout(this.timer);
    this.timer=setTimeout(()=>this.flush(),600);
  },
  async flush(){
    const body=snapshot();const s=JSON.stringify(body);if(s===this.lastSent)return;
    const {error}=await this.sb.from(this.table).upsert({id:"shared",data:body,updated_at:new Date().toISOString()});
    if(error){
      if(/42501|permission|row-level/i.test((error.code||"")+(error.message||""))){this.mode="readonly"}else{this.mode="error"}
      paintSync();return;
    }
    this.lastSent=s;
  }
};
function toast(msg){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;clearTimeout(toast.t);t.hidden=false;toast.t=setTimeout(()=>{t.hidden=true},2400)}
function paintSync(){
  const el=document.getElementById("syncbar");
  const msg={off:"",local:"이 브라우저에만 저장돼요",loading:"공유 기록 불러오는 중…",live:`공유 기록에 저장 중 · ${shared.user?esc(shared.user.email):""}`,readonly:"이 계정은 보기만 할 수 있어요",error:"공유 저장에 잠시 실패했어요 · 이 기기엔 남아 있어요"}[shared.mode];
  el.hidden=!msg;el.className="syncbar "+shared.mode;
  el.innerHTML=msg?`<i aria-hidden="true"></i><span>${msg}</span>${shared.mode==="local"||shared.mode==="readonly"?'<button type="button" data-login>로그인</button>':""}`:"";
  if(view==="check")render();
}
function syncNote(){return shared.mode==="live"?"찜·체크·메모·직접 추가한 캠핑장은 공유 기록에 저장돼서 다른 기기에서도 보여요.":"지금은 이 브라우저에만 저장돼요. 로그인하면 다른 기기와 함께 써요."}
function creditNote(){return Object.keys(GC.camps).length?`<p class="note">${CREDIT} · <a href="https://www.data.go.kr/data/15101933/openapi.do" target="_blank" rel="noopener">고캠핑 정보 조회서비스</a>(공공누리 제1유형: 출처 표시). 고캠핑 사진이 없는 곳은 네이버 플레이스에 캠핑장이 직접 올린 사진을 보여줘요(저작권은 각 캠핑장에 있어요). 둘 다 없으면 그림이에요.</p>`:""}
function accountBox(){
  if(!shared.sb)return `<section class="sec" style="margin-top:16px"><div class="sync"><div><b>📱 이 브라우저에 저장 중</b><small>공유 저장소에 연결하지 못했어요. 기록은 이 기기에 남아요.</small></div></div></section>`;
  if(!shared.user)return `<section class="sec" style="margin-top:16px"><div class="sync"><div><b>📱 이 브라우저에만 저장 중</b><small>지쏘·시아 이메일로 로그인하면 찜·메모가 다른 기기와 함께 저장돼요.</small></div><button class="sbtn" data-login>이메일로 로그인</button></div></section>`;
  return `<section class="sec" style="margin-top:16px"><div class="sync"><div><b>${shared.mode==="readonly"?"👀 보기 전용 계정":"☁️ 공유 기록 사용 중"}</b><small>${esc(shared.user.email)}${shared.mode==="readonly"?" · 이 이메일은 고칠 수 없어요":""}</small></div><button class="sbtn ghost" data-logout>로그아웃</button></div></section>`;
}
function signInSheet(){
  openSheet("이메일로 로그인",`<p class="hint" style="margin:0">메일로 온 링크를 누르면 로그인돼요. 링크는 이 기기에서 열어야 이 기기가 로그인돼요.</p>
  <form class="form" id="loginForm"><label>이메일<input id="liEmail" name="email" type="email" inputmode="email" autocomplete="email" required placeholder="예: but.blank@gmail.com"></label>
  <button class="apply" type="submit" id="liSend">로그인 링크 받기</button><span class="hint">지쏘·시아 이메일만 기록을 고칠 수 있어요.</span></form>`);
  document.getElementById("loginForm").addEventListener("submit",async e=>{
    e.preventDefault();const email=document.getElementById("liEmail").value.trim();const b=document.getElementById("liSend");
    b.disabled=true;
    const {error}=await shared.sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:true}});
    b.disabled=false;
    if(error){toast(/rate|seconds/i.test(error.message)?"잠시 뒤 다시 시도해 주세요":"링크를 보내지 못했어요");return}
    closeSheet();toast("메일함에서 로그인 링크를 눌러 주세요");
  });
}
const countOf=s=>`찜 ${(s.saved||[]).length}곳 · 메모 ${Object.keys(s.notes||{}).length}개 · 직접 추가 ${(s.added||[]).length}곳 · 체크 ${(s.calls||[]).length}개 · 평점 ${Object.keys(s.ratings||{}).length}개 · 직접 확인 ${Object.keys(s.edits||{}).length}곳`;
function askWhichRecord(remote,mine){
  openSheet("어느 기록을 쓸까요?",`<p class="hint" style="margin:0">이 기기에 저장된 기록과 공유 기록이 달라요.</p>
  <div class="pickrow"><button class="pick" type="button" data-pick="local"><b>📱 이 기기 기록을 공유 기록으로 올리기</b><small>${countOf(mine)}</small></button>
  <button class="pick" type="button" data-pick="remote"><b>☁️ 공유 기록 불러오기</b><small>${countOf(remote)}</small></button></div>
  <p class="hint">어느 쪽을 골라도 고르지 않은 기록은 이 브라우저에 따로 보관해 둬요.</p>`);
  document.querySelector("[data-pick=local]").onclick=()=>{local.set(KEY+"-before-sync-"+Date.now(),remote);loadState(mine);done("이 기기 기록을 공유 기록으로 올렸어요")};
  document.querySelector("[data-pick=remote]").onclick=()=>{local.set(KEY+"-before-sync-"+Date.now(),mine);loadState(remote);done("공유 기록을 불러왔어요")};
  function done(m){local.set(KEY+"-synced",shared.user.id);shared.mode="live";shared.lastSent=JSON.stringify(remote);commit();closeSheet();paintSync();render();toast(m)}
}
async function readRemote(){const {data,error}=await shared.sb.from(shared.table).select("data, updated_at").eq("id","shared").maybeSingle();if(error)throw error;return data?data.data:null}
async function onUser(u){
  const was=shared.user&&shared.user.id;shared.user=u||null;
  if(shared.ch){shared.sb.removeChannel(shared.ch);shared.ch=null}
  if(!u){shared.mode="local";if(was)local.del(KEY+"-synced");paintSync();peekRemote();return}
  shared.mode="loading";paintSync();
  let remote;try{remote=await readRemote()}catch(e){shared.mode="error";paintSync();return}
  const mine=snapshot();const syncedHere=local.get(KEY+"-synced",null)===u.id;
  shared.mode="live";
  if(!remote){local.set(KEY+"-synced",u.id);shared.lastSent="";shared.push()}
  else if(same(remote,mine)){local.set(KEY+"-synced",u.id);shared.lastSent=JSON.stringify(remote)}
  else if(!syncedHere&&hasData(mine)){askWhichRecord(remote,mine)}
  else{local.set(KEY+"-synced",u.id);shared.lastSent=JSON.stringify(remote);loadState(remote);local.set(KEY,snapshot());render()}
  paintSync();
  /* 다른 기기에서 고치면 바로 반영 (Realtime) */
  shared.ch=shared.sb.channel("camp-note-shared").on("postgres_changes",{event:"*",schema:"public",table:shared.table,filter:"id=eq.shared"},p=>{
    const d=p.new&&p.new.data;if(!d||same(d,snapshot()))return;
    shared.lastSent=JSON.stringify(d);loadState(d);local.set(KEY,snapshot());if(!sheet.classList.contains("on"))render();
  }).subscribe();
}
/* 로그인 전: 이 기기에 기록이 없으면 공유 기록을 출발점으로 보여줘요 (고치면 이 기기에만 저장) */
async function peekRemote(){
  if(hasData(snapshot()))return;
  try{const r=await readRemote();if(r&&hasData(r)&&!hasData(snapshot())){loadState(r);local.set(KEY,snapshot());render()}}catch(e){}
}
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
async function startShared(){
  const cfg=window.CAMP_NOTE_SUPABASE;
  if(!cfg||!cfg.url||!cfg.anonKey){shared.mode="local";paintSync();return}
  try{await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js")}catch(e){shared.mode="local";paintSync();return}
  shared.sb=window.supabase.createClient(cfg.url,cfg.anonKey);shared.table=cfg.table||"camp_note";
  const {data}=await shared.sb.auth.getSession();
  await onUser(data&&data.session?data.session.user:null);
  shared.sb.auth.onAuthStateChange((ev,session)=>{
    const u=session?session.user:null;
    if((u&&u.id)!==(shared.user&&shared.user.id))onUser(u);
    if(ev==="SIGNED_IN"&&/access_token|type=magiclink/.test(location.hash))location.hash="check"; // 메일 링크로 들어오면 체크리스트 탭(로그인 상자)으로
  });
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-login],[data-logout]");if(!t)return;
  if(t.hasAttribute("data-login")){if(shared.sb)signInSheet();else toast("공유 저장소에 연결하지 못했어요");return}
  if(t.hasAttribute("data-logout")){shared.sb.auth.signOut().then(()=>toast("로그아웃했어요"))}
});

/* ---------- 시작: 데이터 받기 ---------- */
(async()=>{
  const V="20261210l";
  try{
    const [c,__,_,p]=await Promise.all([fetch("camps.json?v="+V).then(r=>r.json()),fetch("naverphotos.json?v="+V).then(r=>r.ok?r.json():{}).catch(()=>({})).then(x=>{NPHOTO=(x&&x.items)||{}}),fetch("coords.json?v="+V).then(r=>r.ok?r.json():{}).catch(()=>({})).then(x=>{COORD=x||{}}),fetch("gocamping.json",{cache:"no-cache"}).then(r=>r.ok?r.json():{camps:{}}).catch(()=>({camps:{}}))]);
    R=Object.fromEntries(c.regions.map(x=>[x.k,[x.name,x.icon]]));D=c.camps;PICKS=c.picks;DROP=c.drop;CALLS=c.calls;DEFAULT_PICKS=c.defaultPicks||[];GC={camps:{},nearby:[],...p};NEAR=(GC.nearby||[]).map(nearCamp);
  }catch(e){document.getElementById("view").innerHTML=`<div class="empty"><b>캠핑장 목록을 불러오지 못했어요</b><span>잠시 뒤 새로고침해 주세요.</span></div>`;return}
  window.addEventListener("hashchange",route);route();
  startShared();
})();
/* 상세 사진첩: 몇 번째 사진인지 */
document.addEventListener("scroll",e=>{const g=e.target;if(!g||g.id!=="gal")return;const n=document.getElementById("galn");if(n)n.textContent=`${Math.round(g.scrollLeft/g.clientWidth)+1} / ${g.children.length}`},true);

/* 정렬 메뉴: 바깥을 누르거나 Esc면 닫기 */
function closeSortMenus(){document.querySelectorAll(".sortmenu").forEach(m=>{m.hidden=true;const b=m.previousElementSibling;if(b)b.setAttribute("aria-expanded","false")})}
document.addEventListener("click",e=>{if(!e.target.closest(".sortwrap"))closeSortMenus()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSortMenus()});

/* ---------- 예상 평점: 지쏘 조건 기준 (가중치는 여기서 바꿔요) ---------- */
const WEIGHTS={dist:30,price:30,size:20,review:20};
/* 후기 점수: 캠핏 분석(rv)과 네이버 블로그 후기(brv)를 반씩, 하나만 있으면 그것만, 둘 다 없으면 중간 */
const RVS={ok:1,mild:.7,warn:.35,bad:0};
function revScore(d){const a=[d.rv&&RVS[d.rv.lv],d.brv&&RVS[d.brv.lv]].filter(x=>x!==undefined&&x!==null&&x!==false);return a.length?a.reduce((x,y)=>x+y,0)/a.length:.5}
const WLABEL={size:["📐","사이트 크기"],dog:["🐶","반려견 2마리"],fire:["🔥","장작 불멍"],dist:["📍","거리"],price:["💸","가격"],review:["👍","후기"],power:["⚡","전력"],auto:["🚗","오토캠핑"],cook:["🍳","버너 취사"],toilet:["🚻","화장실"]};
function mins(d){return d.min||(d.km?Math.round(d.km*1.2+10):0)}
function sizeArea(d){const src=[d.sz||"",...(d.sites||[]).map(x=>x.note||"")].join(" ");let best=0;
  for(const m of src.matchAll(/(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)/g)){const a=+m[1]*+m[2];if(a>=6&&a<=400&&a>best)best=a}return best}
function parts(d){
  const m=mins(d);const p=d.p;const a=sizeArea(d);
  return {
    dist:!m?.5:m<=20?1:m<=40?.9:m<=60?.75:m<=90?.55:m<=120?.35:.2,
    price:d.noji?(!p?1:p<=10000?.95:.85):!p?.5:p<=20000?1:p<=30000?.9:p<=40000?.75:p<=50000?.6:p<=60000?.45:p<=80000?.3:.15,
    size:d.noji?.9:!a?.5:a>=80?1:a>=64?.85:a>=48?.7:a>=36?.55:.4,
    review:revScore(d),
  };
}
function expected(d){const o=parts(d);let t=0,w=0;for(const k in o){t+=WEIGHTS[k]*o[k];w+=WEIGHTS[k]}return Math.round(t/w*50)/10}
const mine=d=>ratings[d.id]&&ratings[d.id].star?ratings[d.id]:null;
const starOf=d=>mine(d)?mine(d).star:expected(d);
function starTag(d,short){const r=mine(d);return r?`<span class="star mine" title="내 평점">★ ${r.star.toFixed(1)}${short?"":" 내 평점"}</span>`:`<span class="star" title="지쏘 조건으로 계산한 예상 평점">★ ${expected(d).toFixed(1)}${short?"":" 예상"}</span>`}
function scoreBox(d){
  const o=parts(d);const e=expected(d);const r=mine(d);
  const bars=Object.keys(o).map(k=>`<div class="sbar"><span>${WLABEL[k][0]} ${WLABEL[k][1]}</span><i><b style="width:${Math.round(o[k]*100)}%"></b></i><em>${Math.round(o[k]*WEIGHTS[k])}/${WEIGHTS[k]}</em></div>`).join("");
  const my=r?`<div class="myrate"><div class="row"><b>내 평점 <span class="stars" aria-label="${r.star}점">${starsHtml(r.star)}</span> ${r.star.toFixed(1)}</b><button class="sbtn ghost" data-rate="${d.id}">수정</button></div>
     <small>${esc(r.date||"")} 다녀옴${r.again?" · 또 갈래요 💚":""}</small>
     ${RITEMS.filter(([k])=>r.items&&r.items[k]).length?`<div class="ritems">${RITEMS.filter(([k])=>r.items&&r.items[k]).map(([k,l])=>`<span>${l} ${"★".repeat(r.items[k])}</span>`).join("")}</div>`:""}
     ${r.text?`<p>"${esc(r.text)}"</p>`:""}</div>`:`<button class="ratebtn" data-rate="${d.id}">⛺ 다녀왔어요 · 평점 남기기</button>`;
  return `<section class="scorebox"><details><summary><span class="big">★ ${e.toFixed(1)}</span><span><b>예상 평점</b><small>거리·가격 중심 · 사이트 크기·후기 반영</small></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="sbars">${bars}<small class="hint">${"반려견·장작·전기는 점수에 넣지 않고 표시만 해요. "}모르는 정보는 중간 점수로 넣었어요.</small></div></details>${my}</section>`;
}
/* ---------- 실제 평점: 다녀와서 남기기 ---------- */
const RITEMS=[["site","📐 사이트"],["clean","🚿 청결"],["quiet","🤫 조용함"],["fire","🔥 불멍"],["dog","🐶 반려견 편함"]];
function starsHtml(v){let h="";for(let i=1;i<=5;i++)h+=`<i class="${v>=i?"on":v>=i-.5?"half":""}">★</i>`;return h}
function starPicker(name,v,half){return `<div class="spick" data-name="${name}" data-half="${half?1:0}" data-v="${v||0}" role="radiogroup" aria-label="${name==="star"?"전체 별점":"항목 별점"}">${[1,2,3,4,5].map(i=>`<button type="button" data-star="${i}" aria-label="${i}점">${"★"}</button>`).join("")}<output>${v?(+v).toFixed(half?1:0):"-"}</output></div>`}
function paintPicker(el){const v=+el.dataset.v;el.querySelectorAll("[data-star]").forEach(b=>{const i=+b.dataset.star;b.className=v>=i?"on":v>=i-.5?"half":""});el.querySelector("output").textContent=v?(el.dataset.half==="1"?v.toFixed(1):v):"-"}
function rateSheet(id){
  const d=all().find(x=>x.id===id);if(!d)return;const r=ratings[id]||{};const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  openSheet("평점 남기기",`<p class="hint" style="margin:0">${esc(d.n)}</p>
  <form class="form" id="rateForm">
   <div class="flabel">전체 별점 <small class="hint">같은 별을 한 번 더 누르면 반 개</small>${starPicker("star",r.star,true)}</div>
   <label>다녀온 날<input type="date" name="date" value="${esc(r.date||today)}" max="${today}"></label>
   <div class="ritemsin">${RITEMS.filter(([k])=>!(k==="dog"&&d.solo)).map(([k,l])=>`<div class="ritem"><span>${l}</span>${starPicker(k,r.items&&r.items[k],false)}</div>`).join("")}</div>
   <label>한 줄 후기<textarea name="text" maxlength="300" rows="3" placeholder="예: 때찌가 안 짖고 잘 잤어요, 화장실 깨끗">${esc(r.text||"")}</textarea></label>
   <label class="again"><input type="checkbox" name="again" ${r.again?"checked":""}> 💚 또 갈래요</label>
   <button class="apply" type="submit">저장</button>
   <div class="row">${r.star?`<button type="button" class="sbtn danger" data-unrate="${id}">평점 지우기</button>`:"<span></span>"}<button type="button" class="sbtn ghost" data-open="${id}">돌아가기</button></div>
   <span class="hint" id="rateState"></span>
  </form>`);
  document.querySelectorAll("#rateForm .spick").forEach(paintPicker);
  document.getElementById("rateForm").addEventListener("submit",e=>{
    e.preventDefault();const f=e.target;const v=n=>+(f.querySelector(`.spick[data-name="${n}"]`)||{dataset:{v:0}}).dataset.v;
    const star=v("star");if(!star){document.getElementById("rateState").textContent="전체 별점을 눌러 주세요";return}
    const items={};RITEMS.forEach(([k])=>{const x=v(k);if(x)items[k]=x});
    ratings[id]={star,date:f.date.value,items,text:f.text.value.trim().slice(0,300),again:f.again.checked,at:Date.now()};
    commit();render();detail(id);toast("평점을 저장했어요");
  });
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-star]");
  if(b){const el=b.closest(".spick");const i=+b.dataset.star;const cur=+el.dataset.v;el.dataset.v=el.dataset.half==="1"&&cur===i?i-.5:i;paintPicker(el);return}
  const t=e.target.closest("[data-rate],[data-unrate]");if(!t)return;
  if(t.dataset.rate){rateSheet(t.dataset.rate);return}
  if(t.dataset.unrate){if(t.dataset.armed){delete ratings[t.dataset.unrate];commit();render();detail(t.dataset.unrate);toast("평점을 지웠어요")}else{t.dataset.armed="1";t.textContent="한 번 더 누르면 지워요"}}
});

/* 추천 자리: 네이버 블로그 후기에서 모은 명당 (camps.json의 spots) */
function spotsBox(d){
  const sp=d.spots||[];if(!sp.length)return "";
  const good=sp.filter(x=>!x.avoid),bad=sp.filter(x=>x.avoid);
  const li=x=>`<li><b class="spt${x.avoid?" bad":""}">${esc(x.s)}</b><span>${esc(x.why)}</span></li>`;
  return `<section class="spots"><b>명당 추천</b>${good.length?`<ul>${good.map(li).join("")}</ul>`:""}${bad.length?`<p class="spbad">피할 자리</p><ul>${bad.map(li).join("")}</ul>`:""}${(d.spotSrc||[]).length?`<small>출처: 네이버 블로그 ${[].concat(d.spotSrc||[]).map((u,i)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${i+1}</a>`).join(" · ")}</small>`:""}</section>`;
}

/* 네이버 블로그 후기 요약 (camps.json의 brv) */
function blogBox(d){const b=d.brv;if(!b)return "";
  return `<div class="rvbox ${b.lv}"><b>블로그 후기: ${RVL[b.lv][1]}</b><span>${esc(b.s)}</span>${(b.pts||[]).length?`<ul>${b.pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<small>네이버 블로그 ${b.n||(b.src||[]).length}개 분석 · ${esc(b.at||"")} · ${(b.src||[]).map((u,i)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${i+1}</a>`).join(" · ")}</small></div>`}

/* ---------- 지도 (오픈스트리트맵 + Leaflet) ---------- */
let mapMode=false,COORD={},LMAP=null;const HOME=[37.3853306,126.9479369];
function coordOf(d){if(COORD[d.id])return COORD[d.id];const g=gco(d);return g&&g.lat&&g.lng?[g.lat,g.lng]:null}
function paintMapToggle(){let b=document.getElementById("mapToggle");
  if(!b){b=document.createElement("button");b.id="mapToggle";b.type="button";b.className="maptoggle";b.addEventListener("click",()=>{mapMode=!mapMode;try{localStorage.setItem("camp_note_map",mapMode?"1":"")}catch(e){}render();window.scrollTo({top:0})});document.body.appendChild(b)}
  b.hidden=view==="check";b.innerHTML=mapMode?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>목록으로 보기':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>지도로 보기'}
let leafletP=null;
function loadLeaflet(){if(window.L)return Promise.resolve();if(leafletP)return leafletP;
  leafletP=new Promise((ok,no)=>{const l=document.createElement("link");l.rel="stylesheet";l.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";document.head.appendChild(l);
    const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s)});return leafletP}
function pinColor(v){return v>=4.2?"#1f7a5a":v>=3.6?"#e0a21f":"#c2413a"}
let kakaoP=null;
function loadKakao(){const k=window.CAMP_NOTE_KAKAO;if(!k)return Promise.reject();if(window.kakao&&kakao.maps&&kakao.maps.LatLng)return Promise.resolve();if(kakaoP)return kakaoP;
  kakaoP=new Promise((ok,no)=>{const s=document.createElement("script");s.src=`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(k)}&autoload=false`;s.onload=()=>{try{kakao.maps.load(ok)}catch(e){no(e)}};s.onerror=no;document.head.appendChild(s);setTimeout(()=>no(new Error("timeout")),8000)});
  kakaoP.catch(()=>{kakaoP=null;window.CAMP_NOTE_KAKAO=""});return kakaoP}
function mapItems(list){return list.concat(view==="home"?NEAR.filter(d=>(region==="all"||d.r===region)&&!need.size):[])}
function pinHtml(d){const v=starOf(d);const m=mine(d);return `<b class="kpin${saved.has(d.id)?" saved":""}" style="background:${d.near?"#7d8882":pinColor(v)}">${m?"★":""}${v.toFixed(1)}</b>`}
function popHtml(d){return `<div class="mpop"><b>${esc(d.n)}</b><span>${dist(d)} · ${d.near?"요금 문의":won(d.p)}</span><span>${esc(summary(d))}</span><button type="button" class="sbtn" data-open="${d.id}">자세히 보기</button></div>`}
function mapHint(n,miss){document.getElementById("maphint").textContent=`${n}곳 표시${miss?` · 위치를 모르는 ${miss}곳은 빠졌어요`:""} · 핀 숫자는 ${view==="home"?"예상 평점 (회색은 고캠핑 추천)":"예상 평점"}`}
async function drawKakao(el,list){
  const map=new kakao.maps.Map(el,{center:new kakao.maps.LatLng(HOME[0],HOME[1]),level:10});
  map.addControl(new kakao.maps.ZoomControl(),kakao.maps.ControlPosition.RIGHT);
  const bounds=new kakao.maps.LatLngBounds(),near=new kakao.maps.LatLngBounds();const P=(c)=>new kakao.maps.LatLng(c[0],c[1]);bounds.extend(P(HOME));near.extend(P(HOME));let nNear=0;
  const km=c=>Math.hypot((c[0]-HOME[0])*111,(c[1]-HOME[1])*88.6);
  new kakao.maps.CustomOverlay({map,position:P(HOME),content:'<div class="kpin home" title="집 (호계효성아파트)">🏠</div>',yAnchor:.5});
  let pop=null;const items=mapItems(list);let miss=0;
  for(const d of items){const c=coordOf(d);if(!c){miss++;continue}bounds.extend(P(c));if(km(c)<=80){near.extend(P(c));nNear++}
    const el2=document.createElement("div");el2.innerHTML=pinHtml(d);el2.title=d.n;
    el2.addEventListener("click",()=>{if(pop)pop.setMap(null);const box=document.createElement("div");box.className="kpop";box.innerHTML=popHtml(d)+'<button type="button" class="kx" aria-label="닫기">✕</button>';box.querySelector(".kx").onclick=()=>pop.setMap(null);
      pop=new kakao.maps.CustomOverlay({map,position:P(c),content:box,yAnchor:1.25,zIndex:10})});
    new kakao.maps.CustomOverlay({map,position:P(c),content:el2,yAnchor:1})}
  const fit=()=>{map.relayout();if(items.length-miss>0)map.setBounds(nNear>=3?near:bounds,30,20,60,20)};setTimeout(fit,60);setTimeout(fit,400);
  mapHint(items.length-miss,miss);
}
async function drawMap(list){
  const el0=document.getElementById("map");
  if(window.CAMP_NOTE_KAKAO){try{await loadKakao();if(!document.getElementById("map"))return;if(LMAP){LMAP.remove();LMAP=null}return drawKakao(document.getElementById("map"),list)}catch(e){}}
  try{await loadLeaflet()}catch(e){document.getElementById("maphint").textContent="지도를 불러오지 못했어요";return}
  const el=document.getElementById("map");if(!el)return;if(LMAP){LMAP.remove();LMAP=null}
  LMAP=L.map(el,{zoomControl:true,attributionControl:true}).setView(HOME,9);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(LMAP);
  L.marker(HOME,{icon:L.divIcon({className:"pin home",html:"🏠",iconSize:[30,30],iconAnchor:[15,15]}),title:"집 (호계효성아파트)"}).addTo(LMAP);
  const items=list.concat(view==="home"?NEAR.filter(d=>(region==="all"||d.r===region)&&!need.size):[]);
  const pts=[HOME];let miss=0;
  for(const d of items){const c=coordOf(d);if(!c){miss++;continue}pts.push(c);const v=starOf(d);const m=mine(d);
    const icon=L.divIcon({className:"pin"+(d.near?" near":"")+(saved.has(d.id)?" saved":""),html:`<b style="background:${d.near?"#7d8882":pinColor(v)}">${m?"★":""}${v.toFixed(1)}</b>`,iconSize:[44,26],iconAnchor:[22,26]});
    L.marker(c,{icon,title:d.n}).addTo(LMAP).bindPopup(`<div class="mpop"><b>${esc(d.n)}</b><span>${dist(d)} · ${d.near?"요금 문의":won(d.p)}</span><span>${esc(summary(d))}</span><button type="button" class="sbtn" data-open="${d.id}">자세히 보기</button></div>`)}
  if(pts.length>1)LMAP.fitBounds(pts,{padding:[30,30],maxZoom:12});
  document.getElementById("maphint").textContent=`${items.length-miss}곳 표시${miss?` · 위치를 모르는 ${miss}곳은 빠졌어요`:""} · 핀 숫자는 ${view==="home"?"예상 평점 (회색은 고캠핑 추천)":"예상 평점"}`;
}
try{mapMode=localStorage.getItem("camp_note_map")==="1"}catch(e){}

/* 사이트별 가격: 네이버 예약에서 모은 것 (camps.json의 sites) */
function sitesBox(d){const ss=d.sites||[];if(!ss.length)return "";
  return `<section class="sites"><b>사이트별 가격 <small>네이버 예약 · ${esc(d.bookAt||"")}</small></b><ul>${ss.map(x=>`<li><div><b>${esc(x.n)}</b>${x.note?`<small>${esc(x.note)}</small>`:""}</div><span>${esc(x.pr||"")}</span></li>`).join("")}</ul>${d.biz?`<a class="lk" style="justify-content:center" href="https://m.booking.naver.com/booking/3/bizes/${encodeURIComponent(d.biz)}" target="_blank" rel="noopener"><b style="background:#03c75a">N</b>네이버 예약에서 날짜별 가격 보기</a>`:""}</section>`}

/* 캠프닉 탭의 반려견 동반: 당일 상품에 반려견 가능이 적힌 곳, 또는 (당일 규정이 따로 없으면) 1박 반려견이 확인된 곳 */
function dogOk(d){if(!d.noji&&d.mine&&d.mine.dog2)return d.mine.dog2.st==="ok";if(d.noji)return !!(d.nj&&d.nj.dog&&d.nj.dog.st==="ok");const day=d.day||[];if(day.some(x=>x.dog===true))return true;if(day.some(x=>x.dog===false)&&!day.some(x=>x.dog===null||x.dog===undefined))return false;return !d.solo&&d.dog2==="ok"}

function dayBox(d){const ds=d.day||[];if(!ds.length)return "";
  return `<section class="sites"><b>당일(캠프닉) 상품 <small>네이버 예약</small></b><ul>${ds.map(x=>`<li><div><b>${esc(x.n)}</b><small>${esc(x.time||"")}${x.dog===true?" · 🐶 반려견 가능":x.dog===false?" · 🐶 반려견 불가":""}</small></div><span>${esc(x.price||"")}</span></li>`).join("")}</ul></section>`}

/* 지쏘 픽: 상세의 💚 버튼으로 넣고 빼요 (처음엔 camps.json의 defaultPicks) */
const isPick=d=>(picks||new Set(DEFAULT_PICKS)).has(d.id);
/* ---------- 조건 직접 고치기 ---------- */
/* 항목별로 확인한 값을 바로 고르는 칩: [보이는 글자, 저장할 값, 상태] */
const EPRESET={
  w:[["600W","600W","ok"],["1kW","1000W (1kW)","ok"],["1.1kW","1100W","ok"],["1.5kW 이상","1500W 이상","ok"],["전기 없음","전기 없음","no"]],
  fire:[["화로대 OK","화로대 사용 가능","ok"],["장작 반입 OK","장작 가져가도 돼요","ok"],["장작은 현장 구매만","장작은 캠핑장에서 사야 해요","ok"],["숯만 가능","숯만 가능 (장작 불멍 금지)","no"],["불 금지","화기 금지","no"]],
  mt:[["22시~07시","22:00 ~ 다음날 07:00","ok"],["22시~08시","22:00 ~ 다음날 08:00","ok"],["23시~07시","23:00 ~ 다음날 07:00","ok"],["23시~08시","23:00 ~ 다음날 08:00","ok"]],
  auto:[["차 옆 주차","차를 사이트 옆에","ok"],["일부 사이트만","일부 사이트만 차 옆 주차","check"],["주차장에서 걸어서","주차장에서 걸어서 이동","no"]],
  fence:[["펜스 있음","펜스 있어요","ok"],["일부 사이트만","일부 사이트만 펜스","check"],["펜스 없음","펜스 없어요","no"]],
  heat:[["등유난로 대여","등유난로 대여","ok"],["전기난로 대여","전기난로 대여","ok"],["대여 없음","난로 대여 없음","no"]],
  day:[["당일 OK","당일(캠프닉) 이용 가능","ok"],["1박 결제 후 당일","1박으로 결제하고 당일만 써요","ok"],["당일 안 됨","당일 이용 안 돼요","no"]],
  dog2:[["2마리 OK","2마리 동반 OK","ok"],["소형견만","소형견만 가능","ok"],["1마리만","1마리만 가능","no"],["반려견 불가","반려견 동반 불가","no"]],
  dog:[["반려견 OK","반려견 동반 OK","ok"],["반려견 불가","반려견 동반 불가","no"]],
  cook:[["버너 OK","버너 취사 가능","ok"],["취사 금지","취사 금지","no"]],
  tarp:[["타프 OK","타프 칠 수 있어요","ok"],["그늘막만","그늘막만 가능","check"],["텐트·타프 금지","텐트·타프 금지","no"]],
  toilet:[["화장실 가까움","화장실 가까워요","ok"],["조금 걸어요","화장실까지 조금 걸어요","check"],["화장실 없음","화장실 없어요","no"]],
  park:[["바로 앞 주차","바로 앞에 주차","ok"],["조금 걸어요","주차하고 조금 걸어요","check"],["주차 어려움","주차가 어려워요","no"]],
};
const ECUR={ppl:d=>pplText(d),guest:d=>d.guestT||(d.ppl||{}).guestT,w:d=>d.w,fire:d=>d.fireT,sz:d=>d.sz,mt:d=>d.mt,auto:d=>d.autoT,fence:d=>d.fenceT,heat:d=>d.heat&&d.heat.t,day:d=>d.dayT,dog2:d=>d.dogT};
const EHINT={w:"예: 1100W (12/11 전화) · 숫자에 W를 붙이면 전기 계산에 반영돼요",sz:"예: 데크 6×8m",mt:"예: 22:00 ~ 다음날 08:00"};
/* 인원은 캠핑장마다 달라서 숫자로 적어요: 기준 몇 명 · 최대 몇 명 · 추가 요금 */
const numIn=s=>{const m=String(s||"").match(/\d+/g);return m?m.map(Number):[]};
function pplCompose(b,m,mode,fee){return [b?`기준 ${b}명`:"",m?`최대 ${m}명`:"",mode==="no"?"추가 인원 불가":mode==="free"?"추가 인원 무료":mode==="fee"&&fee?`추가 1인 ${Number(fee).toLocaleString("ko-KR")}원`:""].filter(Boolean).join(" · ")}
function editPpl(id,label){const d=all().find(x=>x.id===id);if(!d)return;const cur=(edits[id]||{}).ppl||{};const p=d.ppl||{};
  const sum=a=>a.length?a.reduce((x,y)=>x+y,0):"";
  const b=cur.b!=null?cur.b:sum(numIn(p.base).slice(0,2)),m=cur.m!=null?cur.m:(numIn(p.max)[0]||""),
    fee0=numIn((p.add||"").replace(/,/g,"")).find(n=>n>=1000)||"",mode=cur.mode||(/불가/.test(p.add||"")?"no":fee0?"fee":"");const fee=cur.fee!=null?cur.fee:fee0;
  const mo=(v,l)=>`<label class="eopt ${v==="no"?"no":"ok"}"><input type="radio" name="pmode" value="${v}" ${mode===v?"checked":""}><span>${l}</span></label>`;
  openSheet(`${label} 고치기`,`<form class="eform" data-psave="${id}"><p class="hint" style="margin:0 0 12px">${esc(d.n)} · 전화나 예약 화면에서 확인한 숫자를 적어요.</p>
    ${pplText(d)?`<p class="enow">지금 정보 <b>${esc(pplText(d))}</b></p>`:""}
    <div class="pgrid"><label class="elabel">기준 인원<span class="pin"><input name="pb" type="number" inputmode="numeric" min="1" max="30" value="${esc(String(b))}" placeholder="4"><em>명</em></span></label>
    <label class="elabel">최대 인원<span class="pin"><input name="pm" type="number" inputmode="numeric" min="1" max="40" value="${esc(String(m))}" placeholder="6"><em>명</em></span></label></div>
    <p class="elabel" style="margin:14px 0 8px">인원 추가</p>
    <div class="eopts">${mo("fee","💸 1인 요금")}${mo("free","무료")}${mo("no","❌ 추가 불가")}</div>
    <label class="elabel pfee" ${mode==="fee"?"":"hidden"}>1인당 추가 요금<span class="pin"><input name="pf" type="number" inputmode="numeric" min="0" step="1000" value="${esc(String(fee))}" placeholder="10000"><em>원</em></span></label>
    <label class="elabel" style="margin-top:12px">인원 메모 <small>(선택 · 예: 성인2+아이2, 아이는 5천 원)</small><input name="pn" maxlength="60" value="${esc(cur.note||"")}"></label>
    <h3 class="esec">🙋 방문객 (친구 초대)</h3>
    ${guestFields(d,(edits[id]||{}).guest||{})}
    <p class="hint pprev" style="margin:12px 0 0">저장하면: <b>-</b></p>
    <div class="ebtns"><button type="button" class="sbtn ghost" data-eback="${id}" style="margin-right:auto">‹ 취소</button>${edits[id]&&(edits[id].ppl||edits[id].guest)?`<button type="button" class="sbtn ghost" data-ereset="${id}" data-ek="ppl">원래대로</button>`:""}<button type="submit" class="sbtn">저장</button></div></form>`);sheetBack=id;pplPrev(document.querySelector("[data-psave]"))}
function pplPrev(f){const mode=(f.querySelector('input[name="pmode"]:checked')||{}).value||"";f.querySelector(".pfee").hidden=mode!=="fee";
  let t=pplCompose(f.pb.value,f.pm.value,mode,f.pf.value);if(f.pn.value.trim())t=[t,f.pn.value.trim()].filter(Boolean).join(" · ");
  const v=gRead(f);f.querySelector(".gmore").hidden=v.ok!=="ok";f.querySelector(".gfee").hidden=v.mode!=="fee";
  f.querySelector(".pprev b").textContent=[t,v.ok?guestCompose(v.ok,v.mode,v.fee,v.out,v.note):""].filter(Boolean).join(" · ")||"-"}
document.addEventListener("input",e=>{const f=e.target.closest("[data-psave]");if(f)pplPrev(f)});
document.addEventListener("submit",e=>{const f=e.target.closest("[data-psave]");if(!f)return;e.preventDefault();
  const id=f.dataset.psave,mode=(f.querySelector('input[name="pmode"]:checked')||{}).value||"";
  const b=f.pb.value?+f.pb.value:"",m=f.pm.value?+f.pm.value:"",fee=mode==="fee"&&f.pf.value?+f.pf.value:"";
  if(b&&m&&m<b){toast("최대 인원이 기준 인원보다 적어요");return}
  if(mode==="fee"&&!fee){toast("1인당 추가 요금을 적어주세요");return}
  const note=f.pn.value.trim().slice(0,60);let t=pplCompose(b,m,mode,fee);if(note)t=[t,note].filter(Boolean).join(" · ");
  const v=gRead(f);if(v.ok==="ok"&&v.mode==="fee"&&!v.fee){toast("방문객 1인 요금을 적어주세요");return}
  if(!t&&!v.ok){toast("인원이나 방문객 중 하나는 적어주세요");return}
  if(v.ok){const today0=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);edits[id]={...(edits[id]||{}),guest:{st:v.ok,t:guestCompose(v.ok,v.mode,v.fee,v.out,v.note).slice(0,80),ok:v.ok,mode:v.mode,fee:v.fee?+v.fee:"",out:v.out,note:v.note.slice(0,40),at:today0}}}
  if(!t){commit();render();detail(id);toast("방문객 정보를 바꿨어요");return}
  const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  edits[id]={...(edits[id]||{}),ppl:{st:"ok",t,b,m,mode,fee,note,at:today}};commit();render();detail(id);toast("내가 확인한 인원으로 바꿨어요")});
/* 사이트 크기: 바닥별로 줄을 나눠 가로×세로를 적어요 */
const FLOORS=["데크","파쇄석","잔디","마사토","흙","자갈","모래"];
function szParse(s){s=s||"";const out=[];const re=/(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)\s*m?/g;let m,last="",prev=0;
  while((m=re.exec(s))&&out.length<6){const before=s.slice(prev,m.index);const fs=before.match(/데크|파쇄석|잔디|마사토|흙|자갈|모래/g);if(fs)last=fs[fs.length-1];
    const zone=(before.match(/([A-Z가-힣]{1,4}\s?(?:구역|존|사이트))/)||[])[1]||"";out.push({f:last,w:m[1],h:m[2],n:zone});prev=re.lastIndex}return out}
const szLine=r=>[r.f,r.w&&r.h?`${r.w}×${r.h}m`:"",r.n?`(${r.n})`:""].filter(Boolean).join(" ");
function szRow(r,i){return `<div class="szrow" data-i="${i}"><select name="sf" aria-label="바닥">${["",...FLOORS].map(f=>`<option value="${f}" ${r.f===f?"selected":""}>${f||"바닥"}</option>`).join("")}</select>
  <span class="pin"><input name="sw" type="number" inputmode="decimal" step="0.1" min="1" max="30" value="${esc(String(r.w||""))}" placeholder="가로" aria-label="가로"><em>×</em><input name="sh" type="number" inputmode="decimal" step="0.1" min="1" max="30" value="${esc(String(r.h||""))}" placeholder="세로" aria-label="세로"><em>m</em></span>
  <input name="sn" maxlength="20" value="${esc(r.n||"")}" placeholder="구역·메모 (예: A구역)" aria-label="구역·메모"><button type="button" class="szdel" data-szdel aria-label="이 줄 지우기">✕</button></div>`}
function editSz(id,label){const d=all().find(x=>x.id===id);if(!d)return;const cur=(edits[id]||{}).sz||{};
  let rows=cur.rows||szParse(d.sz);if(!rows.length)rows=[{f:"",w:"",h:"",n:""}];
  openSheet(`${label} 고치기`,`<form class="eform" data-szsave="${id}"><p class="hint" style="margin:0 0 12px">${esc(d.n)} · 바닥 종류마다 한 줄씩, 가로×세로를 m로 적어요.</p>
    ${d.sz?`<p class="enow">지금 정보 <b>${esc(d.sz)}</b></p>`:""}
    <div class="szrows">${rows.map(szRow).join("")}</div>
    <button type="button" class="sbtn ghost" data-szadd style="margin-top:8px">＋ 바닥 추가</button>
    <p class="hint szprev" style="margin:12px 0 0">저장하면: <b>${esc(rows.map(szLine).filter(Boolean).join(" · ")||"-")}</b></p>
    <div class="ebtns"><button type="button" class="sbtn ghost" data-eback="${id}" style="margin-right:auto">‹ 취소</button>${edits[id]&&edits[id].sz?`<button type="button" class="sbtn ghost" data-ereset="${id}" data-ek="sz">원래대로</button>`:""}<button type="submit" class="sbtn">저장</button></div></form>`);sheetBack=id}
const szRead=f=>[...f.querySelectorAll(".szrow")].map(r=>({f:r.querySelector('[name=sf]').value,w:r.querySelector('[name=sw]').value,h:r.querySelector('[name=sh]').value,n:r.querySelector('[name=sn]').value.trim()}));
const szPrev=f=>{f.querySelector(".szprev b").textContent=szRead(f).map(szLine).filter(Boolean).join(" · ")||"-"};
document.addEventListener("click",e=>{const f=e.target.closest("[data-szsave]");if(!f)return;
  if(e.target.closest("[data-szadd]")){const box=f.querySelector(".szrows");if(box.children.length>=6){toast("바닥은 6줄까지 적을 수 있어요");return}box.insertAdjacentHTML("beforeend",szRow({f:"",w:"",h:"",n:""},box.children.length));szPrev(f)}
  else if(e.target.closest("[data-szdel]")){const box=f.querySelector(".szrows");if(box.children.length>1)e.target.closest(".szrow").remove();else box.querySelectorAll("input").forEach(i=>i.value="");szPrev(f)}});
document.addEventListener("input",e=>{const f=e.target.closest("[data-szsave]");if(f)szPrev(f)});
document.addEventListener("change",e=>{const f=e.target.closest("[data-szsave]");if(f)szPrev(f)});
document.addEventListener("submit",e=>{const f=e.target.closest("[data-szsave]");if(!f)return;e.preventDefault();const id=f.dataset.szsave;
  const rows=szRead(f).filter(r=>r.w||r.h||r.f||r.n);if(rows.some(r=>(r.w&&!r.h)||(!r.w&&r.h))){toast("가로와 세로를 둘 다 적어주세요");return}
  if(!rows.length){toast("한 줄은 적어주세요");return}
  const t=rows.map(szLine).join(" · ").slice(0,80);const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  edits[id]={...(edits[id]||{}),sz:{st:"ok",t,rows,at:today}};commit();render();detail(id);toast("사이트 크기를 바꿨어요")});

/* 방문객: 가능 여부 · 1인 요금 · 퇴장 시간 */
function guestCompose(ok,mode,fee,out,note){if(ok==="no")return ["방문객 금지",note].filter(Boolean).join(" · ");if(ok==="check")return ["방문객 확인 필요",note].filter(Boolean).join(" · ");
  return ["방문객 가능",mode==="free"?"무료":mode==="fee"&&fee?`1인 ${Number(fee).toLocaleString("ko-KR")}원`:"",out?`${out} 전 퇴장`:"",note].filter(Boolean).join(" · ")}
function guestFields(d,cur){const p=d.ppl||{};const g0=d.guestT||p.guestT||"";
  const ok=cur.ok||(p.guest==="ok"||p.guest==="no"?p.guest:"");const fee0=(numIn(g0.replace(/,/g,"")).find(n=>n>=1000))||"";
  const mode=cur.mode||(/무료/.test(g0)?"free":fee0?"fee":"");const fee=cur.fee!=null?cur.fee:fee0;
  const t0=(g0.match(/(\d{1,2})\s*시\s*(?:전|까지|이전)?\s*(?:퇴|나)/)||g0.match(/(\d{1,2})\s*시\s*(?:전|까지)/)||[])[1];const out=cur.out!=null?cur.out:(t0?`${String(t0).padStart(2,"0")}:00`:"");
  const r=(n,v,l,c)=>`<label class="eopt ${c}"><input type="radio" name="${n}" value="${v}" ${(n==="gok"?ok:mode)===v?"checked":""}><span>${l}</span></label>`;
  return `<div class="eopts">${r("gok","ok","✅ 가능","ok")}${r("gok","check","❓ 물어보기","check")}${r("gok","no","❌ 금지","no")}</div>
    <div class="gmore" ${ok==="ok"?"":"hidden"}>
      <p class="elabel" style="margin:4px 0 8px">방문객 요금</p>
      <div class="eopts" style="grid-template-columns:1fr 1fr">${r("gmode","free","무료","ok")}${r("gmode","fee","💸 1인 요금","ok")}</div>
      <label class="elabel gfee" ${mode==="fee"?"":"hidden"}>1인 요금<span class="pin"><input name="gf" type="number" inputmode="numeric" min="0" step="1000" value="${esc(String(fee))}" placeholder="10000"><em>원</em></span></label>
      <label class="elabel" style="margin-top:12px">퇴장 시간 <small>(몇 시 전에 나가야 하는지)</small><input name="go" type="time" value="${esc(out)}"></label>
    </div>
    <label class="elabel" style="margin-top:12px">방문객 메모 <small>(선택 · 예: 관리실에 미리 알리기, 주말 금지)</small><input name="gn" maxlength="40" value="${esc(cur.note||"")}"></label>`}
function editGuest(id,label){const d=all().find(x=>x.id===id);if(!d)return;const cur=(edits[id]||{}).guest||{};const p=d.ppl||{};const g0=d.guestT||p.guestT||"";
  const ok=cur.ok||(p.guest==="ok"||p.guest==="no"?p.guest:"");const fee0=(numIn(g0.replace(/,/g,"")).find(n=>n>=1000))||"";
  const mode=cur.mode||(/무료/.test(g0)?"free":fee0?"fee":"");const fee=cur.fee!=null?cur.fee:fee0;
  const t0=(g0.match(/(\d{1,2})\s*시\s*(?:전|까지|이전)?\s*(?:퇴|나)/)||g0.match(/(\d{1,2})\s*시\s*(?:전|까지)/)||[])[1];const out=cur.out!=null?cur.out:(t0?`${String(t0).padStart(2,"0")}:00`:"");
  const r=(n,v,l,c)=>`<label class="eopt ${c}"><input type="radio" name="${n}" value="${v}" ${(n==="gok"?ok:mode)===v?"checked":""}><span>${l}</span></label>`;
  openSheet(`${label} 고치기`,`<form class="eform" data-gsave="${id}"><p class="hint" style="margin:0 0 12px">${esc(d.n)} · 친구를 불러도 되는지 확인한 대로 적어요.</p>
    ${g0?`<p class="enow">지금 정보 <b>${esc(g0)}</b></p>`:""}
    <div class="eopts">${r("gok","ok","✅ 가능","ok")}${r("gok","check","❓ 물어보기","check")}${r("gok","no","❌ 금지","no")}</div>
    <div class="gmore" ${ok==="ok"?"":"hidden"}>
      <p class="elabel" style="margin:4px 0 8px">방문객 요금</p>
      <div class="eopts" style="grid-template-columns:1fr 1fr">${r("gmode","free","무료","ok")}${r("gmode","fee","💸 1인 요금","ok")}</div>
      <label class="elabel gfee" ${mode==="fee"?"":"hidden"}>1인 요금<span class="pin"><input name="gf" type="number" inputmode="numeric" min="0" step="1000" value="${esc(String(fee))}" placeholder="10000"><em>원</em></span></label>
      <label class="elabel" style="margin-top:12px">퇴장 시간 <small>(몇 시 전에 나가야 하는지)</small><input name="go" type="time" value="${esc(out)}"></label>
    </div>
    <label class="elabel" style="margin-top:12px">메모 <small>(선택 · 예: 관리실에 미리 알리기, 주말 금지)</small><input name="gn" maxlength="40" value="${esc(cur.note||"")}"></label>
    <p class="hint gprev" style="margin:12px 0 0">저장하면: <b>${esc(guestCompose(ok,mode,fee,out,cur.note||"")||"-")}</b></p>
    <div class="ebtns"><button type="button" class="sbtn ghost" data-eback="${id}" style="margin-right:auto">‹ 취소</button>${edits[id]&&edits[id].guest?`<button type="button" class="sbtn ghost" data-ereset="${id}" data-ek="guest">원래대로</button>`:""}<button type="submit" class="sbtn">저장</button></div></form>`);sheetBack=id}
const gRead=f=>({ok:(f.querySelector('input[name="gok"]:checked')||{}).value||"",mode:(f.querySelector('input[name="gmode"]:checked')||{}).value||"",fee:f.gf.value,out:f.go.value,note:f.gn.value.trim()});
document.addEventListener("input",e=>{const f=e.target.closest("[data-gsave]");if(!f)return;const v=gRead(f);
  f.querySelector(".gmore").hidden=v.ok!=="ok";f.querySelector(".gfee").hidden=v.mode!=="fee";
  f.querySelector(".gprev b").textContent=guestCompose(v.ok,v.mode,v.fee,v.out,v.note)||"-"});
document.addEventListener("submit",e=>{const f=e.target.closest("[data-gsave]");if(!f)return;e.preventDefault();const id=f.dataset.gsave;const v=gRead(f);
  if(!v.ok){toast("가능 · 물어보기 · 금지 중 하나를 골라주세요");return}
  if(v.ok==="ok"&&v.mode==="fee"&&!v.fee){toast("1인 요금을 적어주세요");return}
  const t=guestCompose(v.ok,v.mode,v.fee,v.out,v.note).slice(0,80);const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  edits[id]={...(edits[id]||{}),guest:{st:v.ok,t,ok:v.ok,mode:v.mode,fee:v.fee?+v.fee:"",out:v.out,note:v.note.slice(0,40),at:today}};commit();render();detail(id);toast("방문객 정보를 바꿨어요")});

function editCond(id,k,label){if(k==="ppl"){editPpl(id,label);return}if(k==="sz"){editSz(id,label);return}if(k==="guest"){editGuest(id,label);return}const d=all().find(x=>x.id===id);if(!d)return;const cur=(edits[id]||{})[k]||{};
  const now=(ECUR[k]&&ECUR[k](d))||"";const pre=EPRESET[k]||[];
  const opt=(v,l)=>`<label class="eopt ${v}"><input type="radio" name="est" value="${v}" ${cur.st===v?"checked":""}><span>${l}</span></label>`;
  openSheet(`${label} 고치기`,`<form class="eform" data-esave="${id}" data-ek="${k}"><p class="hint" style="margin:0 0 12px">${esc(d.n)} · 전화나 현장에서 확인한 대로 바꿔요. 평점·비교·필터에 바로 반영돼요.</p>
    ${now?`<p class="enow">지금 정보 <b>${esc(String(now))}</b></p>`:""}
    ${pre.length?`<p class="elabel" style="margin:0 0 8px">확인한 값 고르기</p><div class="echips" role="group" aria-label="${esc(label)} 값">${pre.map(([l,t,s])=>`<button type="button" class="echip" data-et="${esc(t)}" data-est="${s}" aria-pressed="${cur.t===t}">${esc(l)}</button>`).join("")}</div>`:""}
    <div class="eopts">${opt("ok","✅ 확인됨")}${opt("check","❓ 물어보기")}${opt("no","❌ 안 됨")}</div>
    <label class="elabel">${pre.length?"직접 쓰기":"한 줄 메모"} <small>(비워두면 원래 설명 유지)</small><input name="et" maxlength="80" value="${esc(cur.t||"")}" placeholder="${esc(EHINT[k]||"예: 텐트 옆 주차 OK (11/12 전화)")}"></label>
    <div class="ebtns"><button type="button" class="sbtn ghost" data-eback="${id}" style="margin-right:auto">‹ 취소</button>${edits[id]&&edits[id][k]?`<button type="button" class="sbtn ghost" data-ereset="${id}" data-ek="${k}">원래대로</button>`:""}<button type="submit" class="sbtn">저장</button></div></form>`);sheetBack=id}
document.addEventListener("click",e=>{const t=e.target.closest("[data-eback]");if(t){sheetBack=null;detail(t.dataset.eback)}});
document.addEventListener("click",e=>{const c=e.target.closest(".echip");if(!c)return;const f=c.closest("form");
  f.et.value=c.dataset.et;const r=f.querySelector(`input[name="est"][value="${c.dataset.est}"]`);if(r)r.checked=true;
  f.querySelectorAll(".echip").forEach(b=>b.setAttribute("aria-pressed",b===c))});
document.addEventListener("input",e=>{if(e.target.name==="et"&&e.target.closest(".eform"))e.target.closest(".eform").querySelectorAll(".echip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.et===e.target.value))});
document.addEventListener("click",e=>{const t=e.target.closest("[data-econd],[data-ereset]");if(!t)return;
  if(t.dataset.econd){editCond(t.dataset.econd,t.dataset.ek,t.dataset.el);return}
  const id=t.dataset.ereset,k=t.dataset.ek;if(edits[id]){delete edits[id][k];if(k==="ppl")delete edits[id].guest;if(!Object.keys(edits[id]).length)delete edits[id]}commit();render();detail(id);toast("원래 정보로 되돌렸어요")});
document.addEventListener("submit",e=>{const f=e.target.closest("[data-esave]");if(!f)return;e.preventDefault();
  const st=(f.querySelector('input[name="est"]:checked')||{}).value;if(!st){toast("확인됨 · 물어보기 · 안 됨 중 하나를 골라주세요");return}
  const id=f.dataset.esave,k=f.dataset.ek;const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  edits[id]={...(edits[id]||{}),[k]:{st,t:f.et.value.trim().slice(0,80),at:today}};commit();render();detail(id);toast("내가 확인한 정보로 바꿨어요")});
/* ---------- 비교하기 ---------- */
function saveCmp(){try{localStorage.setItem("camp_note_cmp",JSON.stringify([...cmp]))}catch(e){}}
function toggleCmp(id){if(cmp.has(id))cmp.delete(id);else{if(cmp.size>=3){toast("비교는 3곳까지 담을 수 있어요");return}cmp.add(id)}saveCmp();
  document.querySelectorAll(`[data-cmp="${CSS.escape(id)}"]`).forEach(b=>{const on=cmp.has(id);b.setAttribute("aria-pressed",on);b.textContent=on?"✓ 비교 담음":(b.classList.contains("in")?"＋ 비교에 담기":"＋ 비교")});
  paintCmpBar();toast(cmp.has(id)?`비교에 담았어요 (${cmp.size}/3)`:"비교에서 뺐어요")}
function paintCmpBar(){let b=document.getElementById("cmpBar");
  if(!b){b=document.createElement("div");b.id="cmpBar";b.className="cmpbar";document.body.appendChild(b)}
  const ds=[...cmp].map(id=>all().find(x=>x.id===id)).filter(Boolean);
  b.hidden=!ds.length||view==="check";document.body.classList.toggle("hascmp",!b.hidden);
  b.innerHTML=`<span class="cmpn">⚖️ 비교 <b>${ds.length}</b>/3</span><span class="cmpnames">${ds.map(d=>esc(d.n)).join(" · ")}</span><button type="button" class="cmpclear" data-cmpclear>비우기</button><button type="button" class="cmpgo" data-cmpgo ${ds.length<2?"disabled":""}>${ds.length<2?"1곳 더 담기":"비교하기"}</button>`}
function compareSheet(){const ds=[...cmp].map(id=>all().find(x=>x.id===id)).filter(Boolean);if(ds.length<2)return;
  const best=(f,lo)=>{const v=ds.map(f);const ok=v.filter(x=>x!=null&&!isNaN(x));if(!ok.length)return v.map(()=>false);const b=lo?Math.min(...ok):Math.max(...ok);return v.map(x=>x===b&&ok.filter(y=>y===b).length<ds.length)};
  const stx={ok:"✅",check:"❓",no:"❌"};
  const sc=ds.map(d=>{const r=mine(d);return r?r.star:expected(d)}),bs=best((_,i)=>sc[i]);
  const mn=ds.map(d=>mins(d)||null),bm=best((_,i)=>mn[i],true);
  const pr=ds.map(d=>d.near?null:d.noji&&!d.p?0:d.p||null),bp=best((_,i)=>pr[i],true);
  const dogT=d=>{const t=d.nj||{};if(d.noji)return t.dog?`${stx[t.dog.st]} ${t.dog.st==="ok"?"가능":t.dog.st==="no"?"안 됨":"확인 필요"}`:"❓";if(d.solo)return dogOk(d)?"✅ 가능":d.dog2==="no"?"❌ 안 됨":"❓ 확인 필요";return `${stx[d.dog2||"check"]} ${d.dog2==="ok"?"2마리 OK":d.dog2==="no"?"안 됨":"확인 필요"}`};
  const fireT=d=>{if(d.noji){const c=(d.nj||{}).cook;return c?`${stx[c.st]} 버너 ${c.st==="ok"?"가능":c.st==="no"?"안 됨":"확인 필요"}`:"❓"}return `${stx[d.fire==="ok"?"ok":d.fire==="no"?"no":"check"]} ${d.fire==="ok"?"가능":d.fire==="no"?"안 됨":"확인 필요"}`};
  const rows=[
    ["⭐","평점",ds.map((d,i)=>`<b class="${bs[i]?"win":""}">${sc[i].toFixed(1)}</b><small>${mine(d)?"내 평점":"예상"}</small>`)],
    ["📍","거리",ds.map((d,i)=>`<b class="${bm[i]?"win":""}">${mn[i]?`약 ${mn[i]}분`:"?"}</b>`)],
    ["💸","가격",ds.map((d,i)=>`<b class="${bp[i]?"win":""}">${priceLbl(d)}</b><small>${esc((d.ps||"").slice(0,40))}</small>`)],
    ["🐶","반려견",ds.map(d=>dogT(d))],
    [ds.some(d=>d.noji)?"🍳":"🔥",ds.some(d=>d.noji)?"불·취사":"장작 불멍",ds.map(d=>fireT(d))],
    ["⚡","전기·난로",ds.map(d=>d.noji?"노지 (전기 없음)":[d.w?esc(d.w):"전기 확인 필요",d.heat&&d.heat.st==="ok"?"난로 대여":""].filter(Boolean).join(" · "))],
    ["🚗","차",ds.map(d=>d.noji?esc(((d.nj||{}).park||"").slice(0,30)):d.auto===true?"✅ 차 옆 주차":d.auto==="check"?"❓ 일부 사이트만":"❌ 따로 주차")],
    ["👍","좋은 점",ds.map(d=>esc(prosOf(d).join(" · ")||"-"))],
    ["⚠️","걸리는 점",ds.map(d=>{const c=conOf(d);return c?`<span class="${c.hard?"lose":""}">${esc(c.t)}</span>`:"-"})],
  ];
  openSheet("비교하기",`<div class="cmpwrap" style="--n:${ds.length}"><div class="cmpgrid">
    <div class="cmph"></div>${ds.map(d=>`<button type="button" class="cmpcol" data-open="${d.id}"><span class="ph">${thumb(d,"m")}</span><b>${esc(d.n)}</b></button>`).join("")}
    ${rows.map(([i,l,v])=>`<div class="cmpl"><span>${i}</span>${l}</div>${v.map(x=>`<div class="cmpv">${x}</div>`).join("")}`).join("")}
  </div></div><p class="hint">초록 글씨가 그 항목에서 가장 나은 곳이에요. 이름을 누르면 상세로 가요.</p><button type="button" class="link" data-cmpclear style="padding-left:0">비교함 비우기</button>`)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-cmp],[data-cmpgo],[data-cmpclear]");if(!t)return;e.stopPropagation();
  if(t.dataset.cmp)toggleCmp(t.dataset.cmp);else if(t.hasAttribute("data-cmpgo"))compareSheet();else{cmp.clear();saveCmp();paintCmpBar();if(sheetFor===null&&document.getElementById("sheetTitle").textContent==="비교하기")closeSheet();render()}},true);
function togglePick(id){if(!picks)picks=new Set(DEFAULT_PICKS);picks.has(id)?picks.delete(id):picks.add(id);commit();render();detail(id);toast(picks.has(id)?"💚 지쏘 픽에 넣었어요":"지쏘 픽에서 뺐어요")}
document.addEventListener("click",e=>{const t=e.target.closest("[data-pick-toggle]");if(t)togglePick(t.dataset.pickToggle)});
