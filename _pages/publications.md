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