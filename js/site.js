(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const NAV=[["halls.html","주제관"],["timeline.html","연표"],["mission.html","선교관"],["archive.html","사진기록실"],["media.html","영상·언론"]];
// header & footer
document.body.insertAdjacentHTML('afterbegin',`<div class="draft">시안(검토용) · 교회 확인 전 자료가 포함되어 있습니다 · 검색 노출 차단</div>
<header class="top"><div class="wrap"><a class="brand" href="index.html"><img src="img/logo.png" alt="전주 양정교회"><span>40주년 기념관</span></a>
<nav class="menu">${NAV.map(([h,t])=>`<a href="${h}" class="${location.pathname.endsWith(h)?'on':''}">${t}</a>`).join('')}</nav>
<button class="burger" aria-label="메뉴">☰</button></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap row"><div><b style="color:#efe6d6">전주 양정교회 40주년 기념관</b><br>1986–2026 · 보내는 교회, 이어지는 복음<br>사진·기록: 양정교회 · 제작: CTS 신앙의 유산</div>
<div><a href="https://www.ych.or.kr" target="_blank" rel="noopener">양정교회 홈페이지</a><br><a href="https://churchhistory.kr" target="_blank" rel="noopener">CTS 신앙의 유산</a></div></div></footer>
<div class="lb" id="lb"><button class="x" aria-label="닫기">×</button><button class="nav prev" aria-label="이전">‹</button><img alt=""><p></p><button class="nav next" aria-label="다음">›</button></div>
<div class="modal" id="vm"><button aria-label="닫기">×</button><div class="vid"></div></div>`);
$('.burger').onclick=()=>$('nav.menu').classList.toggle('open');
// lightbox
let LB=[],LI=0;const lb=$('#lb');
function show(i){LI=(i+LB.length)%LB.length;const p=LB[LI];$('img',lb).src='img/a/'+p.id+'.webp';$('p',lb).textContent=cap(p);lb.classList.add('on')}
window.openLB=(list,i)=>{LB=list;show(i)};
$('.x',lb).onclick=()=>lb.classList.remove('on');$('.prev',lb).onclick=()=>show(LI-1);$('.next',lb).onclick=()=>show(LI+1);
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(LI-1);if(e.key==='ArrowRight')show(LI+1)});
const vm=$('#vm');window.openVideo=id=>{$('.vid',vm).innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;vm.classList.add('on')};
$('button',vm).onclick=()=>{vm.classList.remove('on');$('.vid',vm).innerHTML=''};
$$('[data-video]').forEach(b=>b.onclick=e=>{e.preventDefault();openVideo(b.dataset.video)});
function clean(s){return (s||'').replace(/^(\d{3}(EOS|ND)\w*|새 폴더|알씨원본)$/i,'').replace(/^(19|20)\d{2}([\s.\-_년]+\d{1,2}([\s.\-_월]+\d{1,2}[일]?)?)?[\s.\-_]*/,'').replace(/^\d{1,2}[.\s]+(?=\D)/,'').replace(/^\d{4}\s+(?=\D)/,'').replace(/_/g,' ').trim()}
function cap(p){if(p.cap)return p.cap;const e=clean(p.event);return [p.year,e&&e!==p.year?e:'',/^(40주년|연도별)/.test(p.cat)?'':p.cat].filter(Boolean).join(' · ')}
window.cap=cap;
const P=window.PHOTOS||[];
function fig(p,list,i,cls){return `<figure data-i="${i}"><img loading="lazy" src="img/t/${p.id}.webp" width="${Math.round(p.w/3)}" height="${Math.round(p.h/3)}" alt="${cap(p)}"><figcaption>${cap(p)}</figcaption></figure>`}
function bindFigs(root,list){$$('figure',root).forEach(f=>f.onclick=()=>openLB(list,+f.dataset.i))}
function pick(list,n){if(list.length<=n)return list;const o=[];for(let i=0;i<n;i++)o.push(list[Math.floor((i+.5)*list.length/n)]);return o}
const land=p=>p.w>=p.h&&!p.bd;

