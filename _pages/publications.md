---
layout: single
title: "Research & Publications"
permalink: /publications/
author_profile: true
---

<style>
  .page__title { display: none; }
  /* G-style philosophy box */
  .pub-page { font-size: 0.95rem; line-height: 1.75; }
  .pub-page h2 {
    font-size: 0.8rem; font-weight: 600; letter-spacing: 0.1em;
    text-transform: uppercase; color: #2a7ae2;
    margin-top: 2.2rem; margin-bottom: 1rem;
    padding-bottom: 0.4rem; border-bottom: 2px solid #eef4ff;
  }
  .pub-page .research-stmt {
    position: relative;
    color: #374151;
    padding: 1.4rem 1.6rem;
    margin-bottom: 2.5rem;
    background: #fff;
    border-radius: 14px;
    line-height: 1.75;
    font-size: 0.92rem;
    border: 1px solid #e2e8f0;
    overflow: hidden;
    cursor: default;
    transition: box-shadow .4s, border-color .4s;
  }
  .pub-page .research-stmt:hover {
    box-shadow: 0 4px 24px rgba(99,102,241,.1);
    border-color: rgba(139,92,246,.2);
  }
  .pub-page .research-stmt::before {
    content: "\201C";
    position: absolute;
    top: -0.1rem; left: 0.8rem;
    font-size: 3.5rem;
    font-family: Georgia, serif;
    color: rgba(139,92,246,.12);
    line-height: 1;
  }
  .pub-page .research-stmt::after {
    content: "";
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f59e0b);
    opacity: 0;
    transition: opacity .4s;
  }
  .pub-page .research-stmt:hover::after {
    opacity: 1;
  }
  .pub-page .stats {
    font-size: 0.8rem; color: #718096; margin: -0.5rem 0 1.2rem;
  }

  /* ===== Year-grouped compact list ===== */
  .pub-page .pub-item p, .pub-page .conf-item p {
    margin: 0 !important;
    line-height: 1.5 !important;
  }
  .pub-page .pub-item__m, .pub-page .conf-item__m { margin-top: 7px !important; }
  .pub-page .pub-item__note { margin-top: 6px !important; line-height: 1.45 !important; }
  .pub-yr { display: grid; grid-template-columns: 64px 1fr; gap: 16px; }
  .pub-yr h3 { color: #C2185B; font-size: 1.15rem; font-weight: 700; margin: 0; padding-top: 16px; }
  .pub-item {
    display: flex; gap: 14px; padding: 12px 0;
    border-bottom: 1px solid #f0eef4; align-items: flex-start;
    color: inherit; text-decoration: none;
  }
  a.pub-item:hover .pub-item__t { color: #2a7ae2; }
  img.pub-item__th {
    flex: none; width: 86px; height: 64px; object-fit: cover;
    border-radius: 8px; border: 1px solid #eee9f3;
    transition: transform .3s ease, box-shadow .3s;
  }
  .pub-item:hover img.pub-item__th, .conf-item:hover img.pub-item__th {
    transform: scale(1.45); box-shadow: 0 10px 30px rgba(30,27,75,.2);
    position: relative; z-index: 5;
  }
  img.pub-item__th--tall { width: 58px; height: 76px; object-fit: cover; }
  .pub-item__icon {
    flex: none; width: 86px; height: 64px; border-radius: 8px;
    background: #f6f4fa; border: 1px solid #eee9f3;
    display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
  }
  .pub-item__bd { min-width: 0; }
  .pub-item__t { font-size: .93rem; font-weight: 600; color: #1a1a2e; line-height: 1.5; }
  .pub-item__t .pub-badge { margin-left: 6px; vertical-align: 2px; }
  .pub-item__m { font-size: .8rem; color: #718096; margin-top: 2px; }
  .pub-item__m strong { color: #1a1a2e; }
  .pub-item__m i { color: #4a5568; }
  .pub-item__note { font-size: .74rem; color: #94a3b8; margin-top: 3px; }

  /* conference compact rows */
  .conf-item {
    display: flex; gap: 12px; padding: 11px 0;
    border-bottom: 1px solid #f4f2f7; align-items: baseline;
    color: inherit; text-decoration: none;
  }
  a.conf-item:hover .conf-item__t { color: #2a7ae2; }
  .conf-item--featured { align-items: flex-start; }
  .conf-item--featured img.pub-item__th--tall { margin-top: 2px; }
  .conf-item__y { flex: none; width: 64px; font-size: .8rem; font-weight: 700; color: #9a96ae; font-variant-numeric: tabular-nums; }
  .conf-item__bd { min-width: 0; }
  .conf-item__t { font-size: .88rem; font-weight: 600; color: #1a1a2e; line-height: 1.5; }
  .conf-item__t .pub-badge { margin-left: 6px; vertical-align: 2px; }
  .conf-item__m { font-size: .78rem; color: #718096; margin-top: 1px; }

  /* Badges */
  .pub-badge {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0.15rem 0.45rem;
    border-radius: 4px;
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    display: inline-block;
  }
  .pub-badge--q1 { background: #dcfce7; color: #16a34a; }
  .pub-badge--q2 { background: #dbeafe; color: #2563eb; }
  .pub-badge--ur { background: #fef3c7; color: #d97706; }
  .pub-badge--upcoming { background: #ede9fe; color: #7c3aed; }
  .pub-badge--pdf { background: #fee2e2; color: #dc2626; }
  .pub-badge--doi { background: #dbeafe; color: #2563eb; }
  .pub-badge--web { background: #d1fae5; color: #059669; }
  .pub-badge--conf { background: #e0e7ff; color: #4f46e5; }
  .pub-badge--talk { background: #ffe4f0; color: #c2185b; }

  /* Responsive */
  @media (max-width: 768px) {
    .pub-page { font-size: 0.9rem; }
    .pub-page .research-stmt { padding: 1.2rem 1.3rem; font-size: 0.9rem; }
  }
  @media (max-width: 600px) {
    .pub-yr { grid-template-columns: 1fr; gap: 4px; }
    .pub-yr h3 { padding-top: 10px; }
    img.pub-item__th, .pub-item__icon { width: 68px; height: 52px; }
  }
</style>

<div class="pub-page">


<!-- ========== RESEARCH MAP ========== -->
<section style="margin:2.2rem 0 1rem">
  <h2>Research Strands</h2>
  <p style="font-size:0.92rem;color:#4a5568;line-height:1.7;margin-bottom:1rem">My work moves across three interconnected strands. Click a circle to see the work in each strand:</p>

  <div style="display:flex;justify-content:center;gap:0.4rem;margin-bottom:1.2rem;flex-wrap:wrap">
    <button class="rdr-fb rdr-fb--on" data-filter="all">All</button>
    <button class="rdr-fb" data-filter="publication">Publications</button>
    <button class="rdr-fb" data-filter="talk">Talks</button>
  </div>

  <p style="font-size:clamp(1.25rem,3.4vw,1.75rem);font-weight:700;line-height:1.35;margin:1.6rem 0 1.2rem;text-align:center;letter-spacing:-0.01em;background:linear-gradient(90deg,#6366f1,#8b5cf6,#ec4899);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#8b5cf6">Educators define learning, for people and for machines.</p>

  <div id="rmap" style="max-width:980px;margin:0 auto">
    <div id="rmap-box" aria-live="polite"></div>
    <div class="rmap-stage">
    <canvas id="rmap-crayon" aria-hidden="true"></canvas>
    <svg id="rmap-svg" viewBox="0 0 1300 710" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Interactive research map" style="width:100%;height:auto;overflow:visible;display:block">
      <defs>
        <filter id="rmap-shd" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b"/><feOffset dy="2" result="o"/>
          <feFlood flood-opacity="0.12" result="c"/><feComposite in="c" in2="o" operator="in" result="s"/>
          <feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <g id="rmap-layer"></g>
    </svg>
    </div>
    <div id="rmap-foot">
      <div class="rmap-hl"><span>Recent History</span></div>
      <div id="rmap-hist"></div>
    </div>
  </div>

  <style>
  .rmap-stage{position:relative}
  #rmap-crayon{position:absolute;left:-3.08%;top:-5.63%;width:106.16%;height:111.26%;max-width:none;pointer-events:none}
  #rmap-svg{position:relative}
  #rmap-svg .rmap-sat text{fill:#1e1b4b;paint-order:stroke;stroke:#fff;stroke-width:11px;stroke-linejoin:round}
  .rmap-btn:focus-visible .rmap-disc{stroke:#1e1b4b;stroke-opacity:1;stroke-width:3}
  .rdr-fb{font-size:.78rem;padding:.35rem .9rem;border-radius:20px;border:1px solid #cbd5e1;background:#fff;color:#475569;cursor:pointer;transition:all .25s;font-weight:500;font-family:inherit}
  .rdr-fb:hover{border-color:#94a3b8;background:#f8fafc;transform:translateY(-1px)}
  .rdr-fb--on{background:#1e293b;color:#fff;border-color:#1e293b;box-shadow:0 2px 8px rgba(30,41,59,.3)}
  @media(max-width:640px){.rdr-fb{font-size:.72rem;padding:.25rem .65rem}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  #rmap-box{--c:#1e1b4b;position:relative;max-width:600px;min-height:128px;margin:0 auto 22px;padding:.9rem 1.2rem 1rem;border:1.2px solid color-mix(in srgb,var(--c) 30%,#fff);border-radius:16px;background:#fff;text-align:center;box-sizing:border-box;box-shadow:0 3px 14px rgba(30,27,75,.08);transition:border-color .3s}
  #rmap-box::after{content:"";position:absolute;left:50%;bottom:-8.5px;width:14px;height:14px;background:#fff;border-right:1.2px solid color-mix(in srgb,var(--c) 30%,#fff);border-bottom:1.2px solid color-mix(in srgb,var(--c) 30%,#fff);transform:translateX(-50%) rotate(45deg);transition:border-color .3s}
  #rmap-box.rmap-tall{min-height:208px;display:flex;flex-direction:column;justify-content:center;align-items:center}
  .rmap-kick{font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}
  .rmap-title{font-size:1.12rem;font-weight:800;color:#1a1a2e;line-height:1.35;margin-top:1px}
  .rmap-meta{font-size:.8rem;color:#64748b;margin-top:2px}
  .rmap-st{display:inline-block;padding:1px 7px;border-radius:10px;font-size:.68rem;font-weight:600;margin-left:3px}
  #rmap-box .rmap-desc{font-size:.88rem!important;color:#475569!important;line-height:1.55!important;margin:.35rem 0 0!important}
  #rmap-box .rmap-desc--sub{font-style:italic;color:#8a86a0!important}
  .rmap-chip{display:inline-block;margin:.45rem 3px 0;padding:1px 10px;border-radius:10px;font-size:.74rem;font-weight:700;color:var(--c);background:color-mix(in srgb,var(--c) 10%,#fff)}
  .rmap-link{display:inline-block;margin-top:.5rem;font-size:.84rem;font-weight:600}
  #rmap-svg text{font-family:inherit;-webkit-user-select:none;user-select:none;pointer-events:none}
  /* circles: satellites and the small current-term circle are clickable */
  .rmap-btn{cursor:pointer;outline:none}
  .rmap-btn .rmap-disc{transition:fill-opacity .25s,stroke-width .25s,stroke-opacity .25s}
  .rmap-bg{pointer-events:none}
  .rmap-sat .rmap-disc{fill-opacity:.75}
  .rmap-btn:hover .rmap-disc,.rmap-btn:focus-visible .rmap-disc{fill-opacity:1}
  .rmap-center.rmap-btn:hover .rmap-disc{stroke-opacity:.9}
  .rmap-pill rect{fill:#fff;fill-opacity:.92;transition:fill-opacity .2s}
  #rmap-svg .rmap-pill text{stroke:none}
  .rmap-on .rmap-dot{transform:scale(1.5)}
  #rmap-svg .rmap-on .rmap-l1{fill:var(--ic)}
  #rmap-svg .rmap-item text{pointer-events:auto}
  .rmap-item{cursor:pointer;outline:none;animation:rmapFan .5s cubic-bezier(.34,1.3,.64,1) both}
  .rmap-item .rmap-dot{transform-box:fill-box;transform-origin:center;transition:transform .25s ease,filter .3s ease}
  .rmap-item:hover .rmap-dot,.rmap-item:focus-visible .rmap-dot{transform:scale(1.5);filter:drop-shadow(0 0 6px var(--ic))}
  .rmap-item:hover .rmap-l1,.rmap-item:focus-visible .rmap-l1{text-decoration:underline;fill:var(--ic)}
  .rmap-pulse{animation:rmapPulse 2s ease-in-out infinite}
  @keyframes rmapPulse{0%,100%{opacity:.3}50%{opacity:.65}}
  @keyframes rmapFan{from{opacity:0;transform:translate(var(--dx),var(--dy))}to{opacity:1;transform:none}}
  /* circle transitions: slide and resize from the previous layout, as on the Sage map */
  .rmap-flip{transform-box:fill-box;transform-origin:center;animation:rmapFlip .65s cubic-bezier(.4,0,.2,1) both}
  @keyframes rmapFlip{from{transform:translate(var(--fx),var(--fy)) scale(var(--fs))}to{transform:none}}
  .rmap-pop{transform-box:fill-box;transform-origin:center;animation:rmapPop .5s cubic-bezier(.34,1.56,.64,1) both}
  @keyframes rmapPop{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}
  .rmap-fade{animation:rmapFade .5s ease .15s both}
  .rmap-intro .rmap-fade{animation-duration:1.1s}
  .rmap-intro .rmap-sat.rmap-fade{animation-duration:.8s}
  .rmap-intro .rmap-sat text{animation:rmapIn .7s ease .9s both}
  @keyframes rmapIn{from{opacity:0}}
  .rmap-wait *{animation-play-state:paused!important}
  html[data-theme="dark"] #rmap{background:#fff;border-radius:18px;padding:18px 14px}
  @keyframes rmapFade{from{opacity:0}to{opacity:1}}
  #rmap-foot{margin-top:.4rem}
  .rmap-hl{display:flex;align-items:center;gap:.9rem;font-size:.82rem;color:#64748b;font-weight:600}
  .rmap-hl::before,.rmap-hl::after{content:"";flex:1;height:1px;background:#e2e8f0}
  #rmap-hist{display:flex;gap:1.1rem;flex-wrap:wrap;min-height:58px;padding:.7rem .2rem 0}
  .rmap-hc{display:flex;flex-direction:column;align-items:center;gap:.3rem;max-width:120px;padding:0;border:0;background:none;font-family:inherit;font-size:.74rem;line-height:1.25;color:#475569;cursor:pointer;text-align:center}
  .rmap-hc i{width:14px;height:14px;border-radius:50%;border:2px solid var(--c);box-sizing:border-box;background:#fff;transition:background .2s}
  .rmap-hc:hover i{background:var(--c)}
  .rmap-hc:hover{text-decoration:underline}
  </style>

  <script src="/assets/js/crayon-map.js"></script>
  <script>
  (function(){
    var NS='http://www.w3.org/2000/svg',RAD=Math.PI/180;
    var layer=document.getElementById('rmap-layer');
    var svg=document.getElementById('rmap-svg');
    var intro=true;
    var crayon=window.CrayonMap(document.getElementById('rmap-crayon'),svg,1300,710);
    var box=document.getElementById('rmap-box');
    var histEl=document.getElementById('rmap-hist');

    /* data: carried over unchanged from the radar */
    var S=[
      {id:'lang',lbl:['GenAI &','Language Learning'],sub:'IDLE · informal & self-directed learning',c:'#0369A1'},
      {id:'hai',lbl:['Human-AI','Interaction &','Learning Design'],sub:'LLM tutors · guardrails · design cases',c:'#7C3AED'},
      {id:'evid',lbl:['Evidence, Equity &','Integrity'],sub:'Meta-analysis · authenticity · contexts',c:'#EA580C'}
    ];
    var CHIPS={
      lang:['language use','IDLE','GenAI tools'],
      hai:['design','agency','systems'],
      evid:['review','measurement','ethics']
    };
    var P=[
      {id:'genai',l:'GenAI Review · CAEAI (Q1) ’25',s:'lang',t:'publication',v:'Computers & Education: AI',y:2025,st:'Published',lk:'/publication/2025-two-years-innovation',d:'Systematic review of empirical GenAI research in language learning and teaching (2023–2024).'},
      {id:'friction',l:'Productive Friction · System (Q1) ’27',s:'lang',t:'publication',v:'System',y:2027,st:'Published',lk:'/publication/2027-less-convenience-more-agency',d:'A randomised trial of productive friction in GenAI-assisted writing.'},
      {id:'doubao',l:'Doubao · PE (Q2) ’26',s:'lang',t:'publication',v:'Psicologia Educativa',y:2026,st:'Published',lk:'/publication/2026-doubao-genai-efl',d:'Doubao as a GenAI scaffold in senior high school EFL writing.'},
      {id:'mjss',l:'Interpreting · MJSS ’25',s:'lang',t:'publication',v:'MJSS',y:2025,st:'Published',lk:'/publication/2025-pointing-to-context',d:'Human vs. machine interpreting from a relevance theory perspective.'},
      {id:'idle-gai',l:'IDLE & GAI · Talk ’25',s:'lang',t:'talk',v:'Purdue AI in P-12',y:2025,st:'Presented',lk:null,d:'Extramural GAI-mediated IDLE and pragmatic competence of Chinese undergraduates.'},
      {id:'clil',l:'CLIL · Ed. Adv. ’23',s:'lang',t:'publication',v:'Education Advances',y:2023,st:'Published',lk:'/publication/2023-clil-translation',d:'MTI talent cultivation from the perspective of CLIL.'},
      {id:'pete-arxiv',l:'PeteChat DBR Case · arXiv ’26',s:'hai',t:'publication',v:'arXiv preprint',y:2026,st:'Published',lk:'/publication/2026-tutor-not-solver',d:'Tutor, not solver: eight design principles for a guardrailed, assessment-aware AI tutor.'},
      {id:'pete',l:'PeteChat Design Case · Springer',s:'hai',t:'publication',v:'Springer (in press)',y:2026,st:'Upcoming',lk:'/publication/answer-bot-to-tutor',d:'From answer bot to course tutor: a guardrailed AI assistant design case.'},
      {id:'claw',l:'Clawdbot Unboxed · Talk ’26',s:'hai',t:'talk',v:'AI Lunch & Learn, Purdue',y:2026,st:'Presented',lk:'/publication/2026-clawdbot-unboxed',d:'Invited talk: what Clawdbot does, why it’s hot, and where it breaks.'},
      {id:'aect26',l:'IDLE Pragmatics (ENA) · AECT ’26',s:'lang',t:'talk',v:'AECT Convention, Chicago',y:2026,st:'Presented',lk:null,d:'Scaffolding extramural GAI-mediated IDLE for pragmatic competence: an epistemic network analysis.'},
      {id:'pete26',l:'PeteChat · AECT ’26',s:'hai',t:'talk',v:'AECT Convention, Chicago',y:2026,st:'Presented',lk:null,d:'A design case of PeteChat: AI tutors that teach students how to think, not what to answer.'},
      {id:'idle-p12',l:'IDLE Review · P-12 ’26',s:'lang',t:'talk',v:'Purdue AI in P-12',y:2026,st:'Presented',lk:null,d:'From IDLE to AI-mediated IDLE: what 214 studies can and cannot tell us about informal digital learning of English.'},
      {id:'aera',l:'Meta-analysis · AERA ’26',s:'evid',t:'talk',v:'AERA Annual Meeting',y:2026,st:'Presented',lk:'/publication/2026-aera-meta-analysis',d:'Meta-analysis on technology and the achievement of students from low-income families.'},
      {id:'aect25',l:'Artificial Authenticity · AECT ’25',s:'evid',t:'talk',v:'AECT Convention, Las Vegas',y:2025,st:'Presented',lk:'/publication/2025-aect-authenticity',d:'Higher education instructors’ perspectives on academic integrity in the age of generative AI.'}
    ];
    /* one node table: root, strands, works. soft = second line is secondary text */
    var N={root:{id:'root',k:'root',c:'#1e1b4b',lines:['AI × Education','Shared foundation'],soft:1,kick:'Shared foundation',d:'My work moves across three interconnected strands.'}};
    S.forEach(function(s){N[s.id]={id:s.id,k:'strand',s:s.id,c:s.c,lines:s.lbl,kick:'Research strand',d:s.sub,chips:CHIPS[s.id]};});
    P.forEach(function(p){
      var a=p.l.split(' · ');
      N[p.id]={id:p.id,k:'work',s:p.s,c:N[p.s].c,lines:[a[0],a.slice(1).join(' · ')],soft:1,kick:p.t==='talk'?'Talk':'Publication',d:p.d,p:p};
    });
    function nm(n){return n.soft?n.lines[0]:n.lines.join(' ');}

    /* state: trail of visited terms, filter. A work is shown inside its strand's ring. */
    var flt='all',trail=['root'],prev={},lastId=null;
    function cur(){return trail[trail.length-1];}
    function works(sid){
      return P.filter(function(p){return p.s===sid&&(flt==='all'||p.t===flt);}).sort(function(a,b){return b.y-a.y;}).map(function(p){return p.id;});
    }
    function count(m){var w={all:'work',publication:'publication',talk:'talk'}[flt];return m+' '+w+(m===1?'':'s');}

    function el(tag,at,txt){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;return e;}
    function stC(st){return st==='Published'?'#059669':st==='Upcoming'?'#d97706':'#6366f1';}
    function onAct(g,fn){
      g.addEventListener('click',fn);
      g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});
    }

    /* the circles are colored in by crayon-map.js; these discs are the click areas */
    var CLEAR={fill:'transparent',stroke:'none',so:'0',sw:'0',text:'#1e1b4b'};
    var BADGE={fill:'#fff',stroke:'#e2e8f0',so:'1',sw:'2',text:'#1a1a2e',filter:'url(#rmap-shd)'};
    var CRAYON={lang:['#5cc46a','#27b8c4','#3f8ef5'],hai:['#f26bb5','#a06be8','#5b6cf0'],evid:['#f0506e','#fb8b3c','#fcc93a']};

    /* geometry: overview (three strands around the shared foundation), and one strand
       opened into a ring with the foundation and the other two strands on the left */
    var C0={x:650,y:272,r:112};
    var G={
      lang:{x:424,y:236,r:224,tx:-48,ty:-62},
      hai:{x:876,y:236,r:224,tx:48,ty:-62},
      evid:{x:650,y:500,r:204,tx:0,ty:-10}
    };
    var EX={x:730,y:350,r:160,R:262},SM={x:118,y:350,r:78},SIDE=[{x:118,y:112,r:100},{x:118,y:588,r:100}];
    var next,moved;

    /* a circle with centred text; animates from where the same circle sat in the previous layout */
    function disc(key,geo,pt,lines,fs,soft,tx,ty,cls,pop){
      var g=el('g',{class:cls}),p=prev[key];
      if(!p){g.classList.add('rmap-fade');}
      else if(p.x!==geo.x||p.y!==geo.y||p.r!==geo.r){
        g.classList.add('rmap-flip');moved=true;
        g.setAttribute('style','--fx:'+(p.x-geo.x)+'px;--fy:'+(p.y-geo.y)+'px;--fs:'+(p.r/geo.r));
      }else if(pop){g.classList.add('rmap-pop');}
      next[key]=geo;
      var at={cx:geo.x,cy:geo.y,r:geo.r,fill:pt.fill,stroke:pt.stroke,'stroke-opacity':pt.so,'stroke-width':pt.sw,class:'rmap-disc'};
      if(pt.filter)at.filter=pt.filter;
      g.appendChild(el('circle',at));
      var lh=fs*1.22,y0=geo.y+ty-(lines.length-1)*lh/2+fs*0.34;
      lines.forEach(function(t,i){
        var sec=soft&&i>0;
        g.appendChild(el('text',{x:geo.x+tx,y:y0+i*lh,'text-anchor':'middle','font-size':sec?fs*0.76:fs,'font-weight':sec?'600':'700',fill:sec?'#4a5568':pt.text},t));
      });
      layer.appendChild(g);
      if(CRAYON[key]&&cls.indexOf('rmap-btn')>0){
        g.addEventListener('pointerenter',function(){crayon.hover(key);});
        g.addEventListener('pointerleave',function(){crayon.hover(null);});
      }
      return g;
    }

    /* term dots fanned around (cx,cy); same dot as the radar: white, coloured ring, soft core */
    function fan(ids,cx,cy,rEdge,R,a0,dir,step,delay,on){
      var n=ids.length;
      ids.forEach(function(id,i){
        var t=N[id],ang=(a0+dir*(i-(n-1)/2)*step)*RAD,cs=Math.cos(ang),sn=Math.sin(ang);
        var x=cx+R*cs,y=cy+R*sn;
        var it=el('g',{class:'rmap-item'+(id===on?' rmap-on':''),tabindex:'0',role:'button','aria-label':t.lines.join(' '),
          style:'--ic:'+t.c+';--dx:'+((cx-x)*0.55).toFixed(1)+'px;--dy:'+((cy-y)*0.55).toFixed(1)+'px;animation-delay:'+(delay+i*0.05).toFixed(2)+'s'});
        it.appendChild(el('line',{x1:cx+rEdge*cs,y1:cy+rEdge*sn,x2:x,y2:y,stroke:'#475569','stroke-width':'1.2','stroke-dasharray':'6 4',opacity:'.45'}));
        it.appendChild(el('circle',{cx:x,cy:y,r:24,fill:'transparent'}));
        var d=el('g',{class:'rmap-dot'});
        d.appendChild(el('circle',{cx:x,cy:y,r:10.5,fill:'#fff',stroke:t.c,'stroke-width':'2.8'}));
        d.appendChild(el('circle',{cx:x,cy:y,r:4,fill:t.c,class:'rmap-pulse'}));
        it.appendChild(d);
        var two=t.lines.length>1;
        var an=cs>0.3?'start':cs<-0.3?'end':'middle';
        var lx=an==='start'?x+19:an==='end'?x-19:x;
        var ly=an!=='middle'?(two?y-3:y+6):sn>0?y+34:(two?y-38:y-20);
        it.appendChild(el('text',{x:lx,y:ly,'text-anchor':an,'font-size':'17','font-weight':'700',fill:'#1a1a2e',class:'rmap-l1'},t.lines[0]));
        if(two){
          it.appendChild(el('text',t.soft
            ?{x:lx,y:ly+18,'text-anchor':an,'font-size':'14.5',fill:'#64748b'}
            :{x:lx,y:ly+20,'text-anchor':an,'font-size':'17','font-weight':'700',fill:'#1a1a2e',class:'rmap-l1'},t.lines[1]));
        }
        onAct(it,function(){go(id);});
        layer.appendChild(it);
      });
    }

    function button(g,label,fn){g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',label);onAct(g,fn);}

    function render(){
      var n=N[cur()],open=n.s;
      if(open&&!works(open).length){trail.push('root');return render();}
      if(n.p&&works(open).indexOf(n.id)<0){trail.push(open);return render();}
      while(layer.firstChild)layer.removeChild(layer.firstChild);
      next={};moved=false;
      var faint={};
      if(!open){
        S.forEach(function(s){
          var g=G[s.id],m=works(s.id).length,x=g.x+g.tx,y=g.y+g.ty+s.lbl.length*19;
          var d=disc(s.id,{x:g.x,y:g.y,r:g.r},CLEAR,s.lbl,31,0,g.tx,g.ty,'rmap-sat'+(m?' rmap-btn':''),false);
          var c=CHIPS[s.id];
          [c[0]+' · '+c[1],c[2]].forEach(function(l,i){
            d.appendChild(el('text',{x:x,y:y+26+i*27,'text-anchor':'middle','font-size':'21','font-weight':'600'},l));
          });
          var p=el('g',{class:'rmap-pill'});
          p.appendChild(el('rect',{x:x-76,y:y+69,width:152,height:34,rx:17}));
          p.appendChild(el('text',{x:x,y:y+92,'text-anchor':'middle','font-size':'18','font-weight':'700',style:'fill:'+s.c},count(m)));
          d.appendChild(p);
          faint[s.id]=!m;
          if(m)button(d,s.lbl.join(' ')+', '+count(m),function(){go(s.id);});
        });
        disc('root',C0,BADGE,N.root.lines,25,1,0,0,'rmap-center',false);
      }else{
        S.filter(function(s){return s.id!==open;}).forEach(function(s,i){
          var m=works(s.id).length;
          var d=disc(s.id,SIDE[i],CLEAR,s.lbl,17,0,0,0,'rmap-sat'+(m?' rmap-btn':''),false);
          faint[s.id]=!m;
          if(m)button(d,s.lbl.join(' ')+', '+count(m),function(){go(s.id);});
        });
        var back=disc('root',SM,BADGE,['AI × Education','Back to overview'],16,1,0,0,'rmap-center rmap-btn',false);
        button(back,'Back to overview',function(){go('root');});
        var big=disc(open,{x:EX.x,y:EX.y,r:EX.r},CLEAR,N[open].lines,28,0,0,0,'rmap-sat'+(n.p?' rmap-btn':''),false);
        if(n.p)button(big,nm(N[open]),function(){go(open);});
        var ids=works(open),m=ids.length;
        fan(ids,EX.x,EX.y,EX.r+8,EX.R,0,1,m>1?Math.min(60,300/(m-1)):0,N[lastId]&&N[lastId].s===open?0:0.4,n.id);
      }
      var circles={};
      S.forEach(function(s){var g=next[s.id];circles[s.id]={x:g.x,y:g.y,r:g.r,c:CRAYON[s.id],w:faint[s.id]?0.35:1};});
      crayon.set(circles);
      prev=next;lastId=n.id;
      svg.classList.toggle('rmap-intro',intro);intro=false;

      /* info box */
      var h='<div class="rmap-kick">'+n.kick+'</div><div class="rmap-title">'+nm(n)+'</div>';
      if(n.p){
        var sc=stC(n.p.st);
        h+='<div class="rmap-meta">'+n.p.v+' · '+n.p.y+' <span class="rmap-st" style="background:'+sc+'18;color:'+sc+'">'+n.p.st+'</span></div>';
      }
      h+='<p class="rmap-desc'+(n.k==='strand'?' rmap-desc--sub':'')+'">'+n.d+'</p>';
      if(n.chips){h+='<div>'+n.chips.map(function(x){return '<span class="rmap-chip">'+x+'</span>';}).join('')+'</div>';}
      if(n.p&&n.p.lk){h+='<a class="rmap-link" href="'+n.p.lk+'">View details</a>';}
      box.style.setProperty('--c',n.c);
      box.classList.toggle('rmap-tall',!!open); /* one height inside a strand, so the ring stays put between clicks */
      box.innerHTML=h;

      /* recent history: latest first, no repeats, current term excluded */
      var seen={},out=[];seen[n.id]=1;
      for(var i=trail.length-2;i>=0&&out.length<6;i--){if(!seen[trail[i]]){seen[trail[i]]=1;out.push(trail[i]);}}
      histEl.innerHTML='';
      out.forEach(function(id){
        var b=document.createElement('button');
        b.type='button';b.className='rmap-hc';b.style.setProperty('--c',N[id].c);
        b.appendChild(document.createElement('i'));
        b.appendChild(document.createTextNode(nm(N[id])));
        b.addEventListener('click',function(){go(id);});
        histEl.appendChild(b);
      });
    }

    function go(id){if(id===cur())return;trail.push(id);render();}

    var fbs=document.querySelectorAll('.rdr-fb[data-filter]');
    fbs.forEach(function(btn){
      btn.addEventListener('click',function(){
        fbs.forEach(function(b){b.classList.remove('rdr-fb--on');});
        btn.classList.add('rdr-fb--on');
        flt=btn.getAttribute('data-filter');
        render();
      });
    });

    render();
 /* hold the opening animation until the map scrolls into view */
    if('IntersectionObserver' in window){
      svg.classList.add('rmap-wait');
      var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){svg.classList.remove('rmap-wait');io.disconnect();}},{threshold:0.4});
      io.observe(svg);
    }
  })();
  </script>
</section>

<!-- ========== METHODOLOGY (interactive pipeline) ========== -->
<section style="margin:1.6rem 0 2.2rem">
  <h2>Methodology</h2>
  <p style="font-size:0.88rem;color:#4a5568;line-height:1.7;margin-bottom:1rem">I combine large-scale evidence synthesis with in-depth qualitative inquiry and iterative design. Each method feeds the next: reviews surface gaps, mixed methods explore them, statistics test claims, and design-based research translates findings into tools educators can actually use.</p>
  <style>
    .meth-wrap{display:flex;gap:14px}
    .meth-card{flex:1;padding:1.4rem 1rem;text-align:center;border-radius:14px;background:#fff;position:relative;cursor:default;
      opacity:0;transform:translateY(20px) scale(.96);transition:opacity .6s ease,transform .6s ease,box-shadow .4s,flex .5s ease}
    .meth-wrap.meth-visible .meth-card{opacity:1;transform:translateY(0) scale(1)}
    .meth-wrap.meth-visible .meth-card:nth-child(1){transition-delay:.1s}
    .meth-wrap.meth-visible .meth-card:nth-child(2){transition-delay:.3s}
    .meth-wrap.meth-visible .meth-card:nth-child(3){transition-delay:.5s}
    .meth-wrap.meth-visible .meth-card:nth-child(4){transition-delay:.7s}
    .meth-card:nth-child(1){box-shadow:0 4px 20px rgba(13,148,136,.12)}
    .meth-card:nth-child(2){box-shadow:0 4px 20px rgba(124,58,237,.12)}
    .meth-card:nth-child(3){box-shadow:0 4px 20px rgba(3,105,161,.12)}
    .meth-card:nth-child(4){box-shadow:0 4px 20px rgba(234,88,12,.12)}
    .meth-card:hover{transform:translateY(-6px) scale(1.03)!important;z-index:10;flex:1.5}
    .meth-card:nth-child(1):hover{box-shadow:0 10px 32px rgba(13,148,136,.22)}
    .meth-card:nth-child(2):hover{box-shadow:0 10px 32px rgba(124,58,237,.22)}
    .meth-card:nth-child(3):hover{box-shadow:0 10px 32px rgba(3,105,161,.22)}
    .meth-card:nth-child(4):hover{box-shadow:0 10px 32px rgba(234,88,12,.22)}
    .meth-num{font-size:1.8rem;font-weight:700;opacity:.35;margin-bottom:.15rem}
    .meth-title{font-size:.82rem;font-weight:700;margin-bottom:.25rem}
    .meth-sub{font-size:.65rem;color:#64748b;line-height:1.4}
    .meth-counter{margin-top:.5rem;font-size:1.05rem;font-weight:700;opacity:.65;font-variant-numeric:tabular-nums}
    .meth-counter-label{font-size:.5rem;text-transform:uppercase;letter-spacing:.06em;color:#94a3b8;font-weight:600}
    .meth-detail{max-height:0;overflow:hidden;transition:max-height .5s ease,opacity .4s ease,margin .4s ease;opacity:0;font-size:.62rem;color:#94a3b8;line-height:1.5;margin-top:0}
    .meth-card:hover .meth-detail{max-height:80px;opacity:1;margin-top:.5rem}
    .meth-dot{width:6px;height:6px;border-radius:50%;margin:8px auto 0;opacity:.4}
    @media(max-width:600px){.meth-wrap{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}
  </style>
  <div class="meth-wrap" id="meth-cards">
    <!-- Card 1 -->
    <div class="meth-card">
      <div class="meth-num" style="color:#0D9488">01</div>
      <div class="meth-title" style="color:#0D9488">Systematic Reviews</div>
      <div class="meth-sub">PRISMA · Scoping<br>Meta-analyses</div>
      <div class="meth-counter" style="color:#0D9488">Meta &amp; SLR</div>
      <div class="meth-counter-label">Evidence Synthesis</div>
      <div class="meth-detail">Able to conduct PRISMA-guided systematic literature reviews and multi-level meta-analyses end to end, from search strategy and screening to coding and effect-size synthesis.</div>
      <div class="meth-dot" style="background:#0D9488"></div>
    </div>
    <!-- Card 2 -->
    <div class="meth-card">
      <div class="meth-num" style="color:#7C3AED">02</div>
      <div class="meth-title" style="color:#7C3AED">Mixed Methods</div>
      <div class="meth-sub">Quan + Qual<br>Surveys · Interviews · Interventions</div>
      <div class="meth-counter" style="color:#7C3AED">Convergent</div>
      <div class="meth-counter-label">Design Approach</div>
      <div class="meth-detail">Triangulating surveys, interviews, and multi-week classroom interventions in convergent designs for richer, validated findings.</div>
      <div class="meth-dot" style="background:#7C3AED"></div>
    </div>
    <!-- Card 3 -->
    <div class="meth-card">
      <div class="meth-num" style="color:#0369A1">03</div>
      <div class="meth-title" style="color:#0369A1">Statistics &amp; Learning Analytics</div>
      <div class="meth-sub">R · SPSS · Coh-Metrix<br>ONA · effect sizes</div>
      <div class="meth-counter" style="color:#0369A1">Quant &amp; LA</div>
      <div class="meth-counter-label">Analysis Toolkit</div>
      <div class="meth-detail">From descriptive and inferential statistics to learning analytics: regression and multilevel models in R and SPSS, Ordered Network Analysis (ONA), and text metrics with Coh-Metrix.</div>
      <div class="meth-dot" style="background:#0369A1"></div>
    </div>
    <!-- Card 4 -->
    <div class="meth-card">
      <div class="meth-num" style="color:#EA580C">04</div>
      <div class="meth-title" style="color:#EA580C">Design-Based Research</div>
      <div class="meth-sub">Iterative cycles<br>In-vivo prototyping</div>
      <div class="meth-counter" style="color:#EA580C"><span class="meth-cnt" data-target="4">0</span></div>
      <div class="meth-counter-label">DBR Phases</div>
      <div class="meth-detail">Translating findings into real tools through iterative design-test-refine cycles in authentic classroom contexts.</div>
      <div class="meth-dot" style="background:#EA580C"></div>
    </div>
  </div>
  <script>
  (function(){
    var wrap=document.getElementById('meth-cards');if(!wrap)return;
    function countUp(el){var t=+el.dataset.target,d=Math.max(18,1400/t),n=0;el.textContent='0';var iv=setInterval(function(){n++;el.textContent=n;if(n>=t)clearInterval(iv);},d);}
    var fired=false;
    var obs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting&&!fired){
          fired=true;
          wrap.classList.add('meth-visible');
          setTimeout(function(){wrap.querySelectorAll('.meth-cnt').forEach(function(c){countUp(c);});},800);
        }
      });
    },{threshold:0.3});
    obs.observe(wrap);
  })();
  </script>
</section>

<h2>Journal Articles &amp; Book Chapters</h2>

<p class="stats">
  <a href="{{ site.author.googlescholar }}">Google Scholar</a> &middot; Citation: {{ site.data.scholar.citations_all }} &middot; h-index: {{ site.data.scholar.h_index_all }}
</p>

<details class="cit-ins">
<summary><span class="cit-ins__h">Who cites my work</span><span class="cit-ins__s">Citations by year, citing countries and fields</span><span class="pub-acc__btn" aria-hidden="true"></span></summary>
<div class="cit-ins__grid">
  <div class="cit-card">
    <p class="cit-card__h">Citations per year</p>
    <div class="cit-cols"><div class="cit-col"><span class="cit-col__v">2</span><i style="height:3%"></i><span class="cit-col__y">2024</span></div><div class="cit-col"><span class="cit-col__v">37</span><i style="height:11%"></i><span class="cit-col__y">2025</span></div><div class="cit-col"><span class="cit-col__v">327</span><i style="height:100%"></i><span class="cit-col__y">2026</span></div></div>
    <p class="cit-card__src">Source: Google Scholar, December 2026.</p>
  </div>
  <div class="cit-card">
    <p class="cit-card__h">Where citing authors are based</p>
    <ul class="cit-bars"><li><span>China</span><i style="width:100%"></i><b>61</b></li><li><span>Indonesia</span><i style="width:89%"></i><b>54</b></li><li><span>Ukraine</span><i style="width:36%"></i><b>22</b></li><li><span>Malaysia</span><i style="width:34%"></i><b>21</b></li><li><span>United States</span><i style="width:33%"></i><b>20</b></li><li><span>Uzbekistan</span><i style="width:23%"></i><b>14</b></li><li><span>T&uuml;rkiye</span><i style="width:21%"></i><b>13</b></li><li><span>Netherlands</span><i style="width:20%"></i><b>12</b></li><li><span>United Kingdom</span><i style="width:18%"></i><b>11</b></li><li><span>India</span><i style="width:18%"></i><b>11</b></li></ul>
    <p class="cit-card__src">Citing works with at least one author in each country (top 10 of 69). Source: OpenAlex, 416 citing works, December 2026.</p>
  </div>
  <div class="cit-card">
    <p class="cit-card__h">Who is citing</p>
    <ul class="cit-stats">
      <li><b>59%</b><span>education research</span></li>
      <li><b>31%</b><span>language teaching and learning</span></li>
      <li><b>74%</b><span>journal articles</span></li>
      <li><b>17%</b><span>written in a language other than English (17 languages)</span></li>
    </ul>
    <p class="cit-card__src">Share of citing works by OpenAlex field and type.</p>
  </div>
  <div class="cit-card cit-card--wide">
    <p class="cit-card__h">What they cite</p>
    <svg class="cit-map" viewBox="0 0 1000 520" role="img" aria-label="Citing works grouped by what they cite">
<circle cx="160" cy="145" r="91" fill="#C8E8E8" fill-opacity=".35" stroke="#5E9C9C" stroke-opacity=".25"/>
<a href="https://doi.org/10.11114/jets.v15i2.9357" target="_blank" rel="noopener"><circle class="cit-dot" cx="170.6" cy="145.0" r="6" fill="#5E9C9C"><title>Multiple Intelligences in the Age of Generative AI: Rethinking Differentiation in EFL Education (2026), Journal of Education and Training Studies</title></circle></a>
<a href="https://doi.org/10.65339/ijrci.v1.i2.52" target="_blank" rel="noopener"><circle class="cit-dot" cx="146.5" cy="157.4" r="6" fill="#5E9C9C"><title>ATA TALK Mobile Application (2026), International Journal of Research Convergence and Innovation</title></circle></a>
<a href="https://doi.org/10.30743/46zes027" target="_blank" rel="noopener"><circle class="cit-dot" cx="162.1" cy="121.4" r="6" fill="#5E9C9C"><title>Digital Infrastructure-Based English Language Learning Design and AI for Sustainable Indonesian Cultural Heritage Preservation (2026), Proceeding of International Conference on Science and Technology UISU</title></circle></a>
<a href="https://doi.org/10.30743/28xbc053" target="_blank" rel="noopener"><circle class="cit-dot" cx="177.1" cy="167.3" r="6" fill="#5E9C9C"><title>Designing AI-Supported Digital Infrastructure for Multimodal Visual Literacy in English Learning in North Sumatra (2026), Proceeding of International Conference on Science and Technology UISU</title></circle></a>
<a href="https://doi.org/10.3389/fpsyg.2026.1949431" target="_blank" rel="noopener"><circle class="cit-dot" cx="128.7" cy="139.5" r="6" fill="#5E9C9C"><title>When does ChatGPT help or hinder? A scoping review of influencing factors in college EFL learners&#x27; affective and cognitive experiences (2026), Frontiers in Psychology</title></circle></a>
<a href="https://doi.org/10.18173/2354-1075.2026-0056" target="_blank" rel="noopener"><circle class="cit-dot" cx="189.7" cy="126.1" r="6" fill="#5E9C9C"><title>STUDENTS’ PERCEPTIONS AND PRACTICES OF USING AI CHATBOTS FOR ENGLISH COMMUNICATION LEARNING IN A VIETNAMESE VOCATIONAL COLLEGE (2026), Journal of Science Educational Science</title></circle></a>
<a href="https://doi.org/10.22161/ijels.106.16" target="_blank" rel="noopener"><circle class="cit-dot" cx="150.1" cy="181.9" r="6" fill="#5E9C9C"><title>ChatGPT as a tool for Enhancing Explanation Letter Writing Skills (2025), International Journal of English Literature and Social Sciences</title></circle></a>
<a href="https://doi.org/10.1109/WAIE67422.2025.11381276" target="_blank" rel="noopener"><circle class="cit-dot" cx="141.1" cy="108.5" r="6" fill="#5E9C9C"><title>An Empirical Study on the Enhancement of English Writing Skills Among Art Major Students Through Artificial Intelligence Technology (2025), 2025 International Workshop on Artificial Intelligence and Education (WAIE)</title></circle></a>
<a href="https://doi.org/10.5539/elt.v18n11p33" target="_blank" rel="noopener"><circle class="cit-dot" cx="201.1" cy="160.0" r="6" fill="#5E9C9C"><title>Exploring the Teacher–Student–AI Triad in College EFL Teaching: A Perspective of HITL Theory (2025), English Language Teaching</title></circle></a>
<a href="https://doi.org/10.30762/asalibuna.v10i01.8042" target="_blank" rel="noopener"><circle class="cit-dot" cx="117.3" cy="162.6" r="6" fill="#5E9C9C"><title>Artificial Intelligence in Arabic Speaking Instruction for Non-Native Learners: A PRISMA-Guided Systematic Review of Comparative Evidence Gaps (2026), ASALIBUNA</title></circle></a>
<a href="https://doi.org/10.38124/ijisrt/26nov736" target="_blank" rel="noopener"><circle class="cit-dot" cx="180.6" cy="101.0" r="6" fill="#5E9C9C"><title>Two’s Company, Three’s a Crowd? A Thematic Review of Teachers’ Roles in Traditional and AI-Mediated Language Learning (2026), International Journal of Innovative Science and Research Technology</title></circle></a>
<a href="https://doi.org/10.24093/awej/vol17no1.23" target="_blank" rel="noopener"><circle class="cit-dot" cx="175.2" cy="193.5" r="6" fill="#5E9C9C"><title>Generative AI as a New Social Actor in ESL/EFL Context: A Critical Perspective (2026), Arab World English Journal</title></circle></a>
<text x="160" y="256" class="cit-map__l">Uses of GenAI <tspan class="cit-map__n">12</tspan></text><text x="160" y="272" class="cit-map__s">writing feedback, speaking, chatbots</text>
<circle cx="440" cy="140" r="91" fill="#E4DBFA" fill-opacity=".35" stroke="#8B78C9" stroke-opacity=".25"/>
<a href="https://doi.org/10.65405/gpcw1y89" target="_blank" rel="noopener"><circle class="cit-dot" cx="450.6" cy="140.0" r="6" fill="#8B78C9"><title>EFL Students’ Error Detection, Correction, and Acceptance Calibration: A Performance-Based Study at the Faculty of Education–Surman (2026), Comprehensive Journal of Science</title></circle></a>
<a href="https://doi.org/10.52296/vje.2026.912" target="_blank" rel="noopener"><circle class="cit-dot" cx="426.5" cy="152.4" r="6" fill="#8B78C9"><title>AI-Supported Scaffold Design for Lower-Proficiency EFL Learners: Experiences of Pre-Service Teachers in Inclusive Reading Instruction (2026), Vietnam Journal of Education</title></circle></a>
<a href="https://doi.org/10.1007/s42321-026-00242-6" target="_blank" rel="noopener"><circle class="cit-dot" cx="442.1" cy="116.4" r="6" fill="#8B78C9"><title>Preparing Indonesian Pre-Service English Language Teachers to Develop Generative Artificial Intelligence-Based Teaching Materials (2026), English Teaching &amp; Learning</title></circle></a>
<a href="https://doi.org/10.24093/awej/call12.2" target="_blank" rel="noopener"><circle class="cit-dot" cx="457.1" cy="162.3" r="6" fill="#8B78C9"><title>Artificial Intelligence in English Language Teaching and Learning: A Scoping Review of Intelligent Computer-Assisted Language Learning (2015–2025) (2026), Arab World English Journal</title></circle></a>
<a href="https://doi.org/10.21153/tesol2026vol35no2art2263" target="_blank" rel="noopener"><circle class="cit-dot" cx="408.7" cy="134.5" r="6" fill="#8B78C9"><title>Empathetic AI for English speaking fluency: A reflective case study in the English Language Intensive Courses for Overseas Students (ELICOS) context (2026), TESOL in Context</title></circle></a>
<a href="https://doi.org/10.54855/ijte.26626" target="_blank" rel="noopener"><circle class="cit-dot" cx="469.7" cy="121.1" r="6" fill="#8B78C9"><title>Navigating the AI Turn: Framework for Responsible AI Integration in Language Education (2026), International Journal of TESOL &amp;amp; Education</title></circle></a>
<a href="https://doi.org/10.1007/s44217-026-01386-0" target="_blank" rel="noopener"><circle class="cit-dot" cx="430.1" cy="176.9" r="6" fill="#8B78C9"><title>AI mediated scaffolding for second language academic writing in EFL composition classrooms (2026), Discover Education</title></circle></a>
<a href="https://doi.org/10.54963/dtra.v5i1.1900" target="_blank" rel="noopener"><circle class="cit-dot" cx="421.1" cy="103.5" r="6" fill="#8B78C9"><title>Operationalizing SAMR Redefinition in EFL Reading: AI as a Mediating Tool for Literacy Innovation (2026), Digital Technologies Research and Applications</title></circle></a>
<a href="https://doi.org/10.62567/micjo.v3i1.1827" target="_blank" rel="noopener"><circle class="cit-dot" cx="481.1" cy="155.0" r="6" fill="#8B78C9"><title>ENHANCING ELEMENTARY STUDENTS’ READING LITERACY THROUGH ARTIFICIAL INTELLIGENCE-BASED LEARNING MEDIA (2026), Multidisciplinary Indonesian Center Journal (MICJO)</title></circle></a>
<a href="https://www.semanticscholar.org/paper/21bc1118d469b5b47066f59683ae0eba268adb57" target="_blank" rel="noopener"><circle class="cit-dot" cx="397.3" cy="157.6" r="6" fill="#8B78C9"><title>A wicked socio-technical problem: Compassionate AI in education - Design propositions for multi-agent systems and field evidence on students&#x27;expectations of compassionate AI (2026)</title></circle></a>
<a href="https://doi.org/10.55151/ijeedu.v8i2.499" target="_blank" rel="noopener"><circle class="cit-dot" cx="460.6" cy="96.0" r="6" fill="#8B78C9"><title>AI Integration in Vocational EFL in China: A Qualitative Pedagogical Capability Framework from Teachers’ Perspectives (2026), International Journal of Environment, Engineering and Education</title></circle></a>
<a href="https://doi.org/10.52919/ijmlsp.v7i02.118" target="_blank" rel="noopener"><circle class="cit-dot" cx="455.2" cy="188.5" r="6" fill="#8B78C9"><title>Algorithmic Mediation and Linguistic Futures: Power, Pedagogy, and Practice in Multilingual Worlds (2025), International Journal of Multilingualism and Languages for Specific purposes</title></circle></a>
<text x="440" y="251" class="cit-map__l">Teacher guidance <tspan class="cit-map__n">12</tspan></text><text x="440" y="267" class="cit-map__s">risks and integration</text>
<circle cx="735" cy="150" r="81" fill="#FFDCC2" fill-opacity=".35" stroke="#C98B5C" stroke-opacity=".25"/>
<a href="https://doi.org/10.35870/ljit.v4i2.9174" target="_blank" rel="noopener"><circle class="cit-dot" cx="745.6" cy="150.0" r="6" fill="#C98B5C"><title>Illocutionary Changes and Student Uptake of Generative AI Feedback in Public Service Announcement Script Revision (2026), LANCAH: Jurnal Inovasi dan Tren</title></circle></a>
<a href="https://doi.org/10.35870/ljit.v4i2.8975" target="_blank" rel="noopener"><circle class="cit-dot" cx="721.5" cy="162.4" r="6" fill="#C98B5C"><title>Towards an AI Literacy Framework for Maritime English Education: Integrating Language, Professional, and Digital Competencies (2026), LANCAH: Jurnal Inovasi dan Tren</title></circle></a>
<a href="https://doi.org/10.36892/ijlls.v8i6.2855" target="_blank" rel="noopener"><circle class="cit-dot" cx="737.1" cy="126.4" r="6" fill="#C98B5C"><title>Generative AI in Secondary Language Education: Pedagogy, Skills, Outcomes, and Teacher Mediation (2026), International Journal of Language and Literary Studies</title></circle></a>
<a href="https://doi.org/10.63371/ic.v5.n4.a1741" target="_blank" rel="noopener"><circle class="cit-dot" cx="752.1" cy="172.3" r="6" fill="#C98B5C"><title>Exploring generative AI appropriation in Colombian adults’ informal English learning (2026), Ibero Ciencias - Revista Científica y Académica - ISSN 3072-7197</title></circle></a>
<a href="https://doi.org/10.56028/aehssr.17.1.546.2026" target="_blank" rel="noopener"><circle class="cit-dot" cx="703.7" cy="144.5" r="6" fill="#C98B5C"><title>Generative Artificial Intelligence-Assisted Second Language Acquisition: A Systematic Review Based on Behavioral, Emotional, and Cognitive Dimensions (2026), Advances in Education, Humanities and Social Science Research</title></circle></a>
<a href="https://doi.org/10.29140/lea.2026.104152" target="_blank" rel="noopener"><circle class="cit-dot" cx="764.7" cy="131.1" r="6" fill="#C98B5C"><title>An exploratory comparison of ChatGPT-generated and human-made Japanese reading comprehension test items (2026), Language Education &amp;amp; Assessment</title></circle></a>
<a href="https://doi.org/10.1007/s10639-025-13814-z" target="_blank" rel="noopener"><circle class="cit-dot" cx="725.1" cy="186.9" r="6" fill="#C98B5C"><title>Exploring the transformative power of GenAI in education: an exploratory journey from social studies classes (2025), Education and Information Technologies : Official Journal of the IFIP technical committee on Education</title></circle></a>
<a href="https://www.semanticscholar.org/paper/f2e8c1cfeab9f0362692f9d2ee9eea7a6c2c41ad" target="_blank" rel="noopener"><circle class="cit-dot" cx="716.1" cy="113.5" r="6" fill="#C98B5C"><title>Technology in Language Teaching &amp; Learning (n.d.)</title></circle></a>
<a href="https://doi.org/10.1186/s40862-026-00413-9" target="_blank" rel="noopener"><circle class="cit-dot" cx="776.1" cy="165.0" r="6" fill="#C98B5C"><title>Assessed academic writing outcomes in an AI-permitted research methodology course: evidence from EFL university students in Palestine (2026), Asian-Pacific Journal of Second and Foreign Language Education</title></circle></a>
<text x="735" y="251" class="cit-map__l">Who and where is studied <tspan class="cit-map__n">9</tspan></text><text x="735" y="267" class="cit-map__s">higher ed, EFL, English</text>
<circle cx="135" cy="390" r="81" fill="#FFD4E3" fill-opacity=".35" stroke="#C9708F" stroke-opacity=".25"/>
<a href="https://doi.org/10.1007/s44217-026-02369-x" target="_blank" rel="noopener"><circle class="cit-dot" cx="145.6" cy="390.0" r="6" fill="#C9708F"><title>Effects of generative AI assisted grammar instruction on Ethiopian EFL learners’ self-efficacy, metalinguistic awareness, and writing performance (2026), Discover Education</title></circle></a>
<a href="https://doi.org/10.1515/jccall-2026-0007" target="_blank" rel="noopener"><circle class="cit-dot" cx="121.5" cy="402.4" r="6" fill="#C9708F"><title>Chinese EFL learners’ agency in GenAI-assisted speech learning: a qualitative study through the lens of cultural-historical activity theory (2026), Journal of China Computer-Assisted Language Learning</title></circle></a>
<a href="https://doi.org/10.3389/fpsyg.2026.1837484" target="_blank" rel="noopener"><circle class="cit-dot" cx="137.1" cy="366.4" r="6" fill="#C9708F"><title>Profiles and transitions of psychological adaptation in AI-assisted Japanese language learning (2026), Frontiers in Psychology</title></circle></a>
<a href="https://doi.org/10.1186/s40359-026-05198-7" target="_blank" rel="noopener"><circle class="cit-dot" cx="152.1" cy="412.3" r="6" fill="#C9708F"><title>Intersections between AI affordances, autonomous learning, grit and AI-assisted L2 learning attitude: the moderating role of technology trust (2026), BMC Psychology</title></circle></a>
<a href="https://doi.org/10.51574/jrip.v6i2.5457" target="_blank" rel="noopener"><circle class="cit-dot" cx="103.7" cy="384.5" r="6" fill="#C9708F"><title>Students’ Engagement in AI-Supported English Language Learning: A Qualitative Case Study of Senior High School Students in Palopo City (2026), Jurnal Riset dan Inovasi Pembelajaran</title></circle></a>
<a href="https://doi.org/10.53577/oot.9.1.1" target="_blank" rel="noopener"><circle class="cit-dot" cx="164.7" cy="371.1" r="6" fill="#C9708F"><title>Comparison of AI-Supported and Traditional English for Specific Purposes Instruction among University Students (2026), Odgojno-obrazovne teme</title></circle></a>
<a href="https://doi.org/10.54855/979-8-9870112-9-4_7" target="_blank" rel="noopener"><circle class="cit-dot" cx="125.1" cy="426.9" r="6" fill="#C9708F"><title>English Majors’ and Non-English Majors’ Perceptions and Readiness For AI-Assisted Learning in English Language Courses: An Exploratory Study (2026), ICTE Conference Proceedings</title></circle></a>
<a href="https://www.semanticscholar.org/paper/99116160631b66db72a53cf54b2b9c0dd4e4f2a7" target="_blank" rel="noopener"><circle class="cit-dot" cx="116.1" cy="353.5" r="6" fill="#C9708F"><title>Reconstructing Student Learning Engagement through AI-Supported Service-Learning: Evidence from a Community-Based Educational Intervention in Eastern Indonesia (2025), Jurnal Penelitian dan Pengabdian kepada Masyarakat</title></circle></a>
<a href="https://doi.org/10.51302/tce.2026.25131" target="_blank" rel="noopener"><circle class="cit-dot" cx="176.1" cy="405.0" r="6" fill="#C9708F"><title>Mediación de la inteligencia artificial en el aprendizaje de la gramática china: uso, percepciones y fiabilidad en estudiantes universitarios (2026), Revista Tecnología, Ciencia y Educación</title></circle></a>
<text x="135" y="491" class="cit-map__l">Learner engagement <tspan class="cit-map__n">9</tspan></text><text x="135" y="507" class="cit-map__s">motivation and agency</text>
<circle cx="360" cy="395" r="74" fill="#D6EBC9" fill-opacity=".35" stroke="#79A85E" stroke-opacity=".25"/>
<a href="https://doi.org/10.54963/dtra.v5i3.6714" target="_blank" rel="noopener"><circle class="cit-dot" cx="370.6" cy="395.0" r="6" fill="#79A85E"><title>Language Ideology Formation in AI-Mediated Educational Context: A Sociolinguistic Analysis (2026), Digital Technologies Research and Applications</title></circle></a>
<a href="https://doi.org/10.1109/ICISS71466.2026.11715047" target="_blank" rel="noopener"><circle class="cit-dot" cx="346.5" cy="407.4" r="6" fill="#79A85E"><title>When Policy Meets Pedagogy: Pre-service Teachers&#x27; Perspectives on AI Integration in Child-Friendly Classrooms (2026), International Conferences on Information Science and System</title></circle></a>
<a href="https://doi.org/10.2478/ristal-2026-0005" target="_blank" rel="noopener"><circle class="cit-dot" cx="362.1" cy="371.4" r="6" fill="#79A85E"><title>AI-Assisted Acquisition of Word Meaning While Reading: Results of a Pilot Study (2026), RISTAL</title></circle></a>
<a href="https://doi.org/10.1109/CSTE69562.2026.11649691" target="_blank" rel="noopener"><circle class="cit-dot" cx="377.1" cy="417.3" r="6" fill="#79A85E"><title>Refinement or Replacement? Comparing Scaffolded and Traditional Prompts in AI Assisted EFL Revision (2026), 2026 8th International Conference on Computer Science and Technologies in Education (CSTE)</title></circle></a>
<a href="https://doi.org/10.1109/ACCESS.2026.3719079" target="_blank" rel="noopener"><circle class="cit-dot" cx="328.7" cy="389.5" r="6" fill="#79A85E"><title>Self-Regulation, Scaffolding, and the Illusion of Improvement: A Quasi-Experimental Evaluation of an LLM-Based Programming Help Tool (2026), IEEE Access</title></circle></a>
<a href="https://doi.org/10.36941/jesr-2026-0361" target="_blank" rel="noopener"><circle class="cit-dot" cx="389.7" cy="376.1" r="6" fill="#79A85E"><title>Conceptualizing AI-Driven Learning in Second Language Education (2026), Journal of Educational and Social Research</title></circle></a>
<a href="https://doi.org/10.1007/s44217-026-02167-5" target="_blank" rel="noopener"><circle class="cit-dot" cx="350.1" cy="431.9" r="6" fill="#79A85E"><title>A scoping review of voice based AI chatbots in EFL learners’ meaning focused speaking in higher education (2026), Discover Education</title></circle></a>
<text x="360" y="489" class="cit-map__l">Rapid growth <tspan class="cit-map__n">7</tspan></text><text x="360" y="505" class="cit-map__s">of the field</text>
<circle cx="565" cy="395" r="69" fill="#FFF0B8" fill-opacity=".35" stroke="#B89A2E" stroke-opacity=".25"/>
<a href="https://doi.org/10.36074/grail-of-science.11.12.2026.026" target="_blank" rel="noopener"><circle class="cit-dot" cx="575.6" cy="395.0" r="6" fill="#B89A2E"><title>THE DIDACTIC POTENTIAL OF GENERATIVE ARTIFICIAL INTELLIGENCE IN FOREIGN LANGUAGE EDUCATION FOR HIGHER EDUCATION STUDENTS (2026), Grail of Science</title></circle></a>
<a href="https://doi.org/10.61798/ijt.v3i4.1620" target="_blank" rel="noopener"><circle class="cit-dot" cx="551.5" cy="407.4" r="6" fill="#B89A2E"><title>Developing an Integrated YouTube and Generative AI Model for English Learning Among Non-English Majors (2026), International Journal of Teaching</title></circle></a>
<a href="https://doi.org/10.24093/awej/vol17no3.5" target="_blank" rel="noopener"><circle class="cit-dot" cx="567.1" cy="371.4" r="6" fill="#B89A2E"><title>Artificial Intelligence as a Pedagogical Bridge in Education Reform: Localizing EFL Listening Materials through Generative AI in Resource-Constrained Contexts (2026), Arab World English Journal</title></circle></a>
<a href="https://doi.org/10.3390/bs16071252" target="_blank" rel="noopener"><circle class="cit-dot" cx="582.1" cy="417.3" r="6" fill="#B89A2E"><title>Domain-Differentiated Generative AI Competency Self-Efficacy Among University EFL Teachers: Patterns and Predictors (2026), Behavioral Science</title></circle></a>
<a href="https://www.semanticscholar.org/paper/5ce8fd6b8cccf388c89be600da8697b77ee67120" target="_blank" rel="noopener"><circle class="cit-dot" cx="533.7" cy="389.5" r="6" fill="#B89A2E"><title>Artificial Intelligence in Language Education (n.d.)</title></circle></a>
<a href="https://doi.org/10.29140/97817637116240-21" target="_blank" rel="noopener"><circle class="cit-dot" cx="594.7" cy="376.1" r="6" fill="#B89A2E"><title>Beyond technical competencies: A critical analysis of global research on language teacher AI literacy (2025), Proceedings of the International CALL Research Conference</title></circle></a>
<text x="565" y="484" class="cit-map__l">Skill imbalance <tspan class="cit-map__n">6</tspan></text><text x="565" y="500" class="cit-map__s">writing dominates</text>
<circle cx="760" cy="395" r="60" fill="#DCE6F5" fill-opacity=".35" stroke="#6F8BB5" stroke-opacity=".25"/>
<a href="https://doi.org/10.25082/aere.2026.01.004" target="_blank" rel="noopener"><circle class="cit-dot" cx="770.6" cy="395.0" r="6" fill="#6F8BB5"><title>AI or I? Rethinking the English Teacher in the Age of Generative AI (2026), Advances in Educational Research and Evaluation</title></circle></a>
<a href="https://doi.org/10.68995/qjmr.v1i1.5" target="_blank" rel="noopener"><circle class="cit-dot" cx="746.5" cy="407.4" r="6" fill="#6F8BB5"><title>An Analysis of Chinese Language Learning Strategies of Korean Undergraduate Students Majoring in Chinese Studies (2026), Quillstone Journal of Multidisciplinary Research</title></circle></a>
<a href="https://doi.org/10.3390/jintelligence14100236" target="_blank" rel="noopener"><circle class="cit-dot" cx="762.1" cy="371.4" r="6" fill="#6F8BB5"><title>Metacognition in AI-Supported Second Language Learning: A Systematic Review of Constructs, Measures, and Evidence (2016–2026) (2026), Journal of Intelligence</title></circle></a>
<a href="https://doi.org/10.1109/ACCESS.2026.3743932" target="_blank" rel="noopener"><circle class="cit-dot" cx="777.1" cy="417.3" r="6" fill="#6F8BB5"><title>Multimodal Generative AI in Education: A Systematic Literature Review of Tasks, Modalities, and Methods (2026), IEEE Access</title></circle></a>
<text x="760" y="475" class="cit-map__l">Evidence quality <tspan class="cit-map__n">4</tspan></text><text x="760" y="491" class="cit-map__s">and review method</text>
<circle cx="915" cy="395" r="39" fill="#EADFD5" fill-opacity=".35" stroke="#9C8068" stroke-opacity=".25"/>
<a href="https://doi.org/10.12681/ijltic.44104" target="_blank" rel="noopener"><circle class="cit-dot" cx="915.0" cy="395.0" r="6" fill="#9C8068"><title>Simultaneous Interpreting and AI Text-Mediated Output (2026), International Journal of Language Translation and Intercultural Communication</title></circle></a>
<text x="915" y="454" class="cit-map__l">Human vs machine <tspan class="cit-map__n">1</tspan></text><text x="915" y="470" class="cit-map__s">interpreting (2025 article)</text>
</svg>
    <script>
// Citing-work map: dots drift in from a loose cloud and settle into their groups, then breathe.
document.addEventListener('DOMContentLoaded',function(){
  var m=document.querySelector('.cit-map'); if(!m||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var dots=[].slice.call(m.querySelectorAll('.cit-dot'));
  dots.forEach(function(d,i){
    var a=Math.random()*6.283, r=120+Math.random()*260;
    d.style.transform='translate('+(Math.cos(a)*r).toFixed(0)+'px,'+(Math.sin(a)*r).toFixed(0)+'px)';
    d.style.opacity=0; d.style.transitionDelay=(i*35)+'ms';
    d.parentNode.style.animationDelay=(-Math.random()*6).toFixed(2)+'s';
  });
  m.classList.add('cit-map--wait');
  var io=new IntersectionObserver(function(es){
    if(!es[0].isIntersecting) return; io.disconnect(); m.classList.remove('cit-map--wait'); m.classList.add('cit-map--go');
    dots.forEach(function(d){ d.style.transform=''; d.style.opacity=''; });
    setTimeout(function(){ m.classList.add('cit-map--live'); }, dots.length*35+1800);
  },{threshold:.35});
  io.observe(m);
});
</script>
    <p class="cit-card__src">Each dot is one citing work, grouped by what it draws from my research; hover for the title, click to open it. Based on the 60 citing works whose citation sentences are available in Semantic Scholar (December 2026); grouping coded by hand.</p>
  </div>
</div>
</details>

<div class="pub-yr"><h3>2027</h3><div>

<details class="pub-acc pub-acc--lang">
<summary class="pub-item">  <div class="pub-item__bd">
    <p class="pub-item__t">Less Convenience, More Agency: A Randomised Trial of Productive Friction in GenAI-Assisted Writing <span class="pub-badge pub-badge--q1">Q1 &middot; IF = 8.0</span></p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--lang">Language</span>Fei, X., Xia, Y., Yang, P., Huang, W., <strong>Tan, L.</strong>, &amp; Sun, L. &middot; <i>System, 145</i>, 104228</p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><a href="/publication/2027-less-convenience-more-agency">Read more</a></div>
</details>

</div></div>

<div class="pub-yr"><h3>2026</h3><div>

<details class="pub-acc pub-acc--hai">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/petechat-arxiv-positioning.jpg" alt="PeteChat positioning figure">
  <div class="pub-item__bd">
    <p class="pub-item__t">Tutor, Not Solver: Designing a Guardrailed AI Assistant for Learning in Higher Education: A Design Case of PeteChat <span class="pub-badge pub-badge--web">arXiv preprint</span></p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--hai">Human-AI</span>Li, B., <strong>Tan, L.</strong>, Zakharov, W., Acton, C. B., &amp; Qiu, Q. &middot; <i>arXiv:2606.09845</i></p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>A design-based research case of PeteChat, a locally hosted, course-aligned AI tutor at Purdue University. A 284-message baseline analysis and four expert sessions inform eight design principles for assessment-aware AI tutors.</p><a href="/publication/2026-tutor-not-solver">Read more</a></div>
</details>

<details class="pub-acc pub-acc--hai">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/answer-bot-to-tutor.png" alt="PeteChat design story">
  <div class="pub-item__bd">
    <p class="pub-item__t">From Answer Bot to Course Tutor: A Practical Design Case of a Guardrailed AI Assistant in Higher Education <span class="pub-badge pub-badge--upcoming">In Press</span></p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--hai">Human-AI</span>Li, B., <strong>Tan, L.</strong>, Zakharov, W., Qiu, Q., &amp; Acton, C. &middot; <i>Invited book chapter, Springer</i></p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>A design case of PeteChat, a course-aligned, guardrailed AI tutor built to keep students reasoning within the course rather than handing them finished work.</p><a href="/publication/answer-bot-to-tutor">Read more</a></div>
</details>

<details class="pub-acc pub-acc--lang">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/doubao-model.jpg" alt="AI-Human collaborative model">
  <div class="pub-item__bd">
    <p class="pub-item__t">Doubao as a GenAI Scaffold in Senior High School EFL Writing <span class="pub-badge pub-badge--q2">Q2</span></p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--lang">Language</span>Wang, S. &amp; <strong>Tan, L.</strong> &middot; <i>Psicologia Educativa, 14</i>, 19&ndash;33</p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>A mixed-methods case study examining senior high school students experiences using Doubao for AI-assisted English writing feedback.</p><a href="/publication/2026-doubao-genai-efl">Read more</a></div>
</details>

</div></div>

<div class="pub-yr"><h3>2025</h3><div>

<details class="pub-acc pub-acc--lang">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/two-years-edu-levels.jpg" alt="Educational levels distribution chart">
  <div class="pub-item__bd">
    <p class="pub-item__t">Two Years of Innovation: A Systematic Review of Empirical GenAI Research in Language Learning <span class="pub-badge pub-badge--q1">Q1 &middot; IF = 23.4</span></p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--lang">Language</span>Li, B., <strong>Tan, L.Y.</strong>, Wang, C., &amp; Lowell, V. &middot; <i>Computers and Education: AI, 9</i>, 100445</p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>A PRISMA systematic review analyzing 144 peer-reviewed articles on generative AI in language learning and teaching (2023–2024).</p><a href="/publication/2025-two-years-innovation">Read more</a></div>
</details>

<details class="pub-acc pub-acc--lang">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/mjss-cover.jpg" alt="Human vs machine interpreting">
  <div class="pub-item__bd">
    <p class="pub-item__t">Pointing to Context from a Relevance Theory Perspective: Human vs. Machine Interpreting</p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--lang">Language</span><strong>*Tan, L.Y.</strong> &amp; Gao, L. &middot; <i>Mediterranean Journal of Social Sciences, 16</i>(3), 1</p>
    <p class="pub-item__note">Earlier version presented at the XXIInd International CALL Conference, Tokyo, Japan (2024).</p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>A quantitative quasi-experimental study comparing context-awareness capabilities of human interpreters vs. machine translation devices using Relevance Theory and Coh-Metrix analysis.</p><a href="/publication/2025-pointing-to-context">Read more</a></div>
</details>

</div></div>

<div class="pub-yr"><h3>2023</h3><div>

<details class="pub-acc pub-acc--lang">
<summary class="pub-item">  <img class="pub-item__th" src="/images/pubs/clil-cover.png" alt="CLIL paper">
  <div class="pub-item__bd">
    <p class="pub-item__t">Study on MTI Talent Cultivation Mode from the Perspective of CLIL</p>
    <p class="pub-item__m"><span class="strand-tag strand-tag--lang">Language</span>Gao, L. &amp; <strong>*Tan, Y.</strong> &middot; <i>Education Advances, 13</i>(12), 10029&ndash;10034</p>
  </div>
  <span class="pub-acc__btn" aria-hidden="true"></span>
</summary>
<div class="pub-acc__body"><p>This study proposes CLIL-inspired reforms for Master of Translation and Interpreting programs.</p><a href="/publication/2023-clil-translation">Read more</a></div>
</details>

</div></div>

<h2>Conference Presentations &amp; Invited Talks</h2>

<div class="conf-item">
  <span class="conf-item__y">2026</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> Scaffolding Extramural GAI-mediated Informal Digital Learning of English for Pragmatic Competence: An Epistemic Network Analysis</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--lang">Language</span><strong>*Tan, L.</strong>, Lowell, V., Li, B., &amp; Fei, X. &middot; AECT International Convention, Chicago, IL &middot; Nov 2026</p>
    <style>.mmari-strip.aect26-strip img{flex:1 1 0;max-width:150px;height:auto;aspect-ratio:4/3}</style>
    <div class="mmari-strip aect26-strip" style="margin:.6rem 0 0">
      <img src="/images/aect26/1.jpg" alt="Lily Tan presenting at AECT 2026, Palmer House, Chicago" style="object-position:30% 50%">
      <img src="/images/aect26/2.jpg" alt="Lily Tan presenting study findings at AECT 2026, Chicago" style="object-position:70% 50%">
      <img src="/images/aect26/3.jpg" alt="Purdue LDT group dinner at AECT 2026, Chicago">
      <img src="/images/aect26/5.jpg" alt="Dinner with colleagues at AECT 2026, Chicago">
      <img src="/images/aect26/4.jpg" alt="Purdue reception at AECT 2026, Chicago">
    </div>
  </div>
</div>

<div class="conf-item">
  <span class="conf-item__y">2026</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> A Design Case of PeteChat: Designing AI Tutors That Teach Students How to Think, Not What to Answer</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--hai">Human-AI</span>Li, B., <strong>Tan, L.</strong>, Zakharov, W., Qiu, Q., &amp; Acton, C. &middot; AECT International Convention, Chicago, IL &middot; Nov 2026</p>
  </div>
</div>


<a class="conf-item conf-item--featured" href="/images/pubs/p12-2026-cert.jpg" target="_blank" rel="noopener">
  <span class="conf-item__y">2026</span>
  <img class="pub-item__th" src="/images/pubs/p12-2026-cert.jpg" alt="Purdue AI in P-12 Education Conference 2026 certificate, Lily Tan">
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> From IDLE to AI-Mediated IDLE: What 214 Studies Can and Cannot Tell Us About Informal Digital Learning of English</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--lang">Language</span><strong>Tan, L.</strong>, Lowell, V., Li, B., &amp; Fei, X. &middot; Purdue AI in P-12 Education Conference, West Lafayette, IN &middot; Nov 2026</p>
  </div>
</a>

<a class="conf-item" href="/publication/2026-aera-meta-analysis">
  <span class="conf-item__y">2026</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> A Meta-analysis on the Achievement of Technology on Students from Low-income Families</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--evid">Evidence</span><strong>*Tan, L.</strong>, Lowell, V., &amp; Li, B. &middot; AERA Annual Meeting, Los Angeles, CA &middot; Apr 2026</p>
  </div>
</a>

<a class="conf-item conf-item--featured" href="/publication/2026-clawdbot-unboxed">
  <span class="conf-item__y">2026</span>
  <img class="pub-item__th pub-item__th--tall" src="/images/pubs/clawdbot-poster.jpg" alt="Clawdbot Unboxed talk poster">
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--talk">Talk</span> Clawdbot Unboxed: What It Does, Why It&rsquo;s Hot, and Where It Breaks</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--hai">Human-AI</span><strong>Tan, L.</strong> &middot; Invited talk, AI Lunch and Learn Series, Purdue College of Education</p>
    <p class="pub-item__note">A hands-on unboxing of Clawdbot for the College of Education AI community &middot; poster and slides on the talk page.</p>
  </div>
</a>

<div class="conf-item">
  <span class="conf-item__y">2025</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> Assessing the Effects of Extramural GAI-mediated IDLE on Pragmatic Competence</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--lang">Language</span><strong>Tan, L.</strong>, Lowell, V. &amp; Li, B. &middot; Purdue AI in P-12 Conference, West Lafayette, IN</p>
  </div>
</div>

<div class="conf-item">
  <span class="conf-item__y">2025</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> Artificial Authenticity and Academic Integrity in an Age of Generative AI</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--evid">Evidence</span>Li, B., Wang, J., &amp; <strong>Tan, L.</strong> &middot; AECT International Convention, Las Vegas, NV</p>
  </div>
</div>

<a class="conf-item" href="/publication/2024-call-context">
  <span class="conf-item__y">2024</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> Pointing to Context from a Relevance Theory Perspective: A Comparative Study of Human and Machine Interpreting</p>
    <p class="conf-item__m"><span class="strand-tag strand-tag--lang">Language</span><strong>Tan, L.</strong> &middot; XXIInd International CALL Conference, Tokyo, Japan &middot; Sep 2024</p>
  </div>
</a>

<a class="conf-item" href="/publication/2024-sociocultural-ai">
  <span class="conf-item__y">2024</span>
  <div class="conf-item__bd">
    <p class="conf-item__t"><span class="pub-badge pub-badge--conf">Conf</span> Exploring the Extracurricular Development of AI-Assisted English Learners: A Phenomenological Exploration</p>
    <p class="conf-item__m"><strong>Tan, L.</strong> &amp; Zhang, Y. &middot; 3rd International Conference on Sociocultural Theory and Foreign Language Research, Guangdong, China &middot; May 2024</p>
  </div>
</a>

<!-- ========== RESEARCH TRAINING ========== -->
<section id="research-training" style="margin:1.6rem 0 2.2rem">
  <h2>Research Training</h2>
  <div style="padding:1.3rem 1.4rem;border-radius:14px;background:#fff;border:1px solid #eee9f3;box-shadow:0 4px 20px rgba(124,58,237,.08)">
    <p class="pub-item__t" style="margin:0">Modern Meta-Analysis Research Institute (MMARI) <span class="pub-badge" style="background:#ede9fe;color:#7c3aed">NSF-funded</span></p>
    <p class="pub-item__m" style="margin-top:4px">Chicago, IL &middot; July 2026</p>
    <p style="font-size:.85rem;color:#4a5568;line-height:1.7;margin:.7rem 0 0">Selected participant in an NSF-funded training institute on modern meta-analysis hosted by Georgia State University, learning from <a href="https://scholar.google.com/citations?user=4gzTEBYAAAAJ" target="_blank" rel="noopener">Terri Pigott</a>, <a href="https://scholar.google.com/citations?user=WPYewbEAAAAJ" target="_blank" rel="noopener">Ryan Williams</a>, and <a href="https://scholar.google.com/citations?user=8avc3psAAAAJ" target="_blank" rel="noopener">Elizabeth Tipton</a>, together with the institute&rsquo;s graduate students. The program covered effect-size computation and synthesis workflows in R/RStudio and Open Science practices for transparent, reproducible evidence synthesis. This training directly supports my evidence-synthesis research line.</p>
    <style>
      .mmari-strip{display:flex;gap:8px;margin-top:.9rem}
      .mmari-strip img{flex:1;min-width:0;height:90px;object-fit:cover;border-radius:8px;border:1px solid #eee9f3;transition:transform .3s ease,box-shadow .3s}
      .mmari-strip img:hover{transform:scale(2.2);box-shadow:0 10px 30px rgba(30,27,75,.25);position:relative;z-index:5}
      .mmari-strip img:first-child:hover{transform-origin:left center}
      .mmari-strip img:last-child:hover{transform-origin:right center}
    </style>
    <div class="mmari-strip">
      <img src="/images/mmari/1.jpg" alt="MMARI 2026 cohort, Chicago">
      <img src="/images/mmari/2.jpg" alt="MMARI 2026, Chicago" style="object-position:50% 18%">
      <img src="/images/mmari/3.jpg" alt="MMARI 2026, Chicago" style="object-position:50% 65%">
      <img src="/images/mmari/4.jpg" alt="MMARI 2026, Chicago">
      <img src="/images/mmari/5.jpg" alt="MMARI 2026 working session, Chicago" style="object-position:50% 28%">
    </div>
  </div>
</section>

</div>