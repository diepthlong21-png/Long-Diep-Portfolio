(function(){
let S=window.PORTFOLIO_CONTENT;
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ARROW='<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 14h19M16 7l7 7-7 7" stroke-width="2"/></svg>';

function renderHome(){
  app.innerHTML=`<div class="wrap">
  <div class="top"><div class="dots" aria-hidden="true"></div><p class="mono tag" data-k="tag">${esc(S.tag)}</p></div>
  <header class="hero"><div>
    <p class="kicker" data-k="kicker">${esc(S.kicker)}</p>
    <h1 data-k="name">${esc(S.name)}</h1>
    <p class="role" data-k="role">${esc(S.role)}</p>
    <p class="pitch" data-k="pitch">${esc(S.pitch)}</p>
    <div class="lead"><span class="big" data-k="leadBig">${esc(S.leadBig)}</span><span class="from" data-k="leadFrom">${esc(S.leadFrom)}</span><p data-k="leadText">${esc(S.leadText)}</p></div>
  </div>
  <div class="contact" aria-label="Contact"><p class="mono" data-k="contactTitle">${esc(S.contactTitle)}</p>
    ${S.contact.map((r,i)=>`<div class="crow"><span class="ck" data-k="contact.${i}.0">${esc(r[0])}</span><span class="cv" data-k="contact.${i}.1">${esc(r[1])}</span><button type="button" class="rowctl" data-del="${i}" aria-label="Remove ${esc(r[0])} row">Remove</button></div>`).join('')}
    <button type="button" class="rowctl addrow" id="addrow">+ Add contact row</button>
  </div></header>
  <section class="goods" aria-labelledby="goods-title">
    <div class="goods-head"><div><p class="kicker" data-k="goodsKicker">${esc(S.goodsKicker)}</p><h2 id="goods-title" data-k="goodsTitle">${esc(S.goodsTitle)}</h2></div><p data-k="goodsIntro">${esc(S.goodsIntro)}</p></div>
    <div class="cards">${S.goods.map((g,i)=>`<a class="good" href="#${esc(g.id)}" data-i="${i}">
      <span class="n"><b>${String(i+1).padStart(2,'0')}</b><i>Good</i></span>
      <h3 data-k="goods.${i}.title">${esc(g.title)}</h3>
      <p class="desc" data-k="goods.${i}.desc">${esc(g.desc)}</p>
      <div><div class="stat"><strong data-k="goods.${i}.stat">${esc(g.stat)}</strong><span data-k="goods.${i}.statLabel">${esc(g.statLabel)}</span></div>
      <div class="go"><span data-k="goods.${i}.cta">${esc(g.cta)}</span>${ARROW}</div></div></a>`).join('')}</div>
    <p class="status" id="status" aria-live="polite"></p>
  </section>
  ${S.functions?`<section class="tools" aria-labelledby="tools-title">
    <div class="goods-head"><div><p class="kicker" data-k="functions.homeKicker">${esc(S.functions.homeKicker)}</p><h2 id="tools-title" data-k="functions.homeTitle">${esc(S.functions.homeTitle)}</h2></div><p data-k="functions.homeIntro">${esc(S.functions.homeIntro)}</p></div>
    ${S.functions.tools.map((t,i)=>`<a class="tool" href="#functions">${IM['fn'+i]?`<img src="${IM['fn'+i].src}" alt="${esc(t.name)} home screen" loading="lazy" decoding="async">`:''}<div class="tt"><b>05.${i+1}</b><h3 data-k="functions.tools.${i}.name">${esc(t.name)}</h3><p data-k="functions.tools.${i}.summary">${esc(t.summary)}</p><div class="go" style="display:flex;justify-content:space-between;align-items:center;font-family:var(--display);font-weight:500;font-size:15px;padding-top:6px"><span data-k="functions.tools.${i}.cta">${esc(t.cta)}</span>${ARROW}</div></div></a>`).join('')}
  </section>`:''}
  <footer class="mono"><span data-k="footerLeft">${esc(S.footerLeft)}</span><span data-k="footerRight">${esc(S.footerRight)}</span></footer>
  </div>`;
}

const IM=window.PORTFOLIO_IMAGES;
const LIVE=['expertise','networks','career','communication','functions'];
function route(){const h=(location.hash||'').slice(1);return LIVE.includes(h)?h:'home';}
function render(){ const r=route(); if(r==='expertise') renderExpertise(); else if(r==='networks') renderNetworks(); else if(r==='career') renderCareer(); else if(r==='communication') renderComm(); else if(r==='functions') renderFunctions(); else renderHome(); }
function renderExpertise(){
  const E=S.expertise;
  const layout=n=>n===2?['half','half']:n===5?['lead','half','half','half','half']:n===6?['lead','','','','half','half']:n===7?['lead','','','','','','']:['lead','',''];
  app.innerHTML=`<div class="wrap">
  <div class="top"><a class="back" href="#goods-title">${ARROW}<span data-k="expertise.back">${esc(E.back)}</span></a><div class="dots" aria-hidden="true" style="width:140px;height:56px"></div></div>
  <header class="vhero"><p class="kicker" data-k="expertise.kicker">${esc(E.kicker)}</p><h1 data-k="expertise.title">${esc(E.title)}</h1><p class="lede" data-k="expertise.lede">${esc(E.lede)}</p></header>
  <div class="vstats">${E.stats.map((r,i)=>`<div><strong data-k="expertise.stats.${i}.0">${esc(r[0])}</strong><span data-k="expertise.stats.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
  <nav class="vtoc" aria-label="Projects on this page">${E.sections.map(x=>`<a href="#" data-jump="${x.id}">${esc(x.title)}</a>`).join('')}</nav>
  ${E.sections.map((x,si)=>{const L=layout(x.imgs);return `<section class="proj${si%2?' flip':''}" id="p-${x.id}">
    <div class="ptext">
      <span class="num">${String(si+1).padStart(2,'0')}</span>
      <p class="ptag" data-k="expertise.sections.${si}.tag">${esc(x.tag)}</p>
      <h2 data-k="expertise.sections.${si}.title">${esc(x.title)}</h2>
      <p class="when" data-k="expertise.sections.${si}.when">${esc(x.when)}</p>
      <p class="body" data-k="expertise.sections.${si}.body">${esc(x.body)}</p>
      <h3>${esc(x.roleLabel||E.roleLabel)}</h3>
      <ul>${x.role.map((r,ri)=>`<li data-k="expertise.sections.${si}.role.${ri}">${esc(r)}</li>`).join('')}</ul>
      <h3 data-k="expertise.sections.${si}.partnersLabel">${esc(x.partnersLabel)}</h3>
      <div class="chips">${x.partners.map((c,ci)=>`<span class="chip" data-k="expertise.sections.${si}.partners.${ci}">${esc(c)}</span>`).join('')}</div>
    </div>
    <div class="gallery">${Array.from({length:x.imgs},(_,k)=>{const im=IM[x.id+k];return im?`<button type="button" class="${L[k]||''}" data-lb="${x.id}" data-n="${k}" aria-label="Open photo: ${esc(x.caps[k]||x.title)}"><img src="${im.src}" alt="${esc(x.caps[k]||x.title)}" width="${im.w}" height="${im.h}" loading="${si<1&&k<3?'eager':'lazy'}" decoding="async"></button>`:''}).join('')}</div>
  </section>`}).join('')}
  <div class="vnext"><a class="back" href="#goods-title">${ARROW}<span>${esc(E.back)}</span></a><span class="mono" style="color:var(--muted)">${esc(S.footerLeft)} · ${esc(S.footerRight)}</span></div>
  </div>`;
}
function galleryFor(id){
  const sec=S.expertise.sections.find(x=>x.id===id); if(sec) return {imgs:sec.imgs,caps:sec.caps,title:sec.title,key:id};
  const N=S.networks;
  if(id==='k12') return {imgs:N.s2.schools.length,caps:N.s2.schools.map(x=>x[0]),title:N.s2.title,key:'k12'};
  if(id==='comm') return {imgs:3,caps:S.communication.items.map(x=>x.title),title:S.communication.title,key:'cm'};
  if(id==='bd') return {imgs:N.s3.deals.length,caps:N.s3.deals.map(x=>x.title),title:N.s3.title,key:'bd'};
  return null;
}
function openLB(id,n){
  const sec=galleryFor(id);if(!sec)return;let i=n;
  const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo viewer');
  lb.innerHTML='<img alt=""><div class="bar"><span class="cap"></span><span style="display:flex;gap:8px"><button type="button" data-a="prev">Previous</button><button type="button" data-a="next">Next</button><button type="button" data-a="close">Close</button></span></div>';
  const show=()=>{const im=IM[(sec.key||id)+i];lb.querySelector('img').src=im.src;lb.querySelector('img').alt=sec.caps[i]||sec.title;lb.querySelector('.cap').textContent=`${sec.caps[i]||sec.title}  ·  ${i+1} / ${sec.imgs}`;};
  const close=()=>{lb.remove();document.removeEventListener('keydown',key);last&&last.focus();};
  const key=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight'){i=(i+1)%sec.imgs;show();}if(e.key==='ArrowLeft'){i=(i-1+sec.imgs)%sec.imgs;show();}};
  const last=document.activeElement;
  lb.addEventListener('click',e=>{const a=e.target.dataset.a;if(a==='close'||e.target===lb)close();if(a==='next'){i=(i+1)%sec.imgs;show();}if(a==='prev'){i=(i-1+sec.imgs)%sec.imgs;show();}});
  document.addEventListener('keydown',key);document.body.appendChild(lb);show();lb.querySelector('[data-a="close"]').focus();
}

function svgEl(tag,attrs,parent,text){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}
function vbar(x,y,w,h,r){r=Math.min(r,h,w/2);return `M${x},${y+h}V${y+r}Q${x},${y} ${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h}Z`;}
function drawNetCharts(){
  const c1=document.getElementById('c-conv'); if(c1){c1.innerHTML='';const W=460,H=250,L=36,B=210,T=22;c1.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const d=[['Tier 1',20,62],['Tier 2',33,90],['Tier 3',75,100],['All leads',31,40]];const y=v=>B-(v/100)*(B-T);
    [0,25,50,75,100].forEach(v=>{svgEl('line',{x1:L,x2:W,y1:y(v),y2:y(v),stroke:'#E7E7E8','stroke-width':1},c1);svgEl('text',{x:L-6,y:y(v)+4,'text-anchor':'end'},c1,v+'%');});
    const gw=(W-L)/d.length,bw=30;
    d.forEach((r,i)=>{const cx=L+gw*i+gw/2;[[r[1],'#3D3A3B','2025'],[r[2],'#ED1C2E','2026']].forEach((b,j)=>{const x=cx-bw-1+j*(bw+2);const p=svgEl('path',{d:vbar(x,y(b[0]),bw,B-y(b[0]),3),fill:b[1]},c1);svgEl('title',{},p,`${r[0]} · ${b[2]}: ${b[0]}%`);svgEl('text',{x:x+bw/2,y:y(b[0])-6,'text-anchor':'middle',class:'val'},c1,b[0]+'%');});
      svgEl('text',{x:cx,y:B+22,'text-anchor':'middle',class:i===3?'strong':''},c1,r[0]);});
    svgEl('line',{x1:L,x2:W,y1:B,y2:B,stroke:'#000','stroke-width':1},c1);}
  const c2=document.getElementById('c-growth'); if(c2){c2.innerHTML='';const W=460,H=250,B=210,T=26;c2.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const sc=v=>(v/40)*(B-T),bw=90;let x=70,h=sc(7);
    const p0=svgEl('path',{d:vbar(x,B-h,bw,h,3),fill:'#3D3A3B'},c2);svgEl('title',{},p0,'2025: 7 active partners');
    svgEl('text',{x:x+bw/2,y:B-h-8,'text-anchor':'middle',class:'val'},c2,'7');svgEl('text',{x:x+bw/2,y:B+22,'text-anchor':'middle'},c2,'2025');
    x=240;let base=B;[[21,'#ED1C2E','Tier 1'],[7,'#F58A94','Tier 2'],[8,'#FBD0D4','Tier 3']].forEach((t,i,a)=>{const hh=sc(t[0]),top=base-hh;
      const seg=i===a.length-1?svgEl('path',{d:vbar(x,top,bw,hh-2,3),fill:t[1]},c2):svgEl('rect',{x,y:top,width:bw,height:hh-2,fill:t[1]},c2);svgEl('title',{},seg,`2026 · ${t[2]}: ${t[0]} partners`);
      svgEl('text',{x:x+bw+10,y:top+hh/2+4},c2,`${t[0]} ${t[2]}`);base=top;});
    svgEl('text',{x:x+bw/2,y:base-10,'text-anchor':'middle',class:'val'},c2,'36');svgEl('text',{x:x+bw/2,y:B+22,'text-anchor':'middle',class:'strong'},c2,'2026');
    svgEl('line',{x1:40,x2:W-20,y1:B,y2:B,stroke:'#000','stroke-width':1},c2);
    svgEl('text',{x:195,y:B-sc(7)-34,'text-anchor':'middle',class:'strong'},c2,'5.1×');}
}
function renderNetworks(){
  const N=S.networks,A=N.s1,K=N.s2,D=N.s3,k='networks';
  app.innerHTML=`<div class="wrap">
  <div class="top"><a class="back" href="#goods-title">${ARROW}<span data-k="${k}.back">${esc(N.back)}</span></a><div class="dots" aria-hidden="true" style="width:140px;height:56px"></div></div>
  <header class="vhero"><p class="kicker" data-k="${k}.kicker">${esc(N.kicker)}</p><h1 data-k="${k}.title">${esc(N.title)}</h1><p class="lede" data-k="${k}.lede">${esc(N.lede)}</p></header>
  <nav class="vtoc" aria-label="Sections on this page">${[A,K,D].map((x,i)=>`<a href="#" data-jump="n${i+1}">${esc(x.tag)}</a>`).join('')}</nav>

  <section class="nsec" id="p-n1">
    <div class="nhead"><div><span class="num">${esc(A.num)}</span><p class="ptag mono" style="color:var(--muted);margin-top:6px" data-k="${k}.s1.tag">${esc(A.tag)}</p><h2 data-k="${k}.s1.title">${esc(A.title)}</h2></div><p class="body" data-k="${k}.s1.body">${esc(A.body)}</p></div>
    <div class="nstats">${A.stats.map((r,i)=>`<div><strong data-k="${k}.s1.stats.${i}.0">${esc(r[0])}</strong><span data-k="${k}.s1.stats.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
    <div class="stages" aria-label="How a lead becomes a partner">${A.stages.map((r,i)=>`<div class="stage"><span class="sn">Stage ${i+1}</span><b data-k="${k}.s1.stages.${i}.0">${esc(r[0])}</b><span data-k="${k}.s1.stages.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
    <div class="charts">
      <div class="chart-card"><h3 data-k="${k}.s1.chart1">${esc(A.chart1)}</h3><div class="legend"><span><i style="background:#3D3A3B"></i>2025</span><span><i style="background:#ED1C2E"></i>2026</span></div>
        <svg class="chart" id="c-conv" role="img" aria-label="Conversion by tier, 2025 to 2026: Tier 1 20% to 62%, Tier 2 33% to 90%, Tier 3 75% to 100%, all leads 31% to 40%"></svg><p class="note" data-k="${k}.s1.chart1note">${esc(A.chart1note)}</p></div>
      <div class="chart-card"><h3 data-k="${k}.s1.chart2">${esc(A.chart2)}</h3><div class="legend"><span><i style="background:#3D3A3B"></i>2025 total</span><span><i style="background:#ED1C2E"></i>Tier 1</span><span><i style="background:#F58A94"></i>Tier 2</span><span><i style="background:#FBD0D4"></i>Tier 3</span></div>
        <svg class="chart" id="c-growth" role="img" aria-label="Active partners: 7 in 2025, 36 in 2026 (21 Tier 1, 7 Tier 2, 8 Tier 3)"></svg><p class="note" data-k="${k}.s1.chart2note">${esc(A.chart2note)}</p></div>
    </div>
    <p class="sub" data-k="${k}.s1.logosTitle">${esc(A.logosTitle)}</p>
    <div class="logos">${A.logos.map((n,i)=>{const lg=IM['logo_'+i];return `<div class="logo">${lg?`<img src="${lg.src}" alt="${esc(n)}">`:`<span data-k="${k}.s1.logos.${i}">${esc(n)}</span>`}</div>`}).join('')}</div>
  </section>

  <section class="nsec" id="p-n2">
    <div class="nhead"><div><span class="num">${esc(K.num)}</span><p class="ptag mono" style="color:var(--muted);margin-top:6px" data-k="${k}.s2.tag">${esc(K.tag)}</p><h2 data-k="${k}.s2.title">${esc(K.title)}</h2></div><p class="body" data-k="${k}.s2.body">${esc(K.body)}</p></div>
    <div class="schools">${K.schools.map((r,i)=>{const im=IM['k12'+i];return `<div class="school">${im?`<button type="button" data-lb="k12" data-n="${i}" aria-label="Open photo: ${esc(r[0])}"><img src="${im.src}" alt="${esc(r[0])}" loading="lazy" decoding="async"></button>`:''}<b data-k="${k}.s2.schools.${i}.0">${esc(r[0])}</b><span data-k="${k}.s2.schools.${i}.1">${esc(r[1])}</span></div>`}).join('')}</div>
  </section>

  <section class="nsec" id="p-n3">
    <div class="nhead"><div><span class="num">${esc(D.num)}</span><p class="ptag mono" style="color:var(--muted);margin-top:6px" data-k="${k}.s3.tag">${esc(D.tag)}</p><h2 data-k="${k}.s3.title">${esc(D.title)}</h2></div><p class="body" data-k="${k}.s3.body">${esc(D.body)}</p></div>
    <div class="deals">${D.deals.map((x,i)=>{const im=IM['bd'+i];return `<article class="deal">${im?`<button type="button" data-lb="bd" data-n="${i}" aria-label="Open poster: ${esc(x.title)}"><img src="${im.src}" alt="${esc(x.title)} offer poster" loading="lazy" decoding="async"></button>`:''}
      <div style="display:grid;gap:10px;align-content:start"><span class="dv" data-k="${k}.s3.deals.${i}.value">${esc(x.value)}</span><h3 data-k="${k}.s3.deals.${i}.title">${esc(x.title)}</h3><p data-k="${k}.s3.deals.${i}.body">${esc(x.body)}</p><span class="meta" data-k="${k}.s3.deals.${i}.meta">${esc(x.meta)}</span></div></article>`}).join('')}</div>
  </section>

  <div class="vnext"><a class="back" href="#goods-title">${ARROW}<span>${esc(N.back)}</span></a><span class="mono" style="color:var(--muted)">${esc(S.footerLeft)} · ${esc(S.footerRight)}</span></div>
  </div>`;
  drawNetCharts();
}


function hbarsSVG(id,rows,o={}){
  const s=document.getElementById(id);if(!s)return;s.innerHTML='';const W=460,lw=o.lw||160,rh=o.rh||34,T=6;const H=T+rows.length*rh+(o.ref!=null?26:8);
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);const max=o.max||Math.max(...rows.map(r=>r[1]));const sc=v=>(v/max)*(W-lw-70);
  if(o.ref!=null){const rx=lw+sc(o.ref);svgEl('line',{x1:rx,x2:rx,y1:T-2,y2:T+rows.length*rh,stroke:'#000','stroke-width':2,'stroke-dasharray':'4 3'},s);svgEl('text',{x:rx+5,y:T+rows.length*rh+16,class:'val'},s,o.refLabel);}
  rows.forEach((r,i)=>{const y=T+i*rh;svgEl('text',{x:lw-10,y:y+rh/2+5,'text-anchor':'end'},s,r[0]);
    const w=Math.max(sc(r[1]),2),h=rh-12,x=lw,yy=y+6,rr=Math.min(3,w);
    const p=svgEl('path',{d:`M${x},${yy}H${x+w-rr}Q${x+w},${yy} ${x+w},${yy+rr}V${yy+h-rr}Q${x+w},${yy+h} ${x+w-rr},${yy+h}H${x}Z`,fill:r[2]||'#ED1C2E'},s);
    svgEl('title',{},p,`${r[0]}: ${r[3]||r[1]}`);svgEl('text',{x:x+w+8,y:y+rh/2+5,class:'val'},s,r[3]||String(r[1]));});
}
function renderCareer(){
  const C=S.career,A=C.s1,B=C.s2,W=C.s3,k='career';
  const head=(x,n)=>`<div class="nhead"><div><span class="num">${esc(x.num)}</span><p class="ptag mono" style="color:var(--muted);margin-top:6px" data-k="${k}.${n}.tag">${esc(x.tag)}</p><h2 data-k="${k}.${n}.title">${esc(x.title)}</h2></div><p class="body" data-k="${k}.${n}.body">${esc(x.body)}</p></div>`;
  app.innerHTML=`<div class="wrap">
  <div class="top"><a class="back" href="#goods-title">${ARROW}<span data-k="${k}.back">${esc(C.back)}</span></a><div class="dots" aria-hidden="true" style="width:140px;height:56px"></div></div>
  <header class="vhero"><p class="kicker" data-k="${k}.kicker">${esc(C.kicker)}</p><h1 data-k="${k}.title">${esc(C.title)}</h1><p class="lede" data-k="${k}.lede">${esc(C.lede)}</p></header>
  <nav class="vtoc" aria-label="Sections on this page">${[A,B,W].map((x,i)=>`<a href="#" data-jump="c${i+1}">${esc(x.tag)}</a>`).join('')}</nav>

  <section class="nsec" id="p-c1">${head(A,'s1')}
    <div class="nstats">${A.stats.map((r,i)=>`<div><strong data-k="${k}.s1.stats.${i}.0">${esc(r[0])}</strong><span data-k="${k}.s1.stats.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
    <div class="charts">
      <div class="chart-card"><h3 data-k="${k}.s1.funnelTitle">${esc(A.funnelTitle)}</h3><svg class="chart" id="c-funnel" role="img" aria-label="87 eligible, 50 enrolled, 49 placed, 48 evaluations filed"></svg></div>
      <div class="chart-card"><h3 data-k="${k}.s1.tierTitle">${esc(A.tierTitle)}</h3><svg class="chart" id="c-tier" role="img" aria-label="15 Tier 1 (31%), 16 Tier 2 (33%), 18 Tier 3 (37%); target 25% Tier 1"></svg><p class="note" data-k="${k}.s1.tierNote">${esc(A.tierNote)}</p></div>
      <div class="chart-card"><h3 data-k="${k}.s1.funcTitle">${esc(A.funcTitle)}</h3><svg class="chart" id="c-func" role="img" aria-label="Marketing 15, sales and business development 12, project management and operations 9, data and finance 4, supply chain 4, customer experience 3, HR 2"></svg></div>
      <div class="chart-card"><h3 data-k="${k}.s1.majorTitle">${esc(A.majorTitle)}</h3><svg class="chart" id="c-major" role="img" aria-label="International Business 25, Marketing 17, Business Administration 6, Logistics and Supply Chain 1"></svg></div>
    </div>
    <p class="sub" data-k="${k}.s1.hostsTitle">${esc(A.hostsTitle)}</p>
    <div class="chips">${A.hosts.map((c,i)=>`<span class="chip" data-k="${k}.s1.hosts.${i}">${esc(c)}</span>`).join('')}</div>
    <div class="insight"><p class="sub" data-k="${k}.s1.insightTitle">${esc(A.insightTitle)}</p><p data-k="${k}.s1.insight">${esc(A.insight)}</p></div>
  </section>

  <section class="nsec" id="p-c2">${head(B,'s2')}
    <div class="charts">
      <div class="chart-card"><h3 data-k="${k}.s2.advTitle">${esc(B.advTitle)}</h3><svg class="chart" id="c-adv" role="img" aria-label="20 CVs reviewed, 10 matched to an opening, 5 referred to employers"></svg><p class="note" data-k="${k}.s2.advNote">${esc(B.advNote)}</p></div>
      <div class="chart-card"><h3>Career Success series</h3><div class="cwins" style="grid-template-columns:repeat(2,minmax(0,1fr))">${B.workshops.map((r,i)=>`<div class="cwin"><strong data-k="${k}.s2.workshops.${i}.0">${esc(r[0])}</strong><span data-k="${k}.s2.workshops.${i}.1">${esc(r[1])}</span><em data-k="${k}.s2.workshops.${i}.2">${esc(r[2])}</em></div>`).join('')}</div></div>
    </div>
  </section>

  <section class="nsec" id="p-c3">${head(W,'s3')}
    <div class="cwins">${W.wins.map((r,i)=>`<div class="cwin"><strong data-k="${k}.s3.wins.${i}.0">${esc(r[0])}</strong><span data-k="${k}.s3.wins.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
  </section>

  <div class="vnext"><a class="back" href="#goods-title">${ARROW}<span>${esc(C.back)}</span></a><span class="mono" style="color:var(--muted)">${esc(S.footerLeft)} · ${esc(S.footerRight)}</span></div>
  </div>`;
  hbarsSVG('c-funnel',[['Eligible',87,'#BDBBBC'],['Enrolled',50,'#3D3A3B','50 · 58%'],['Placed',49,'#000000'],['Evaluated',48,'#ED1C2E','48 · 98%']],{lw:90,rh:44,max:87});
  hbarsSVG('c-tier',[['Tier 1',15,'#ED1C2E','15 · 31%'],['Tier 2',16,'#3D3A3B','16 · 33%'],['Tier 3',18,'#BDBBBC','18 · 37%']],{lw:70,rh:44,max:24.5,ref:49*0.25,refLabel:'Target: 25% in Tier 1'});
  hbarsSVG('c-func',[['Marketing & comms',15],['Sales & business dev.',12,'#000000'],['Project mgmt & ops',9,'#3D3A3B'],['Data, finance & insights',4,'#3D3A3B'],['Supply chain & trade',4,'#3D3A3B'],['Customer experience',3,'#3D3A3B'],['HR & talent',2,'#3D3A3B']],{lw:175,rh:32});
  hbarsSVG('c-major',[['International Business',25,'#000000'],['Marketing',17,'#ED1C2E'],['Business Admin',6,'#3D3A3B'],['Logistics & SCM',1,'#3D3A3B']],{lw:165,rh:40});
  hbarsSVG('c-adv',[['CVs reviewed',20,'#BDBBBC'],['Matched to an opening',10,'#3D3A3B'],['Referred to employer',5,'#ED1C2E']],{lw:170,rh:44,max:20});
}


function renderComm(){
  const C=S.communication,k='communication';
  const EXT='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 4h9v9M16 4 5 15" stroke="#ED1C2E" stroke-width="2"/></svg>';
  app.innerHTML=`<div class="wrap">
  <div class="top"><a class="back" href="#goods-title">${ARROW}<span data-k="${k}.back">${esc(C.back)}</span></a><div class="dots" aria-hidden="true" style="width:140px;height:56px"></div></div>
  <header class="vhero"><p class="kicker" data-k="${k}.kicker">${esc(C.kicker)}</p><h1 data-k="${k}.title">${esc(C.title)}</h1><p class="lede" data-k="${k}.lede">${esc(C.lede)}</p></header>
  <div class="nstats" style="border-top:none">${C.stats.map((r,i)=>`<div><strong data-k="${k}.stats.${i}.0">${esc(r[0])}</strong><span data-k="${k}.stats.${i}.1">${esc(r[1])}</span></div>`).join('')}</div>
  <nav class="vtoc" aria-label="Communities on this page">${C.items.map(x=>`<a href="#" data-jump="${x.id}">${esc(x.title)}</a>`).join('')}</nav>
  ${C.items.map((x,i)=>`<section class="proj${i%2?' flip':''}" id="p-${x.id}">
    <div class="ptext">
      <span class="num">${String(i+1).padStart(2,'0')}</span>
      <p class="ptag" data-k="${k}.items.${i}.tag">${esc(x.tag)}</p>
      <h2 data-k="${k}.items.${i}.title">${esc(x.title)}</h2>
      <p class="when" data-k="${k}.items.${i}.when">${esc(x.when)}</p>
      <p class="body" data-k="${k}.items.${i}.body">${esc(x.body)}</p>
      <h3>My role</h3>
      <ul>${x.role.map((r,ri)=>`<li data-k="${k}.items.${i}.role.${ri}">${esc(r)}</li>`).join('')}</ul>
      <a class="extlink" href="${esc(x.link)}" target="_blank" rel="noopener"><span data-k="${k}.items.${i}.linkLabel">${esc(x.linkLabel)}</span>${EXT}</a>
    </div>
    <div style="display:grid;gap:24px;min-width:0;align-content:start">
      ${IM['cm'+i]?`<button type="button" class="shot" data-lb="comm" data-n="${i}" aria-label="Open screenshot: ${esc(x.title)}"><img src="${IM['cm'+i].src}" alt="Screenshot of ${esc(x.title)}" loading="lazy" decoding="async"></button>`:''}
      ${i===0?`<div class="chart-card"><h3 data-k="${k}.growthTitle">${esc(C.growthTitle)}</h3><svg class="chart" id="c-myb" role="img" aria-label="Members: 280 when inherited, 371 on 14 Jul 2026, 423 on 10 Oct 2026, 424 now"></svg><p class="note" data-k="${k}.growthNote">${esc(C.growthNote)}</p></div>`:''}
      ${i===2?`<div class="chart-card"><h3 data-k="${k}.jobsTitle">${esc(C.jobsTitle)}</h3><svg class="chart" id="c-jobs" role="img" aria-label="Reach per post: US Consulate 158, Heineken 125, Denmark Embassy 125, Unilever 111, UTS 111, AHK Vietnam 106, Dentsu 101, AON Vietnam 92; average 80"></svg><p class="note" data-k="${k}.jobsNote">${esc(C.jobsNote)}</p></div>`:''}
    </div>
  </section>`).join('')}
  <div class="vnext"><a class="back" href="#goods-title">${ARROW}<span>${esc(C.back)}</span></a><span class="mono" style="color:var(--muted)">${esc(S.footerLeft)} · ${esc(S.footerRight)}</span></div>
  </div>`;
  // member growth: category points (dates are not evenly spaced, so label each)
  const g=document.getElementById('c-myb');
  if(g){const W=460,H=230,L=44,R=W-30,T=30,B=180;g.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const pts=[['Inherited',280],['14 Jul 2026',371],['10 Oct 2026',423],['Now',424]];
    const y=v=>B-((v-250)/(450-250))*(B-T),x=i=>L+i*(R-L)/(pts.length-1);
    [250,300,350,400,450].forEach(v=>{svgEl('line',{x1:L,x2:R,y1:y(v),y2:y(v),stroke:'#E7E7E8'},g);svgEl('text',{x:L-8,y:y(v)+4,'text-anchor':'end'},g,v);});
    svgEl('path',{d:pts.map((p,i)=>`${i?'L':'M'}${x(i)},${y(p[1])}`).join('')+`L${x(3)},${B}L${x(0)},${B}Z`,fill:'#ED1C2E',opacity:.08},g);
    svgEl('path',{d:pts.map((p,i)=>`${i?'L':'M'}${x(i)},${y(p[1])}`).join(''),fill:'none',stroke:'#ED1C2E','stroke-width':2},g);
    pts.forEach((p,i)=>{const c=svgEl('circle',{cx:x(i),cy:y(p[1]),r:5,fill:'#ED1C2E',stroke:'#fff','stroke-width':2},g);svgEl('title',{},c,`${p[0]}: ${p[1]} members`);
      svgEl('text',{x:x(i),y:y(p[1])-12,'text-anchor':i===3?'end':i===0?'start':'middle',class:'val'},g,p[1]);
      svgEl('text',{x:x(i),y:B+22,'text-anchor':i===3?'end':i===0?'start':'middle'},g,p[0]);});
    svgEl('line',{x1:L,x2:R,y1:B,y2:B,stroke:'#000'},g);}
  hbarsSVG('c-jobs',[['US Consulate',158,'#ED1C2E'],['Heineken',125,'#3D3A3B'],['Denmark Embassy',125,'#3D3A3B'],['Unilever',111,'#3D3A3B'],['UTS',111,'#3D3A3B'],['AHK Vietnam',106,'#3D3A3B'],['Dentsu',101,'#3D3A3B'],['AON Vietnam',92,'#3D3A3B']],{lw:130,rh:30,max:160,ref:80,refLabel:'Average 80 per post'});
}


function renderFunctions(){
  const F=S.functions,k='functions';
  const EXT='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 4h9v9M16 4 5 15" stroke-width="2"/></svg>';
  app.innerHTML=`<div class="wrap">
  <div class="top"><a class="back" href="#tools-title">${ARROW}<span data-k="${k}.back">${esc(F.back)}</span></a><div class="dots" aria-hidden="true" style="width:140px;height:56px"></div></div>
  <header class="vhero"><p class="kicker" data-k="${k}.kicker">${esc(F.kicker)}</p><h1 data-k="${k}.title">${esc(F.title)}</h1><p class="lede" data-k="${k}.lede">${esc(F.lede)}</p></header>
  ${F.tools.map((t,i)=>{const p=`${k}.tools.${i}`;return `<section class="nsec" id="p-${t.id}">
    <div class="nhead"><div><span class="num">05.${i+1}</span><p class="ptag mono" style="color:var(--muted);margin-top:6px" data-k="${p}.tag">${esc(t.tag)}</p><h2 data-k="${p}.name">${esc(t.name)}</h2></div><p class="body" data-k="${p}.summary">${esc(t.summary)}</p></div>
    ${IM['fn'+i]?`<div class="fshot"><img src="${IM['fn'+i].src}" alt="${esc(t.name)} home screen with its three functions: Add new data, View tracker and Insight" decoding="async"></div>`:''}
    <div class="nstats">${t.stats.map((r,j)=>`<div><strong data-k="${p}.stats.${j}.0">${esc(r[0])}</strong><span data-k="${p}.stats.${j}.1">${esc(r[1])}</span></div>`).join('')}</div>
    <div class="nhead" style="align-items:start"><p class="sub" data-k="${p}.problemTitle">${esc(t.problemTitle)}</p><p class="body" data-k="${p}.problem">${esc(t.problem)}</p></div>
    <p class="sub" data-k="${p}.featuresTitle">${esc(t.featuresTitle)}</p>
    <div class="feats">${t.features.map((f,j)=>`<div class="feat"><span class="fn">0${j+1}</span><h3 data-k="${p}.features.${j}.0">${esc(f[0])}</h3><p data-k="${p}.features.${j}.1">${esc(f[1])}</p></div>`).join('')}</div>
    <div class="nhead" style="align-items:start"><p class="sub" data-k="${p}.howTitle">${esc(t.howTitle)}</p>
      <div class="ptext" style="position:static"><ul>${t.how.map((h,j)=>`<li data-k="${p}.how.${j}">${esc(h)}</li>`).join('')}</ul></div></div>
    <p class="privacy" data-k="${p}.privacy">${esc(t.privacy)}</p>
    <div class="cta-row"><a class="btnlink" href="${esc(t.link)}" target="_blank" rel="noopener"><span data-k="${p}.linkLabel">${esc(t.linkLabel)}</span>${EXT}</a></div>
  </section>`}).join('')}
  <div class="vnext"><a class="back" href="#tools-title">${ARROW}<span>${esc(F.back)}</span></a><span class="mono" style="color:var(--muted)">${esc(S.footerLeft)} · ${esc(S.footerRight)}</span></div>
  </div>`;
}

window.addEventListener('hashchange',()=>{const r=route();const ed=document.body.classList.contains('editing');if(ed)collect();render();if(ed)setEditable(true);if(r==='home'&&(location.hash==='#goods-title'||location.hash==='#tools-title')){const t=document.getElementById(location.hash.slice(1));t&&t.scrollIntoView();}else window.scrollTo(0,0);});

render();
if(location.hash==='#goods-title'||location.hash==='#tools-title'){const t=document.getElementById(location.hash.slice(1));t&&t.scrollIntoView();}

app.addEventListener('click',e=>{
  const card=e.target.closest('a.good');
  if(card){const g=S.goods[card.dataset.i];if(document.body.classList.contains('editing')){e.preventDefault();return;}
    if(LIVE.includes(g.id))return; e.preventDefault();document.getElementById('status').textContent=`${g.title} page: coming in the next step`;return;}
  const jump=e.target.closest('[data-jump]');
  if(jump){e.preventDefault();const t=document.getElementById('p-'+jump.dataset.jump);t&&t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return;}
  const lbb=e.target.closest('[data-lb]');
  if(lbb){if(document.body.classList.contains('editing'))return;openLB(lbb.dataset.lb,+lbb.dataset.n);return;}
  if(document.body.classList.contains('editing')&&e.target.closest('a.back'))e.preventDefault();
  const del=e.target.closest('[data-del]');
  if(del){collect();S.contact.splice(+del.dataset.del,1);render();setEditable(true);return;}
  if(e.target.id==='addrow'){collect();S.contact.push(['Label','Value']);render();setEditable(true);}
});

function setPath(obj,path,val){const p=path.split('.');let o=obj;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=val;}
function collect(){app.querySelectorAll('[data-k]').forEach(el=>setPath(S,el.dataset.k,el.innerText.replace(/ /g,' ').replace(/\n+$/,'').trim()));}
function setEditable(on){
  document.body.classList.toggle('editing',on);
  app.querySelectorAll('[data-k]').forEach(el=>{if(on){el.setAttribute('contenteditable','plaintext-only');if(el.contentEditable!=='plaintext-only')el.contentEditable='true';el.spellcheck=true;}else el.removeAttribute('contenteditable');});
}
// paste as plain text everywhere
app.addEventListener('paste',e=>{if(!document.body.classList.contains('editing'))return;e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t);});

// (Edit mode from the Claude artifact version removed: edit content.js instead.)
})();
