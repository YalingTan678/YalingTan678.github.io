---
layout: single
title: "Design Portfolio"
permalink: /design/
author_profile: true
---

<style>
  .design-content { font-size: 0.95rem; line-height: 1.75; }
  .design-content h2 {
    font-size: 0.8rem; font-weight: 600; letter-spacing: 0.1em;
    text-transform: uppercase; color: #2a7ae2;
    margin-top: 2.2rem; margin-bottom: 1rem;
    padding-bottom: 0.4rem; border-bottom: 2px solid #eef4ff;
  }
  .design-content .philosophy {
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
  .design-content .philosophy:hover {
    box-shadow: 0 4px 24px rgba(99,102,241,.1);
    border-color: rgba(139,92,246,.2);
  }
  .design-content .philosophy::before {
    content: "\201C";
    position: absolute;
    top: -0.1rem; left: 0.8rem;
    font-size: 3.5rem;
    font-family: Georgia, serif;
    color: rgba(139,92,246,.12);
    line-height: 1;
  }
  .design-content .philosophy::after {
    content: "";
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f59e0b);
    border-radius: 0 0 14px 14px;
    opacity: 0;
    transition: opacity .4s;
  }
  .design-content .philosophy:hover::after {
    opacity: 1;
  }

  /* ===== Portfolio Grid ===== */
  .design-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.4rem;
    margin-top: 1rem;
  }

  .design-card {
    display: flex;
    flex-direction: column;
    border: 1px solid #e8edf5;
    border-radius: 14px;
    background: #fff;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
    cursor: pointer;
  }
  .design-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
    border-color: #2a7ae2;
    color: inherit;
    text-decoration: none;
  }

  .design-card__img {
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: linear-gradient(135deg, #eef4ff, #f8fafc);
  }
  .design-card__img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  .design-card:hover .design-card__img img {
    transform: scale(1.05);
  }
  .design-card__img--placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    color: #94a3b8;
  }

  .design-card__body {
    padding: 1rem 1.2rem 1.2rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .design-card__title {
    font-weight: 650;
    font-size: 0.95rem;
    color: #1a1a2e;
    line-height: 1.4;
    margin-bottom: 0.2rem;
  }
  .design-card__tags {
    display: flex;
    gap: 0.3rem;
    flex-wrap: wrap;
    margin-bottom: 0.5rem;
  }
  .design-tag {
    font-size: 0.65rem;
    font-weight: 600;
    padding: 0.15rem 0.45rem;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    white-space: nowrap;
  }
  .design-tag--figma    { background: #fce7f3; color: #be185d; }
  .design-tag--canva    { background: #dbeafe; color: #2563eb; }
  .design-tag--video    { background: #ede9fe; color: #7c3aed; }
  .design-tag--web      { background: #d1fae5; color: #059669; }
  .design-tag--print    { background: #fef3c7; color: #d97706; }
  .design-tag--branding { background: #fee2e2; color: #dc2626; }

  .design-card__desc {
    font-size: 0.84rem;
    color: #4a5568;
    line-height: 1.6;
    flex: 1;
  }
  .design-card__link {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.78rem;
    color: #2a7ae2;
    margin-top: 0.6rem;
    font-weight: 500;
  }

  /* ===== Featured Project (horizontal) ===== */
  .featured-project {
    display: flex;
    gap: 1.2rem;
    padding: 1rem 1.1rem;
    margin-bottom: 1rem;
    border: 1px solid #e8edf5;
    border-radius: 14px;
    background: #fff;
    align-items: center;
    transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  }
  .featured-project:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    border-color: #2a7ae2;
  }
  .featured-project__video {
    position: relative;
    flex-shrink: 0;
    width: 240px;
    aspect-ratio: 16 / 9; /* native video proportions, scaled down */
    border-radius: 10px;
    overflow: hidden;
    background: #000;
    cursor: pointer;
  }
  .featured-project__video img {
    width: 100%;
    height: 100%;
    display: block;
    opacity: 0.85;
    transition: transform 0.4s, opacity 0.3s;
  }
  .featured-project:hover .featured-project__video img {
    transform: scale(1.05);
    opacity: 1;
  }
  /* Card whose image fills the left side edge to edge */
  .featured-project--bleed { padding: 0; align-items: stretch; overflow: hidden; gap: 0; }
  .featured-project--bleed .featured-project__video { width: 56%; aspect-ratio: auto; min-height: 220px; border-radius: 0; background: #fff; }
  .featured-project--bleed .featured-project__video img { position: absolute; inset: 0; object-fit: contain; object-position: center; opacity: 1; }
  .featured-project--bleed .featured-project__info { padding: 1rem 1.2rem; align-self: center; }
  .featured-project--bleed:hover .featured-project__video img { transform: scale(1.02); } /* gentler zoom so the banner text stays in view */
  /* Links as macaron pill buttons, colors from the site palette */
  .featured-project--bleed .design-card__link { display: inline-block; padding: 5px 13px; border-radius: 999px; color: var(--ink); font-size: .78rem; font-weight: 500; text-decoration: none; transition: transform .2s, filter .2s; }
  .featured-project--bleed .design-card__link:hover { transform: translateY(-1px); filter: saturate(1.4); }
  .featured-project--bleed .design-card__link:nth-child(5n+1) { background: var(--t-teal); }
  .featured-project--bleed .design-card__link:nth-child(5n+2) { background: var(--t-pink); }
  .featured-project--bleed .design-card__link:nth-child(5n+3) { background: var(--t-apricot); }
  .featured-project--bleed .design-card__link:nth-child(5n+4) { background: var(--t-lilac); }
  .featured-project--bleed .design-card__link:nth-child(5n+5) { background: var(--t-green); }
  @media (max-width: 768px) { .featured-project--bleed .featured-project__video { width: 100%; aspect-ratio: 1400 / 613; min-height: 0; } }
  .featured-project__info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* ===== Alt Featured Project ===== */
  .featured-project--dark {
    background: #fff;
    border-color: #e8edf5;
    text-decoration: none;
    color: inherit;
  }
  .featured-project--dark:hover {
    border-color: #2a7ae2;
    color: inherit;
    text-decoration: none;
  }
  .featured-project--dark, .featured-project--dark * {
    font-style: normal;
    text-decoration: none !important; /* the whole card is an <a>; kill theme underline on all inner text */
  }

  .featured-project__preview {
    flex-shrink: 0;
    width: 240px;
    border-radius: 10px;
    overflow: hidden;
  }
  .featured-project__preview img {
    width: 100%;
    height: auto;
    display: block;
  }
  /* ===== Video Card ===== */
  .design-card__video {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: #000;
    cursor: pointer;
  }
  .design-card__video img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
    opacity: 0.85;
  }
  .design-card:hover .design-card__video img {
    transform: scale(1.05);
    opacity: 1;
  }
  .design-card__play {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 48px; height: 48px;
    border-radius: 50%;
    background: rgba(255,255,255,0.92);
    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .design-card:hover .design-card__play {
    transform: translate(-50%, -50%) scale(1.1);
    box-shadow: 0 6px 24px rgba(0,0,0,0.3);
  }
  .featured-project__video .design-card__play {
    width: 36px; height: 36px;
  }
  .featured-project__video .design-card__play::after {
    border-width: 6px 0 6px 10px;
  }
  .design-card__play::after {
    content: '';
    display: block;
    width: 0; height: 0;
    border-style: solid;
    border-width: 8px 0 8px 14px;
    border-color: transparent transparent transparent #2a7ae2;
    margin-left: 3px;
  }

  .featured-project--stack {
    flex-direction: column;
    align-items: stretch;
    gap: 0.9rem;
  }
  .featured-project--stack .newsletter-row {
    padding-bottom: 0.5rem;
    margin-bottom: -0.2rem;
  }
  /* ===== PALDT Newsletter Row with hover-scroll ===== */
  .newsletter-row {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    padding-bottom: 0.8rem;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }
  .newsletter-row::-webkit-scrollbar {
    height: 6px;
  }
  .newsletter-row::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
  }
  .newsletter-row::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
  }

  .nl-scroll-card {
    flex-shrink: 0;
    width: 160px;
    height: 232px;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #e8edf5;
    background: #fff;
    position: relative;
    cursor: pointer;
    scroll-snap-align: start;
    transition: box-shadow 0.3s, border-color 0.3s;
  }
  .nl-scroll-card:hover {
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
    border-color: #2a7ae2;
  }
  .nl-scroll-card img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
    object-position: top;
    transition: transform 3s ease-in-out;
    transform: translateY(0);
  }
  .nl-scroll-card:hover img {
    transform: translateY(var(--scroll-y, -70%));
  }
  /* Date label */
  .nl-scroll-card__label {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 0.4rem 0.6rem;
    background: linear-gradient(transparent, rgba(0,0,0,0.6));
    color: #fff;
    font-size: 0.72rem;
    font-weight: 600;
    text-align: center;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s;
  }
  .nl-scroll-card:hover .nl-scroll-card__label {
    opacity: 1;
  }
  /* Scroll hint icon */
  .nl-scroll-card::before {
    content: '\2195';
    position: absolute;
    top: 8px; right: 8px;
    width: 22px; height: 22px;
    border-radius: 6px;
    background: rgba(0,0,0,0.4);
    color: #fff;
    font-size: 0.65rem;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    opacity: 0.7;
    transition: opacity 0.3s;
  }
  .nl-scroll-card:hover::before {
    opacity: 0;
  }
  /* Fade hint at bottom */
  .nl-scroll-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 40px;
    background: linear-gradient(transparent, rgba(255,255,255,0.65));
    pointer-events: none;
    transition: opacity 0.3s;
  }
  .nl-scroll-card:hover::after {
    opacity: 0;
  }

  /* ===== Lily's Life app screens ===== */
  .app-shot {
    flex: 1 1 0; /* five screens share the row edge-to-edge, like the PALDT row */
    min-width: 0;
    scroll-snap-align: start;
  }
  @media (max-width: 768px) {
    .app-shot { flex: 0 0 132px; }
  }
  .app-shot img {
    width: 100%;
    aspect-ratio: 1162 / 2628; /* uniform phone ratio so captions align */
    object-fit: cover;
    display: block;
    border-radius: 14px;
    border: 1px solid #e8edf5;
    transition: box-shadow 0.3s, border-color 0.3s;
  }
  .app-shot__cap {
    display: block;
    text-align: center;
    font-size: 0.72rem;
    color: #64748b;
    margin-top: 0.4rem;
    font-weight: 500;
  }

  /* ===== Lightbox ===== */
  .design-lightbox {
    display: none;
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.85);
    z-index: 9999;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .design-lightbox.active { display: flex; }
  .design-lightbox img {
    max-height: 90vh;
    max-width: 90vw;
    border-radius: 8px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.4);
  }

  /* Responsive */
  @media (max-width: 768px) {
    .design-content { font-size: 0.9rem; }
    .design-content .philosophy { padding: 1.2rem 1.3rem; font-size: 0.9rem; }
    .design-grid { grid-template-columns: 1fr; }
    .featured-project { flex-direction: column; }
    .featured-project__video { width: 100%; }
    .featured-project__preview { width: 100%; }
  }
  @media (max-width: 400px) {
    .design-content .philosophy { padding: 1rem; margin-bottom: 1.5rem; }
    .design-card__img { height: 160px; }
  }
</style>

<div class="design-content">

<div class="philosophy">
I believe great design serves learning. Whether it's a course interface, a conference poster, or a social media graphic, I approach every project with the same goal: make information clear, inviting, and accessible. My design work bridges instructional design thinking with visual communication.
</div>

<h2>Featured Projects</h2>

<!-- KLI x Purdue UXD Experience Studio (Fall 2026) -->
<div class="featured-project featured-project--bleed">
  <div class="featured-project__video" onclick="openLightbox('/images/design/kli-studio-banner.jpg')">
    <img src="/images/design/kli-studio-banner.jpg" alt="Designing for AI Readiness: Key Lime Interactive team, Purdue UXD Experience Studio, Fall 2026">
  </div>
  <div class="featured-project__info">
    <div class="design-card__title" style="font-size:0.95rem;">AI Experience Readiness &middot; Key Lime Interactive &times; Purdue UXD Experience Studio</div>
    <div class="design-card__tags" style="margin-top:0.3rem;">
      <span class="design-tag design-tag--web">UX Research</span>
      <span class="design-tag" style="background:#ecfccb;color:#4d7c0f;">Responsible AI</span>
    </div>
    <div class="design-card__desc" style="margin-top:0.4rem;font-size:0.8rem;line-height:1.55;">
      Fall 2026 industry-sponsored studio with Key Lime Interactive. Our six-person team designed an interactive post-assessment report that helps executives understand their organization&rsquo;s AI maturity stage, score, and next steps. The work moved from a literature review and comparative analysis through low-fidelity wireframes, comparative concept testing, and concept testing with the sponsor&rsquo;s leadership to mid-fidelity and high-fidelity prototypes.
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem 0.5rem;margin-top:0.6rem;">
    <span class="design-card__link" style="margin-top:0;" onclick="window.open('https://engineering.purdue.edu/ExStudio/teams-history/teams-fa26/','_blank')">Experience Studio Fall 2026 teams &rarr;</span>
    <span class="design-card__link" style="margin-top:0;" onclick="window.open('https://www.linkedin.com/feed/update/urn:li:ugcPost:7526714501593972736/','_blank')">LinkedIn post &rarr;</span>
    <span class="design-card__link" style="margin-top:0;" onclick="window.open('/files/design/KLI_Final_Presentation_Team.pdf','_blank')">Final presentation (team, PDF) &rarr;</span>
    <span class="design-card__link" style="margin-top:0;" onclick="window.open('/files/design/KLI_Team_Documentation.pdf','_blank')">Documentation (team, PDF) &rarr;</span>
    <span class="design-card__link" style="margin-top:0;" onclick="window.open('https://www.figma.com/proto/xKYq3oimlCP4c212H4EdNv/-HANDOFF--Purdue-UX-x-KLI-Design?node-id=718-330&amp;p=f&amp;scaling=min-zoom&amp;content-scaling=fixed&amp;starting-point-node-id=718%3A330&amp;page-id=366%3A2','_blank')">Figma prototype &rarr;</span>
    </div>
  </div>
</div>
<style>
  .kli-slides { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin: -.4rem 0 1.6rem; }
  .kli-slide { margin: 0; cursor: zoom-in; }
  .kli-slides .kli-slide img { display: block; margin: 0; width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 10px; border: 1px solid rgba(0,0,0,.08); transition: transform .2s, box-shadow .2s; }
  .kli-slide:hover img { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,.12); }
  .kli-slides .kli-slide figcaption { font-family: inherit; font-size: .74rem; color: #555; margin: .35rem 0 0; padding: 0; text-align: left; }
  @media (max-width: 700px) { .kli-slides { grid-template-columns: repeat(2, 1fr); } }
</style>
<div class="kli-slides">
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide1.jpg')"><img src="/images/design/kli/slide1.jpg" alt="Final presentation slide: About Key Lime Interactive" loading="lazy"><figcaption>About Key Lime Interactive</figcaption></figure>
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide2.jpg')"><img src="/images/design/kli/slide2.jpg" alt="Final presentation slide: Low-fidelity variants" loading="lazy"><figcaption>Low-fidelity variants</figcaption></figure>
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide3.jpg')"><img src="/images/design/kli/slide3.jpg" alt="Final presentation slide: Mid-fidelity prototype" loading="lazy"><figcaption>Mid-fidelity prototype</figcaption></figure>
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide4.jpg')"><img src="/images/design/kli/slide4.jpg" alt="Final presentation slide: Design decision 1: make the score interpretable" loading="lazy"><figcaption>Design decision 1: make the score interpretable</figcaption></figure>
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide5.jpg')"><img src="/images/design/kli/slide5.jpg" alt="Final presentation slide: Design decision 2: explain evidence confidence" loading="lazy"><figcaption>Design decision 2: explain evidence confidence</figcaption></figure>
  <figure class="kli-slide" onclick="openLightbox('/images/design/kli/slide6.jpg')"><img src="/images/design/kli/slide6.jpg" alt="Final presentation slide: Design decision 3: make the first action easy to start" loading="lazy"><figcaption>Design decision 3: make the first action easy to start</figcaption></figure>
</div>

<!-- Purdue Libraries RA Video Series -->
<div class="featured-project">
  <div class="featured-project__video" onclick="window.open('/files/zotero-tutorial.mp4','_blank')">
    <img src="/images/design/zotero-thumb.jpg" alt="Zotero Tutorial Video thumbnail">
    <div class="design-card__play"></div>
  </div>
  <div class="featured-project__info">
    <div class="design-card__title" style="font-size:0.95rem;">Purdue Libraries Instructional Video Series</div>
    <div class="design-card__tags" style="margin-top:0.3rem;">
      <span class="design-tag design-tag--video">Video</span>
      <span class="design-tag design-tag--web">Coding</span>
    </div>
    <div class="design-card__desc" style="margin-top:0.4rem;font-size:0.8rem;line-height:1.55;">
      As a Research Assistant at Purdue Libraries &amp; School of Information Studies (2025&ndash;2026), I designed and produced short instructional videos on essential research skills: Zotero, research guides, systematic writing, and data management.
    </div>
    <span class="design-card__link" style="margin-top:0.6rem;" onclick="window.open('/files/zotero-tutorial.mp4','_blank')">Watch Zotero tutorial &rarr;</span>
  </div>
</div>

<!-- Interview Prep Skills -->
<a class="featured-project featured-project--dark" href="https://github.com/YalingTan678/interview-prep-skills" target="_blank" style="font-style:normal;">
  <div class="featured-project__preview">
    <img src="/images/design/ips-skills-overview.jpg" alt="Interview Prep Skills overview: 11 skills grid">
  </div>
  <div class="featured-project__info">
    <div class="design-card__title" style="font-size:0.95rem;">Interview Prep Skills</div>
    <div class="design-card__tags" style="margin-top:0.3rem;">
      <span class="design-tag design-tag--web">Web</span>
      <span class="design-tag" style="background:#ede9fe;color:#7c3aed;">Agent Skills</span>
    </div>
    <div class="design-card__desc" style="margin-top:0.4rem;font-size:0.8rem;line-height:1.55;">
      A systematic, framework-driven interview preparation system for university students, built as an Agent Skills suite of 11 interactive skills covering the full interview lifecycle, from decoding job descriptions and tailoring resumes to mock interviews and follow-ups.
    </div>
    <span class="design-card__link" style="margin-top:0.6rem;">View on GitHub &rarr;</span>
  </div>
</a>

<!-- PALDT Newsletters -->
<div class="featured-project featured-project--stack">
  <div class="featured-project__info">
    <div class="design-card__title" style="font-size:0.95rem;">PALDT Newsletters</div>
    <div class="design-card__tags" style="margin-top:0.3rem;">
      <span class="design-tag design-tag--print">Newsletter</span>
      <span class="design-tag design-tag--branding">PALDT</span>
    </div>
    <div class="design-card__desc" style="margin-top:0.4rem;font-size:0.8rem;line-height:1.55;">
      Biweekly newsletters designed for the Purdue Association of Learning Design and Technology (PALDT) as Marketing &amp; Design Officer, created with Publicate: announcements, workshops, events, and community spotlights. Hover to skim an issue, click to read it in full.
    </div>
  </div>
<div class="newsletter-row">
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-mar22.jpg')">
    <img src="/images/design/paldt-mar22.jpg" alt="PALDT Newsletter Mar 22, 2026">
    <span class="nl-scroll-card__label">Mar 22, 2026</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-mar09.jpg')">
    <img src="/images/design/paldt-mar09.jpg" alt="PALDT Newsletter Mar 9, 2026">
    <span class="nl-scroll-card__label">Mar 9, 2026</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-jan26.jpg')">
    <img src="/images/design/paldt-jan26.jpg" alt="PALDT Newsletter Jan 26, 2026">
    <span class="nl-scroll-card__label">Jan 26, 2026</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-w3.jpg')">
    <img src="/images/design/paldt-w3.jpg" alt="PALDT Newsletter W3">
    <span class="nl-scroll-card__label">Sep 8, 2025</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-oct06.jpg')">
    <img src="/images/design/paldt-oct06.jpg" alt="PALDT Newsletter Oct 6, 2025">
    <span class="nl-scroll-card__label">Oct 6, 2025</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-sep22.jpg')">
    <img src="/images/design/paldt-sep22.jpg" alt="PALDT Newsletter Sep 22, 2025">
    <span class="nl-scroll-card__label">Sep 22, 2025</span>
  </div>
  <div class="nl-scroll-card" onclick="openLightbox('/images/design/paldt-sep08.jpg')">
    <img src="/images/design/paldt-sep08.jpg" alt="PALDT Newsletter Sep 8, 2025">
    <span class="nl-scroll-card__label">Sep 8, 2025</span>
  </div>
</div>
</div>

<div class="design-lightbox" id="designLightbox" onclick="this.classList.remove('active')">
  <img src="" alt="Newsletter full view" id="lightboxImg">
</div>

</div>

<script>
 /* Hover-scroll: calculate scroll distance for each newsletter card */
document.querySelectorAll('.nl-scroll-card').forEach(function(card) {
  var img = card.querySelector('img');
  function calcScroll() {
    if (!img.naturalHeight) return;
    var cardH = card.offsetHeight;
    var imgH = (img.naturalWidth > 0) ? (card.offsetWidth / img.naturalWidth) * img.naturalHeight : img.naturalHeight;
    if (imgH > cardH) {
      var scrollDist = imgH - cardH;
      card.style.setProperty('--scroll-y', '-' + scrollDist + 'px');
      var duration = Math.max(2, Math.min(8, scrollDist / 150));
      img.style.transitionDuration = duration + 's';
    }
  }
  if (img.complete) { calcScroll(); } else { img.addEventListener('load', calcScroll); }
  window.addEventListener('resize', calcScroll);
});

 /* Lightbox */
function openLightbox(src) {
  var lb = document.getElementById('designLightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('active');
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') document.getElementById('designLightbox').classList.remove('active');
});
</script>