if(page==='home'){
  // 첫 화면: 연도별 변화
  const HS=[["e1f61fc315","1986","첫 예배 두 달 반 뒤에 맞은 첫 성탄절","50% 40%"],["7f748a16e1","1994","송천동에 세운 첫 예배당","52% 50%"],["105b7b6001","2002","새로 지은 예배당","62% 50%"],["46b94bf796","2026","교육관을 더하고 리모델링을 마친 오늘","50% 50%"]];
  const hv=$('#hvid');
  if(hv){const b=$('#hps3'),st=matchMedia('(prefers-reduced-motion: reduce)').matches;const vb=matchMedia('(max-width:700px)').matches?hv.dataset.m:hv.dataset.w;hv.poster=vb+'.jpg';hv.src=vb+'.mp4';
    const ui=()=>{b.textContent=hv.paused?'▶':'Ⅱ';b.setAttribute('aria-label',hv.paused?'배경 영상 재생':'배경 영상 멈추기')};hv.onplay=hv.onpause=ui;if(!st)hv.play().catch(ui);ui();b.onclick=()=>hv.paused?hv.play():hv.pause();
    $('#yr4').innerHTML=HS.map(h=>`<a href="timeline.html"><img src="img/a/${h[0]}.webp" alt="${h[1]}년, ${h[2]}" loading="lazy" style="object-position:${h[3]}"><b>${h[1]}</b><span>${h[2]}</span></a>`).join('');}
  const hp=$('#hpic');if(hp){hp.innerHTML=HS.map((h,i)=>`<img src="img/a/${h[0]}.webp" alt="${h[1]}년, ${h[2]}" style="object-position:${h[3]}${i>1?';transform:scale(1.13);transform-origin:50% 0':''}" class="${i?'':'on'}" ${i?'loading="lazy"':'fetchpriority="high"'}>`).join('')+`<div class="hcap"><b></b><span></span></div><div class="hyr">${HS.map((h,i)=>`<button data-i="${i}" aria-label="${h[1]}년 사진 보기"><i></i>${h[1]}</button>`).join('')}<button class="hps" aria-label="자동 넘김 멈추기">Ⅱ</button></div>`;
  let hi=0,ht=null;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function hs(i){hi=(i+HS.length)%HS.length;$$('img',hp).forEach((m,n)=>{m.classList.toggle('on',n===hi);if(n===(hi+1)%HS.length)m.loading='eager'});$('.hcap b',hp).textContent=HS[hi][1];$('.hcap span',hp).textContent=HS[hi][2];$$('.hyr [data-i]',hp).forEach((b,n)=>{b.classList.toggle('on',n===hi);b.setAttribute('aria-pressed',n===hi)})}
  function hrun(on){clearInterval(ht);ht=on?setInterval(()=>hs(hi+1),5000):null;hp.classList.toggle('run',!!on);const p=$('.hps',hp);p.textContent=on?'Ⅱ':'▶';p.setAttribute('aria-label',on?'자동 넘김 멈추기':'자동 넘김 시작')}
  hs(0);hrun(!still);$$('.hyr [data-i]',hp).forEach(b=>b.onclick=()=>{hrun(false);hs(+b.dataset.i)});$('.hps',hp).onclick=()=>hrun(!ht);}
  const PH=P.filter(p=>!p.id.startsWith('n26_'));
  $('#idxRow').innerHTML=[["timeline.html","연표",TL.length+"개 장면","1892–2026"],["halls.html","주제관","5개의 방","사진으로 보는 40년"],["mission.html","선교관",Object.values(FAMILIES).filter(f=>f.card).length+"가정 · 지도","보낸 사람들"],["archive.html","사진기록실",P.length.toLocaleString()+"장","연대·주제별"],["media.html","영상·언론",(PRESS.length+VIDEOS.events.length+VIDEOS.sermons.length+1)+"건","실황·설교·기사"]].map(x=>`<a href="${x[0]}"><small>${x[3]}</small><b>${x[1]}</b><span>${x[2]}</span></a>`).join('');
  const E=[{d:"10.31 (토)",h:"설립 40주년 감사예배 · 임직 및 은퇴식 · 리모델링 준공감사",v:"2OpTds6kWbo",im:"img/a/n26_A93.webp",a:"https://www.todayn.net/news/articleView.html?idxno=431595"},
           {d:"11.01 (주일)",h:"교회설립 40주년 찬양예배 (워십플레이스)",v:"SphEQ0Q8LwQ",a:"https://www.todayn.net/news/articleView.html?idxno=431638"},
           {d:"11.04 (수)",h:"강충만·글로리아 선교사 파송예배 (케냐, 2세대)",v:"IXAYseD8RnM",im:"img/a/n26_B9.webp",a:"https://www.todayn.net/news/articleView.html?idxno=431713"}];
  $('#evs').innerHTML=E.map(e=>`<article class="evc"><button class="vt" data-video="${e.v}" aria-label="${e.h} 예배 실황 재생"><img loading="lazy" src="${e.im||`https://i.ytimg.com/vi/${e.v}/maxresdefault.jpg`}" alt=""><span class="pl"></span><em>예배 실황</em></button><small>2026.${e.d}</small><h3>${e.h}</h3><p><a class="lk" href="${e.a}" target="_blank" rel="noopener">투데이N 기사 ↗</a></p></article>`).join('');
  $$('#evs [data-video]').forEach(b=>b.onclick=()=>openVideo(b.dataset.video));
  const g40=["n26_A4","n26_A139","n26_A154","n26_A215","n26_A96","n26_A156","n26_B125","n26_B9"].map(id=>P.find(p=>p.id===id)).filter(Boolean);
  $('#pg40').innerHTML=g40.map((p,i)=>fig(p,g40,i)).join('');bindFigs($('#pg40'),g40);
  $('#halls').innerHTML=HALLS.map(h=>`<a class="hall reveal" href="halls.html#${h.id}"><img loading="lazy" src="img/a/${h.id==='h1'?REP.h1[1][0]:REP[h.id][0][0]}.webp" alt="" style="${h.id==='h2'?'object-position:50% 0;transform-origin:50% 0;height:122%':''}"><div class="c"><em>${h.n} · ${h.y}</em><h3>${h.h}</h3></div></a>`).join('');
  const IV=["choijh","shinh","kanghk","kimjj","kimdh","choihy","parkbk","yangso"].filter(k=>FAMILIES[k]&&FAMILIES[k].clip);
  function iv(k,play){const f=FAMILIES[k],c=f.clip;$('#ivmain').innerHTML=`<video controls playsinline preload="none" poster="video/iv/${k}.jpg" aria-label="${c[1]} 인터뷰"><source src="video/iv/${k}.mp4" type="video/mp4"><track kind="captions" srclang="ko" label="한국어" src="video/iv/${k}.vtt" default></video><div class="ivt"><small>${f.place} · ${c[1]}</small><h3>${c[0]}</h3><a class="lk" href="mission.html#${k}">이 가정의 이야기 보기</a></div>`;
    const v=$('#ivmain video');v.addEventListener('loadedmetadata',()=>{if(v.textTracks[0])v.textTracks[0].mode='showing'});$$('#ivlist button').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    if(play){v.play().catch(()=>{});if(innerWidth<900)$('#ivmain').scrollIntoView({behavior:'smooth',block:'center'})}}
  $('#ivlist').innerHTML=IV.map(k=>{const f=FAMILIES[k],c=f.clip;return `<button data-k="${k}"><img loading="lazy" src="video/iv/${k}.jpg" alt=""><span><b>${c[0]}</b><small>${c[1]} · ${f.place.split(' · ')[0]} · ${c[2]}</small></span></button>`}).join('');
  $$('#ivlist button').forEach(b=>b.onclick=()=>iv(b.dataset.k,true));iv(IV[0]);
  const rest=["parkjs","kangcm"].filter(k=>FAMILIES[k]&&!FAMILIES[k].clip);$('#ivmore').innerHTML=rest.length?'글과 사진으로 만나는 가정: '+rest.map(k=>`<a href="mission.html#${k}">${FAMILIES[k].name} (${FAMILIES[k].place})</a>`).join(', '):'';
  const arc=[["5579beb9e3","1986년. 한복을 입고 둥글게 선 야외예배"],["15344722c4","1987년 7월. 유초등부 수련회"],["7fd2a8d965","2000년 4월 23일. 새생명 초청잔치의 연주"],["5726571589","2005년 5월 6일. 전교인 체육대회"],["921780258e","2015년 10월 15일. 제28차 선교 바자회의 부엌"],["361c2fb82b","2016년 10월 2일. 설립 30주년에 함께 부른 찬양"]].map(([id,c])=>{const p=P.find(p=>p.id===id);return p&&Object.assign({},p,{cap:c})}).filter(Boolean);
  $('#pcount').textContent=P.length.toLocaleString();$('#pgArc').innerHTML=arc.map((p,i)=>fig(p,arc,i)).join('');bindFigs($('#pgArc'),arc);
  $('#press').innerHTML=PRESS.filter(x=>/양정|박재신/.test(x.title)).slice(-6).reverse().map(x=>`<a href="${x.url}" target="_blank" rel="noopener"><small>${x.date} · ${x.media}</small><b>${x.title}</b></a>`).join('');
}
if(page==='halls'){
  const by=id=>P.find(p=>p.id===id);const lists={};
  $('#hallsWrap').innerHTML=HALLS.map((h,n)=>{
    const L=REP[h.id].map(([id,c])=>{const p=by(id);return p?Object.assign({},p,{cap:c}):null}).filter(Boolean);lists[h.id]=L;
    const more=P.filter(p=>h.cats.includes(p.cat)&&(!p.year||(+p.year>=h.years[0]&&+p.year<=h.years[1]))).length;
    return `<section class="room${n%2?' flip':''}" id="${h.id}"><div class="wrap"><div class="rtxt"><div class="num">${h.n.replace('관','번째 방').replace(/^\d/,d=>['','첫','두','세','네','다섯'][d]+' ').replace('  ',' ')} · ${h.y}</div><h2>${h.h}</h2><p class="lead">${h.p}</p>
    <div class="facts">${h.facts.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div></div>
    <div class="rpho" data-h="${h.id}">${L.map((p,i)=>`<figure data-i="${i}" class="${i?'':'lead1'}"><img loading="lazy" src="img/${i?'t':'a'}/${p.id}.webp" alt="${p.cap}"><figcaption>${p.cap}</figcaption></figure>`).join('')}</div>
    <p class="rlink"><a class="lk" href="${h.id==='h3'?'mission.html':'timeline.html'}">${h.id==='h3'?'선교관에서 가정별 이야기 보기':'연표에서 앞뒤 사건 보기'}</a><a class="lk" href="archive.html#${encodeURIComponent(h.cats[0])}">사진기록실에서 더 보기 (${more}장)</a></p></div></section>`}).join('');
  $$('.rpho').forEach(r=>bindFigs(r,lists[r.dataset.h]));
  if(location.hash){const t=$(location.hash);if(t)setTimeout(()=>t.scrollIntoView(),100)}
}
if(page==='timeline'){
  const T=[...TL].sort((a,b)=>a.d.localeCompare(b.d));let f='전체';const MP=window.TLPH||{};
  const tags=['전체','창립','건축','선교','다음세대','섬김','교단'];
  $('#chips').innerHTML=tags.map(t=>`<button class="chip ${t==='전체'?'on':''}">${t}</button>`).join('');
  function draw(){let html='',dec='';const L=T.filter(e=>f==='전체'||e.t===f);const plist=[];
    L.forEach(e=>{const y=e.d.slice(0,4),d=y.slice(0,3)+'0';if(d!==dec){dec=d;html+=`<div class="dec">${d}s</div>`}
    const mp=[].concat(MP[e.d]||[]);let ph=mp[0]?P.find(p=>p.id===mp[0]):null;if(ph&&mp[1])ph=Object.assign({},ph,{cap:mp[1]});if(ph)plist.push(ph);
    html+=`<div class="ev${ph?'':' np'}"><div class="d">${e.d}</div><div><h3>${e.h}</h3><p>${e.p}</p><span class="tag">${e.t}</span>${e.chk?' <span class="tag chk">교회 확인 중</span>':''}</div>${ph?`<figure class="evf" data-i="${plist.length-1}"><img loading="lazy" src="img/t/${ph.id}.webp" alt="${cap(ph)}"${ph.h>ph.w?' style="object-position:50% 12%"':''}><figcaption>${cap(ph)}</figcaption></figure>`:''}</div>`});
    $('#tl').innerHTML=html;$$('#tl .evf').forEach(x=>x.onclick=()=>openLB(plist,+x.dataset.i))}
  $('#chips').onclick=e=>{if(!e.target.classList.contains('chip'))return;$$('.chip').forEach(c=>c.classList.remove('on'));e.target.classList.add('on');f=e.target.textContent;draw()};draw();
}
if(page==='archive'){
  const cats=['전체',...new Set(P.map(p=>p.cat))];let c=decodeURIComponent(location.hash.slice(1))||'전체';if(!cats.includes(c))c='전체';let dec='전체';
  const decs=['전체','1980','1990','2000','2010','2020'];
  function chips(){ $('#cats').innerHTML=cats.map(t=>`<button class="chip ${t===c?'on':''}" data-c="${t}">${t} ${t==='전체'?P.length:P.filter(p=>p.cat===t).length}</button>`).join('');
    $('#decs').innerHTML=decs.map(t=>`<button class="chip ${t===dec?'on':''}" data-d="${t}">${t==='전체'?'모든 시기':t+'년대'}</button>`).join('')}
  function draw(){chips();const L=P.filter(p=>(c==='전체'||p.cat===c)&&(dec==='전체'||(p.year&&p.year.slice(0,3)===dec.slice(0,3))));$('#cnt').textContent=L.length+'장';
    let n=0;const g=$('#grid');g.innerHTML='';let mb=$('#moreP');if(!mb){mb=document.createElement('button');mb.id='moreP';mb.className='btn';g.after(mb)}
    const add=()=>{const k=Math.min(L.length,n+60);const box=document.createElement('div');box.className='grid';box.innerHTML=L.slice(n,k).map((p,i)=>fig(p,L,n+i)).join('');g.appendChild(box);bindFigs(box,L);n=k;mb.style.display=n<L.length?'':'none';mb.textContent=`사진 더 보기 (${n} / ${L.length})`};mb.onclick=add;add()}
  $('#cats').onclick=e=>{if(e.target.dataset.c){c=e.target.dataset.c;draw()}};$('#decs').onclick=e=>{if(e.target.dataset.d){dec=e.target.dataset.d;draw()}};draw();
}
if(page==='mission'){
  const F=FAMILIES,C=COUNTRIES;
  const order=["choijh","parkjs","shinh","kimjj","kimdh","kanghk","choihy","kangcm","parkbk","yangso"];
  const cname=f=>(C[f.country]||{}).name||'';
  $('#fams').innerHTML=order.filter(k=>F[k]).map(k=>{const f=F[k];return `<article class="fam reveal" id="${k}"><button class="ph" data-k="${k}" aria-label="${f.name} 선교사 이야기 열기"><img loading="lazy" src="${f.card||f.portrait}" alt="${f.name} 선교사">${f.clip||f.yt?'<i class="pl"></i>':''}</button><div class="bd"><small>${f.place}${f.since?' · '+f.since+'년 ~':''}</small><h3>${f.name}</h3><p class="tg">${f.tag}</p><p>${f.short}</p><button class="more" data-k="${k}">${f.clip?`인터뷰 보기 ${f.clip[2]}`:'영상과 이야기 보기'}</button></div></article>`}).join('')
   +`<article class="fam secure"><small style="color:#d8b996">창의적 접근지역</small><h3>이름을 밝힐 수 없는 가정들</h3><p>현지 성도와 선교사의 안전을 위해 이름과 사역지, 사진을 싣지 않습니다. 지도에도 표시하지 않았습니다. 이 가정들을 위한 기도제목은 교회 안에서만 나눕니다.</p></article>`;
  // 상세 패널
  const dp=$('#detail');
  function openD(k){const f=F[k];if(!f)return;
    dp.querySelector('.dbody').innerHTML=`<div class="dhead"><img src="${f.card||f.portrait}" alt=""><div><small>${f.place.startsWith(cname(f))?'':cname(f)+' · '}${f.place}${f.since?' · '+f.since+'년 파송':''}</small><h2>${f.name}</h2><p class="tg">${f.tag}</p></div></div>
    ${f.clip?`<figure class="iv"><video controls playsinline preload="none" poster="video/iv/${k}.jpg"><source src="video/iv/${k}.mp4" type="video/mp4"><track kind="captions" srclang="ko" label="한국어" src="video/iv/${k}.vtt" default></video><figcaption><b>${f.clip[0]}</b>${f.clip[1]} · ${f.clip[2]}</figcaption></figure>`:''}
    ${f.yt?`<div class="yt dy">${[f.yt,f.yt2].filter(Boolean).map(y=>`<a href="https://www.youtube.com/watch?v=${y[0]}" data-v="${y[0]}"><img src="https://i.ytimg.com/vi/${y[0]}/hqdefault.jpg" alt=""><b>${y[1]}</b></a>`).join('')}</div>`:''}
    ${f.quote?`<blockquote>“${f.quote}”<cite>${f.quoteSrc||''}</cite></blockquote>`:''}
    ${(f.intro||[f.short]).map(p=>`<p>${p}</p>`).join('')}
    ${f.timeline?`<h4>걸어온 길</h4><ol class="dtl">${f.timeline.map(t=>`<li><b>${t[0]}</b>${t[1]}</li>`).join('')}</ol>`:''}
    ${f.ministry?`<h4>사역</h4><div class="dmin">${f.ministry.map(m=>`<div><b>${m[0]}</b>${m[1]}</div>`).join('')}</div>`:''}
    ${f.gallery&&f.gallery.length?`<h4>사역지에서</h4><div class="dgal">${f.gallery.map(g=>`<figure><img loading="lazy" src="${g[0]}" alt="${g[1]}"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>`:''}
    ${f.voices?`<h4>육성으로</h4>${f.voices.map(v=>`<blockquote class="sm">“${v[0]}”<cite>${v[1]}</cite></blockquote>`).join('')}`:''}
    ${f.prayers?`<h4>기도제목 <small>${f.prayerDate||''}</small></h4><ul class="dpr">${f.prayers.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
    <p class="dnote">인터뷰는 2026년 10~11월 양정교회에서 촬영했습니다. 영상과 소개 글은 선교사님과 교회의 확인을 거치는 중입니다.</p>`;
    dp.querySelectorAll('.dy a').forEach(a=>a.onclick=e=>{e.preventDefault();openVideo(a.dataset.v)});dp.querySelectorAll('video').forEach(v=>{v.addEventListener('loadedmetadata',()=>{if(v.textTracks[0])v.textTracks[0].mode='showing'})});dp.scrollTop=0;dp.classList.add('on');document.body.style.overflow='hidden';history.replaceState(null,'','#'+k)}
  function closeD(){dp.querySelectorAll('video').forEach(v=>v.pause());dp.classList.remove('on');document.body.style.overflow='';history.replaceState(null,'',location.pathname)}
  dp.querySelector('.dx').onclick=closeD;dp.onclick=e=>{if(e.target===dp)closeD()};document.addEventListener('keydown',e=>{if(e.key==='Escape')closeD()});
  $$('[data-k]').forEach(b=>b.onclick=()=>openD(b.dataset.k));
  if(location.hash&&F[location.hash.slice(1)])setTimeout(()=>openD(location.hash.slice(1)),300);
  $('#wall').innerHTML=WALL.map(w=>`<div><b>${w[0]}</b>${w[1]}</div>`).join('');
  // 지도
  if(window.d3&&window.topojson){fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r=>r.json()).then(w=>{
    const W=1000,H=520,VY=28,VH=390,svg=d3.select('#map').attr('viewBox',`0 ${VY} ${W} ${VH}`);const T=y=>((y-VY)/VH*100)+'%';
    const pr=d3.geoNaturalEarth1().rotate([-150,0]).fitExtent([[0,10],[W,H-10]],{type:'Sphere'});const pa=d3.geoPath(pr);
    const now=new Set(ROUTES.filter(r=>!r.past).map(r=>C[r.k]?String(C[r.k].iso).padStart(3,'0'):null));
    const pastIso={sg:'702',kg:'417',ph:'608',bd:'050',br:'076',cr:'188'};const past=new Set(ROUTES.filter(r=>r.past).map(r=>pastIso[r.k]));
    svg.append('path').attr('class','sphere').attr('d',pa({type:'Sphere'}));
    svg.append('g').selectAll('path').data(topojson.feature(w,w.objects.countries).features.filter(f=>f.id!=='010')).join('path').attr('d',pa).attr('class',d=>d.id==='410'?'home':now.has(d.id)?'on':past.has(d.id)?'past':'');
    const jj=pr([127.15,35.82]);const g=svg.append('g');
    const lab=$('#mapLabels');lab.innerHTML='';
    ROUTES.forEach((r,i)=>{const p=pr([r.lon,r.lat]);const dx=p[0]-jj[0],dy=p[1]-jj[1],d=Math.hypot(dx,dy);
      const cx=(jj[0]+p[0])/2+dy*.28*(dx<0?1:-1)*0+(-dy*.0),cy=(jj[1]+p[1])/2-Math.min(160,d*.32);
      const path=g.append('path').attr('class','route'+(r.past?' past':'')).attr('d',`M${jj[0]},${jj[1]} Q${cx},${cy} ${p[0]},${p[1]}`);
      const L=path.node().getTotalLength();path.attr('stroke-dasharray',r.past?'3 5':`${L} ${L}`).attr('stroke-dashoffset',r.past?0:L).style('animation-delay',(i*.18)+'s');
      g.append('circle').attr('class','pt'+(r.past?' past':'')).attr('cx',p[0]).attr('cy',p[1]).attr('r',r.past?3:5);
      g.append('line').attr('class','lead'+(r.past?' past':'')).attr('x1',p[0]).attr('y1',p[1]).attr('x2',r.lx).attr('y2',r.ly);const el=document.createElement(r.fam?'button':'div');el.className='ml'+(r.past?' past':'');el.style.left=(r.lx/W*100)+'%';el.style.top=T(r.ly);
      el.dataset.pos=r.pos||'';el.innerHTML=`<b>${r.name}</b><span>${r.y}</span><em>${r.who}</em>`;if(r.fam)el.onclick=()=>openD(r.fam);lab.appendChild(el)});
    g.append('circle').attr('class','jj-pulse').attr('cx',jj[0]).attr('cy',jj[1]).attr('r',9);g.append('circle').attr('class','jj').attr('cx',jj[0]).attr('cy',jj[1]).attr('r',6);
    const je=document.createElement('div');je.className='ml home';g.append('line').attr('class','lead').attr('x1',jj[0]).attr('y1',jj[1]).attr('x2',520).attr('y2',70);je.style.left=(520/W*100)+'%';je.style.top=T(70);je.innerHTML='<b>전주 양정교회</b><span>1986 ~</span><em>국내: 박병권 신승자 · 양승옥 이연숙 · 조이삭</em>';lab.appendChild(je);
    const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$('#mapWrap').classList.add('play');io2.disconnect()}}),{threshold:.3});io2.observe($('#mapWrap'));
    $('#mapList').innerHTML=ROUTES.map(r=>`<li class="${r.past?'p':''}"><b>${r.name}</b><span>${r.y} · ${r.who}</span></li>`).join('');window.__mapPts=ROUTES.map(r=>[r.k,...pr([r.lon,r.lat]).map(Math.round)]).concat([['jj',...jj.map(Math.round)]]);
  })}
}
if(page==='media'||page==='mission'){window.__card=1}
if(page==='media'){
  const cardP=(x)=>`<a href="https://www.youtube.com/watch?v=${x.id}" data-v="${x.id}"><img loading="lazy" src="${x.img||'https://i.ytimg.com/vi/'+x.id+'/hqdefault.jpg'}" alt=""><small>${x.d} · ${x.who}${x.where?' ('+x.where+')':''}</small><b>${x.t}</b></a>`;
  const card=(id,top,t,sub)=>`<a href="https://www.youtube.com/watch?v=${id}" data-v="${id}"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><small>${top}</small><b>${t}</b>${sub?`<span>${sub}</span>`:''}</a>`;
  $('#ytEv').innerHTML=VIDEOS.events.map(x=>card(x.id,x.d+' · '+x.ch,x.t)).join('');
  $('#ytSer').innerHTML=VIDEOS.sermons.map(x=>cardP(x,x.d+' · '+x.who+(x.where?' ('+x.where+')':''),x.t)).join('');
  $$('.yt a').forEach(a=>a.onclick=e=>{e.preventDefault();openVideo(a.dataset.v)});
  const L=PRESS.slice().sort((a,b)=>b.date.localeCompare(a.date));let t='전체';$('#pcnt').textContent=L.length+'건';
  const types=['전체',...new Set(L.map(x=>x.media))].slice(0,9);
  function draw(){$('#ptypes').innerHTML=types.map(x=>`<button class="chip ${x===t?'on':''}">${x}</button>`).join('');
    $('#plist').innerHTML=L.filter(x=>t==='전체'||x.media===t).map(x=>`<a href="${x.url}" target="_blank" rel="noopener"><small>${x.date}</small><small class="m">${x.media}</small><span><b>${x.title}</b></span></a>`).join('')}
  $('#ptypes').onclick=e=>{if(e.target.classList.contains('chip')){t=e.target.textContent;draw()}};draw();
}
if(page==='mission'&&window.VIDEOS){$('#ytSer').innerHTML=VIDEOS.sermons.map(x=>`<a href="https://www.youtube.com/watch?v=${x.id}" data-v="${x.id}"><img loading="lazy" src="${x.img||'https://i.ytimg.com/vi/'+x.id+'/hqdefault.jpg'}" alt=""><small>${x.d} · ${x.who}${x.where?' ('+x.where+')':''}</small><b>${x.t}</b></a>`).join('');$$('#ytSer a').forEach(a=>a.onclick=e=>{e.preventDefault();openVideo(a.dataset.v)})}
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
})();
