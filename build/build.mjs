// Static page generator: node build/build.mjs  →  writes the .html pages into the site root.
// No dependencies. Edit build/data.mjs for copy, this file for layout.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE, PILLARS, DDB, PROJECTS, SERVICES, STEPS6, FAQ, ARTICLES, MARQUEE, LIGHTS, NAV } from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const P = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '');
const pad2 = n => String(n).padStart(2, '0');

/* ---------- icons ---------- */
const I = {
  arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>',
  arrowL: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 8H2M7 3 2 8l5 5"/></svg>',
  ne: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7"/></svg>',
  list: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 3h14M1 8h14M1 13h14"/></svg>',
  grid: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1" y="1" width="5.5" height="5.5"/><rect x="9.5" y="1" width="5.5" height="5.5"/><rect x="1" y="9.5" width="5.5" height="5.5"/><rect x="9.5" y="9.5" width="5.5" height="5.5"/></svg>',
  drag: '<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 8 4 13l5 5M17 8l5 5-5 5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M17 9a4 4 0 0 1 0 6"/><path class="x" d="m17 9 5 6m0-6-5 6" style="display:none"/></svg>',
};
// Stair mark — placeholder for the official logo file
const MARK = (cls = '') => `<svg class="${cls}" viewBox="0 0 30 34" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M7 1.5v30h21.5v-6.5H13V1.5z"/><path d="M13 9h6v6h-6"/><path d="M1.5 31.5h5.5"/></svg>`;
const LOGO = `<a class="logo" href="index.html" aria-label="One Storey, home">${MARK()}<span><b>ONE STOREY</b><small>Architecture | Interior Design</small></span></a>`;

/* ---------- images ---------- */
const KIND = { render: 'Visualisation', drawing: 'Drawing', photo: 'Photograph' };
const kindOf = n => /sketch/.test(n) ? 'drawing' : /photo/.test(n) ? 'photo' : 'render';
const img = (n, alt, { eager = false, sizes = '100vw', cls = '' } = {}) => {
  const small = /photo/.test(n); // the two real photographs are only 800px wide
  const srcset = small ? '' : ` srcset="assets/img/${n}-sm.jpg 900w, assets/img/${n}.jpg 2000w" sizes="${sizes}"`;
  return `<img${cls ? ` class="${cls}"` : ''} src="assets/img/${n}.jpg"${srcset} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const fig = (n, alt, { ratio = 'r169', wipe = true, tag = true, par = false, sizes, cls = '' } = {}) =>
  `<figure class="fig ${ratio}${wipe ? ' wipe' : ''} ${cls}"${par ? ' data-parallax' : ''}>${img(n, alt, { sizes })}${tag ? `<span class="tag">${KIND[kindOf(n)]}</span>` : ''}${wipe ? '<i class="wb"></i>' : ''}</figure>`;

/* ---------- shared chrome ---------- */
const head = (title, desc, page) => `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#F6F1EB">
<link rel="preload" href="assets/fonts/manrope-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 34"><rect width="30" height="34" fill="#F6F1EB"/><path d="M7 1.5v30h21.5v-6.5H13V1.5z" fill="none" stroke="#B47250" stroke-width="2"/></svg>')}">
<script>document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduce')</script>
</head>
<body data-page="${page}">
<a class="skip" href="#main">Skip to content</a>
<div class="prog" aria-hidden="true"><i></i></div>
<div class="pt" aria-hidden="true"></div>
`;

const header = (active, light = false) => `<header class="hd${light ? ' light' : ''}" data-light="${light ? 1 : 0}">
 <div class="wrap">
  ${LOGO}
  <nav class="nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <a class="btn mag" href="contact.html">Enquire <span class="ar">${I.arrow}</span></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu <i></i></button>
 </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
 <div class="menu-top"><div class="wrap">${LOGO}<button class="menu-close" type="button">Close <i></i></button></div></div>
 <div class="menu-body wrap">
  <ul class="menu-links" data-hp>${[['index.html', 'Home', 'prakash-double'], ...NAV].map(([h, t, im], i) => `<li><a href="${h}" data-img="${im}" style="--i:${i}"><span>${pad2(i + 1)}</span>${t}</a></li>`).join('')}</ul>
  <div class="menu-side">
   <div><h4>Talk to us</h4><a href="tel:${SITE.tel}">${SITE.phone}</a><br><a href="${SITE.wa}" target="_blank" rel="noopener">WhatsApp</a></div>
   <div><h4>Studio</h4><span class="tbc">Address to be confirmed</span><br>Bengaluru</div>
   <div><h4>Follow</h4><span class="tbc">Instagram · YouTube links to be confirmed</span></div>
  </div>
 </div>
 <div class="menu-foot"><div class="wrap"><span>Architecture | Interior Design</span><span>Bengaluru</span></div></div>
</div>
<div class="hp" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"><span></span></div>
`;

const footer = () => `<footer class="ft">
 <div class="wrap">
  <div class="ft-top">
   <div><span class="eb">Start a project</span><p class="h2" style="margin-top:20px">Let’s start with a <em>conversation.</em></p><a class="btn light mag mt-m" href="contact.html">Tell us about your project <span class="ar">${I.arrow}</span></a></div>
   <div class="ft-cols">
    <div><h4>Pages</h4><ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
    <div><h4>Contact</h4><ul><li><a href="tel:${SITE.tel}">${SITE.phone}</a></li><li><a href="${SITE.wa}" target="_blank" rel="noopener">WhatsApp</a></li><li class="tbc">Email to be confirmed</li><li class="tbc">Address to be confirmed</li></ul></div>
    <div><h4>Follow</h4><ul><li class="tbc">Instagram (link to confirm)</li><li class="tbc">YouTube (link to confirm)</li></ul></div>
   </div>
  </div>
  <p class="ft-word" aria-hidden="true">${'ONE STOREY'.split('').map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</p>
 </div>
 <div class="ft-bot"><div class="wrap flex-end" style="align-items:center"><span>© One Storey. Architecture | Interior Design, Bengaluru.</span><span>Preview build · not yet live</span><button type="button" data-top>Back to top ↑</button></div></div>
</footer>
<a class="wa" href="${SITE.wa}" target="_blank" rel="noopener" aria-label="Chat with One Storey on WhatsApp">${I.wa}</a>
<div class="lb" role="dialog" aria-modal="true" aria-label="Image viewer">
 <div class="lb-top"><span class="lb-ct"></span><button type="button" class="lb-x">Close ✕</button></div>
 <div class="lb-stage"><button type="button" class="arr prev" aria-label="Previous image">${I.arrowL}</button><img alt=""><button type="button" class="arr next2" aria-label="Next image">${I.arrow}</button></div>
 <div class="lb-bot"><span class="lb-cap"></span><span class="small" style="color:#B6B2AF">← → to browse · Esc to close</span></div>
</div>
<script src="assets/vendor/gsap.min.js"></script>
<script src="assets/vendor/ScrollTrigger.min.js"></script>
<script src="assets/vendor/lenis.min.js"></script>
<script src="assets/js/site.js"></script>
</body>
</html>`;

const page = ({ file, title, desc, active = '', light = false, body, name }) => {
  writeFileSync(join(ROOT, file), head(title, desc, name || file.replace('.html', '')) + header(active, light) + `<main id="main">\n${body}\n</main>\n` + footer());
  console.log('wrote', file);
};

/* ---------- reusable sections ---------- */
const TYPES = ['Architecture', 'Residential interiors', 'Commercial interiors', 'Not sure yet'];
const chips = (id) => `<fieldset class="field full"><legend>Project type</legend><div class="chips">${TYPES.map((t, i) => `<input type="radio" name="type" id="${id}-t${i}" value="${t}"><label for="${id}-t${i}">${t}</label>`).join('')}</div></fieldset>`;
const enquiryForm = (id, full = false) => `<form class="form" data-enquiry novalidate action="thank-you.html">
 <div class="field"><label for="${id}-n">Full name *</label><input id="${id}-n" name="name" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
 <div class="field"><label for="${id}-p">Phone number *</label><input id="${id}-p" name="phone" type="tel" autocomplete="tel" inputmode="tel" required><span class="err" aria-live="polite"></span></div>
 ${full ? `<div class="field"><label for="${id}-e">Email address</label><input id="${id}-e" name="email" type="email" autocomplete="email"></div><div class="field"><label for="${id}-l">Project location</label><input id="${id}-l" name="location"></div>` : ''}
 ${chips(id)}
 ${full ? `<div class="field full"><label for="${id}-m">Brief description of the project</label><textarea id="${id}-m" name="message"></textarea></div>` : ''}
 <div class="full"><button class="btn mag" type="submit">Start a conversation <span class="ar">${I.arrow}</span></button></div>
</form>`;

const ctaBand = (h, btn = 'Tell us about your project') => `<section class="sec tight panel" data-bg="#EFE6DD"><div class="wrap flex-end"><p class="h2 split" style="max-width:16ch">${h}</p><a class="btn mag" href="contact.html">${btn} <span class="ar">${I.arrow}</span></a></div></section>`;

const hoverList = (items) => `<ul class="hl" data-hp>${items.map((x, i) => `<li><a href="${x.href}" data-img="${x.img}"><span class="n">${pad2(i + 1)}</span><span class="th">${img(x.img, '', { sizes: '72px' })}</span><span class="t">${x.t}</span><span class="d">${x.d}</span><span class="c">${x.c || ''}</span></a></li>`).join('')}</ul>`;

const jcard = (a, sizes = '(max-width:900px) 80vw, 36vw') => `<a class="jcard" href="journal-${a.id}.html" data-cursor="Read"><figure class="fig">${img(a.img, a.t, { sizes })}</figure><span class="k">${a.cat} · ${a.mins} min</span><h3>${a.t}</h3><p>${a.sum}</p></a>`;

const postmark = (city) => `<svg class="pc-mark" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="pm-${city}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" stroke-width="1"/><text font-size="10.5" letter-spacing="3" fill="currentColor" font-family="Manrope,sans-serif"><textPath href="#pm-${city}">${city} · ONE STOREY · ${city} · </textPath></text><text x="60" y="57" text-anchor="middle" font-size="9" fill="currentColor" font-family="Manrope,sans-serif" letter-spacing="1">STUDIO</text><text x="60" y="70" text-anchor="middle" font-size="9" fill="currentColor" font-family="Manrope,sans-serif" letter-spacing="1">2025</text><path d="M0 52c20-6 30 6 50 0s30-6 70 0M0 66c20-6 30 6 50 0s30-6 70 0" fill="none" stroke="currentColor" stroke-width="1" opacity=".6"/></svg>`;

const postcard = (p, i) => `<article class="pc">
 <div class="pc-art" data-pc>
  <div class="pc-card"><p class="pc-msg">${p.postcard.msg}</p><div class="pc-addr"><span>${p.name}</span><span>${p.loc}</span><span>${p.tags.join(' · ')}</span><span>One Storey studio</span></div>
   <div class="pc-stamp"><div>${img(p.gallery[0][0], '', { sizes: '120px' })}<b>OS · 0${i + 1}</b></div></div>${postmark(p.postcard.city)}</div>
  <a class="pc-photo" href="project-${p.id}.html" data-cursor="View"><figure class="fig">${img(p.hero, p.name, { sizes: '(max-width:900px) 60vw, 34vw' })}</figure><p>${p.name}, ${KIND[kindOf(p.hero)].toLowerCase()}</p></a>
 </div>
 <div class="pc-txt" data-rise><span class="no">${pad2(i + 1)} / Featured</span><h3>${p.name}</h3><span class="meta">${p.tags.join(' · ')} — ${p.loc}</span><p class="l">${p.line}</p><a class="tl" href="project-${p.id}.html">View the project <span class="ar">${I.arrow}</span></a></div>
</article>`;

const sigPath = ['M4 50c14-30 22-40 26-36s-10 34-4 36 18-30 24-28-4 22 2 22 12-14 18-14 2 10 8 10 16-18 28-18 6 12 14 10 20-8 40-10',
  'M6 46c8-18 20-34 26-30s-14 36-6 34 16-26 22-24-2 18 4 18 10-12 16-10 0 10 8 8 22-22 34-20-8 18 2 18 30-8 52-14'];

/* ======================================================================= */
/* HOME                                                                     */
/* ======================================================================= */
const feat = ['prakash', 'smoor', 'natesh'].map(id => P[id]);
page({
  file: 'index.html', name: 'home', light: true,
  title: 'One Storey | Architecture & Interior Design Studio, Bengaluru',
  desc: 'One Storey is a Bengaluru architecture and interior design studio creating organic, bespoke residential and commercial spaces shaped around the people who use them.',
  body: `
<div class="pre" aria-hidden="true"><div class="pre-logo">${MARK()}<b>ONE STOREY</b><small>Architecture | Interior Design</small></div><div class="pre-num"><span>0</span><sup>%</sup></div><p class="pre-cap">Bengaluru</p><div class="pre-bar"><i></i></div></div>

<section class="hj" data-hd="light" aria-label="Introduction">
 <div class="hj-stick">
  <div class="hj-layer">${img('prakash-exterior', 'Prakash residence, exterior at dusk', { eager: true })}</div>
  <div class="hj-layer">${img('prakash-double', 'Double-height living room', { eager: true })}</div>
  <div class="hj-layer">${img('prakash-living', 'Living room with oxblood sofa and marble wall')}</div>
  <div class="hj-layer">${img('prakash-study', 'Study with a curved desk')}</div>
  <div class="hj-shade"></div><div class="hj-dim"></div>
  <div class="hj-intro"><span class="eb">Architecture &amp; interiors · Bengaluru</span><p class="hj-step" aria-hidden="true">Step <em>inside</em></p><span class="hj-cue"><i></i>Scroll to walk through a home</span></div>
  <div class="hj-hud" aria-hidden="true"><span>Prakash residence</span><b><span class="hj-n">01</span> / 04 — <span class="hj-room">Arrive</span></b><span class="bar"><i></i></span></div>
  <div class="hj-final"><h1 class="h1">Spaces that feel like <em>you.</em></h1><p>Organic, bespoke architecture and interiors shaped around the way you live, work and experience space.</p><div><a class="btn light mag" href="contact.html">Tell us about your project <span class="ar">${I.arrow}</span></a></div></div>
  <span class="hj-cap">Visualisations · Prakash residence</span>
 </div>
</section>

<section class="sec" data-bg="#F6F1EB">
 <div class="wrap lr"><div class="lbl"><span class="eb">The studio</span></div>
  <p class="stmt split">One Storey is an architecture and interior design studio creating <em>organic, bespoke</em> spaces shaped around the people who inhabit them.</p></div>
 <div class="drow" data-cursor="Drag" aria-label="Selected spaces, drag to browse"><div class="drow-track">${[['prakash', 'prakash-double'], ['smoor', 'smoor-cafe'], ['natesh', 'natesh-living'], ['bhavani', 'bhavani-dining'], ['glr', 'glr-corridor'], ['prakash', 'prakash-kitchen'], ['smoor', 'smoor-studio'], ['natesh', 'natesh-guest']].map(([id, im]) => `<a href="project-${id}.html" draggable="false"><figure class="fig r43">${img(im, P[id].name, { sizes: '30vw' })}<span class="tag">${KIND[kindOf(im)]}</span></figure><div class="cap2"><b>${P[id].name}</b><span>${P[id].tags[0]}</span></div></a>`).join('')}</div></div>
 <div class="wrap"><div class="drow-hint"><span>Drag</span><i><b></b></i><span>${'0' + 8} spaces</span></div></div>
</section>

<section class="sec" data-bg="#F6F1EB" style="padding-top:0">
 <div class="wrap lr"><div class="lbl"><span class="eb">A little about us</span></div>
  <div><p class="quote split">At One Storey, we believe the best spaces begin with understanding the <em>people</em> behind them.</p>
   <div class="cols2" data-rise><p class="lede">We are an architecture and interior design studio working across residential and commercial spaces. Our approach is rooted in organic, bespoke design, where every decision, from spatial planning to material selection, is guided by the purpose of the space and the people who will experience it.</p><p class="lede">We bring together thoughtful design, functionality and a considered material language to create spaces that feel individual, intuitive and lasting.<br><br><a class="tl" href="about.html">More about the studio <span class="ar">${I.arrow}</span></a></p></div></div>
 </div>
 <div class="wrap"><ol class="pillars">${PILLARS.map((x, i) => `<li data-rise style="--d:${i * .08}s"><small>${pad2(i + 1)}</small><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol></div>
</section>

<section class="sec" data-bg="#EADBCD">
 <div class="wrap lr"><div class="lbl"><span class="eb">What we do</span></div><div><p class="h2 split">Three ways into a <em>space.</em></p><p class="lede mt-m" data-rise>We work across architecture and interior design, developing spaces through a process that brings together the brief, design intent and practical requirements.</p></div></div>
 <div class="wrap"><div class="tiles">${SERVICES.map((s, i) => `<a class="tile" href="services.html#${s.id}" data-cursor="Explore">${img(s.img, '', { sizes: '(max-width:900px) 100vw, 33vw' })}<span class="tile-n">${pad2(i + 1)}</span>${MARK('tile-mark')}<div class="tile-in"><h3>${s.n}</h3><p>${s.short}</p><span class="go"><i>${I.ne}</i>Explore the service</span></div></a>`).join('')}</div></div>
</section>

<section class="dark" data-hd="light" aria-label="Studio values">
 <div class="mq" aria-hidden="true"><div class="mq-track">${[0, 1].map(() => MARQUEE.map(t => `<span class="mq-item">${t}${I.arrow}</span>`).join('')).join('')}</div></div>
</section>

<section class="sec" data-bg="#EFE6DD" id="light">
 <div class="wrap lux">
  <div class="lux-copy"><span class="eb">Make it yours</span><p class="h2 split">Light changes everything about a <em>room.</em></p>
   <p class="lede" data-rise>The same double-height living room, rendered under five layers of light. Switch them on one at a time: this is the kind of decision we work through with every client, long before anything is built.</p>
   <div class="lux-btns" role="group" aria-label="Lighting layers">${LIGHTS.map(([k, , t], i) => `<button type="button" data-k="${k}" aria-pressed="${i === 2}">${t}</button>`).join('')}</div>
   <p class="lux-desc" aria-live="polite"><b>${LIGHTS[2][2]}.</b> ${LIGHTS[2][3]}</p>
  </div>
  <div class="lux-3d"><div class="lux-stage" data-cursor="Tilt"><span class="lux-frame"></span><div class="imgs">${LIGHTS.map(([k, im, t], i) => img(im, `Living room, ${t.toLowerCase()}`, { sizes: '(max-width:1000px) 100vw, 62vw', cls: i === 2 ? 'on' : '' }).replace('<img', `<img data-k="${k}"`)).join('')}</div><span class="glare"></span><span class="tag lux-chip">Visualisation · Prakash residence</span></div></div>
 </div>
</section>

<section class="sec" data-bg="#F6F1EB">
 <div class="wrap lr"><div class="lbl"><span class="eb">Featured projects</span></div><div><p class="h2 split">Postcards from our <em>projects.</em></p><p class="lede mt-m" data-rise>Every project begins with a different brief, a different set of needs and a different way of seeing space. Explore a selection of projects that reflect our approach to design.</p></div></div>
 <div class="wrap"><div class="pcs">${feat.map(postcard).join('')}</div></div>
</section>

<section class="sec" data-bg="#EADBCD">
 <div class="wrap lr"><div class="lbl"><span class="eb">From drawing to space</span></div><div><p class="h2 split">The difference is in the <em>thinking.</em></p><p class="lede mt-m" data-rise>A space can change in more ways than one. Drag across the Smoor office: the line drawing where proportions, openings and joinery were decided, and the visualisation that shows how it will feel.</p></div></div>
 <div class="wrap"><div class="ba" data-cursor="Drag">${img('smoor-office', 'Smoor office, visualisation')}<div class="top">${img('smoor-office-sketch', 'Smoor office, line drawing')}</div><span class="bal" style="left:16px">Visualisation</span><span class="bal" style="right:16px">Drawing</span><div class="hd2"><i>${I.drag}</i></div><input type="range" min="0" max="100" value="50" aria-label="Compare drawing and visualisation"></div></div>
</section>

<section class="sec" data-bg="#F6F1EB">
 <div class="wrap lr"><div class="lbl"><span class="eb">How we work</span></div><div><p class="h2 split">From the first thought to the finished <em>space.</em></p><p class="lede mt-m" data-rise>Our process is built around three stages: Dream, Design and Build. Each stage brings a different part of the project into focus, while keeping the overall vision connected.</p></div></div>
 <div class="wrap proc">
  <div class="proc-media"><figure class="fig">${DDB.map((d, i) => img(d[3], `${d[1]} stage`, { sizes: '(max-width:900px) 100vw, 40vw', cls: i === 0 ? 'on' : '' })).join('')}<span class="tag">${DDB[0][4]}</span></figure><p class="small mt-s">Smoor, Indiranagar: café drawing, café visualisation and the built storefront.</p></div>
  <ol class="proc-steps">${DDB.map((d, i) => `<li data-i="${i}" data-tag="${d[4]}"${i === 0 ? ' class="act"' : ''}><span class="n">${d[0]}</span><h3>${d[1]}</h3><p>${d[2]}</p></li>`).join('')}</ol>
 </div>
</section>

<section class="sec" data-bg="#F6F1EB" style="padding-top:0">
 <div class="wrap lr"><div class="lbl"><span class="eb">All projects</span></div><div>${hoverList(PROJECTS.map(p => ({ href: `project-${p.id}.html`, img: p.hero, t: p.name, d: p.line, c: p.tags[0] })))}<a class="tl mt-m" href="projects.html">See all of our projects <span class="ar">${I.arrow}</span></a></div></div>
</section>

<section class="sec dark" data-hd="light">
 <div class="wrap fd">
  <div><span class="eb">From the founders</span><blockquote class="split">Every project starts with a conversation. We listen first, then we <em>draw.</em></blockquote>
   <div class="sigs">${[0, 1].map(i => `<div class="sig"><svg viewBox="0 0 230 70" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="${sigPath[i]}"/></svg><b>Founder name</b><span>Role · to be added</span></div>`).join('')}</div>
   <p class="lede mt-m" data-rise>Design is a process of asking the right questions, understanding the possibilities and making considered decisions along the way. Through conversations, project walkthroughs and studio perspectives, our founders share the thinking that informs the work at One Storey.</p>
   <a class="tl mt-m" href="journal.html">Explore the journal <span class="ar">${I.arrow}</span></a>
  </div>
  <div class="film" data-film>${['prakash-study', 'smoor-studio', 'glr-cabin', 'bhavani-living'].map((n, i) => img(n, '', { sizes: '(max-width:900px) 100vw, 45vw', cls: i === 0 ? 'on' : '' })).join('')}<div class="film-ui"><p><b>Founder film</b>To be recorded: a short walkthrough in the founders’ own words.</p><button class="mute" type="button" aria-pressed="true" hidden>${I.sound}<span>Sound off</span></button></div></div>
 </div>
 <div class="wrap"><p class="note mt-l">Founder names, roles, signatures and film to come from the studio.</p></div>
</section>

<section class="sec" data-bg="#F6F1EB">
 <div class="wrap jc-head"><div><span class="eb">Journal</span><p class="h2 split" style="margin-top:18px">Notes from the <em>studio.</em></p></div><div class="jc-nav"><span class="ct">01 / ${pad2(ARTICLES.length)}</span><button type="button" class="jp" aria-label="Previous article">${I.arrowL}</button><button type="button" class="jn" aria-label="Next article">${I.arrow}</button></div></div>
 <div class="jc">${ARTICLES.map(a => jcard(a)).join('')}<a class="jcard" href="journal.html" data-cursor="Open"><figure class="fig" style="display:grid;place-items:center;background:var(--sand)"><span class="h3">All articles →</span></figure><span class="k">Journal</span><h3>Read more from the studio</h3><p>Ideas from the studio, practical guides and conversations with our founders.</p></a></div>
</section>

<section class="sec panel" data-bg="#EFE6DD" id="enquire">
 <div class="wrap lr"><div class="lbl"><span class="eb">Start a project</span></div><div><p class="h2 split">Tell us what you’re <em>imagining.</em></p><p class="lede mt-m" data-rise>Share a few details and our team will get in touch to understand your requirements.</p><div class="mt-l">${enquiryForm('h')}</div></div></div>
</section>`,
});

/* ======================================================================= */
/* PROJECTS index                                                           */
/* ======================================================================= */
const cats = ['All', 'Residential', 'Commercial', 'Architecture'];
page({
  file: 'projects.html', active: 'projects.html',
  title: 'Our Projects | One Storey Bengaluru',
  desc: 'Residential, commercial and architecture projects by One Storey, a Bengaluru studio for organic, bespoke spaces.',
  body: `
<section class="ph" data-bg="#F6F1EB"><div class="wrap"><span class="eb">Projects</span><h1 class="h1 split">Spaces, shaped by <em>perspective.</em></h1>
 <div class="ph-cols"><p class="lede" data-rise>No two projects begin in quite the same way. Each comes with its own context, requirements and possibilities. Our projects reflect an approach to architecture and interiors that considers how a space should function, how it should feel and how its individual elements come together.</p><p class="small" data-rise>Explore our work across residential and commercial spaces.<br>Images are visualisations unless marked as photographs.</p></div></div></section>
<div class="fbar"><div class="wrap">
 <div class="filters" role="group" aria-label="Filter projects">${cats.map((c, i) => `<button type="button" data-f="${c}" aria-pressed="${i === 0}">${c}<sup>${c === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.tags.includes(c)).length}</sup></button>`).join('')}</div>
 <div class="view" role="group" aria-label="Layout"><span>View</span><button type="button" data-v="list" aria-pressed="true" aria-label="List view">${I.list}</button><button type="button" data-v="grid" aria-pressed="false" aria-label="Grid view">${I.grid}</button></div>
</div></div>
<section class="ix"><div class="wrap"><div class="ix-list">${PROJECTS.map((p, i) => `<a class="ix-row" href="project-${p.id}.html" data-tags="${p.tags.join(',')}" data-cursor="View">
 <div class="tx"><span class="no">${pad2(i + 1)}</span><h2>${p.name}</h2><span class="lo">${p.loc}</span><span class="ca">${p.tags.map(t => `<span>${t}</span>`).join('')}</span><p class="ln">${p.line}</p></div>
 ${fig(p.hero, p.name, { sizes: '(max-width:900px) 100vw, 60vw' })}
</a>`).join('')}</div>
<p class="note mt-l">Purushotham and Himanshu residences, and an architecture project, will be added once the studio shares their imagery.</p></div></section>
${ctaBand('Have a space in <em>mind?</em>')}`,
});

/* ======================================================================= */
/* PROJECT pages                                                            */
/* ======================================================================= */
PROJECTS.forEach((p, i) => {
  const nx = PROJECTS[(i + 1) % PROJECTS.length];
  const gal = [[p.hero, p.name + ' — main view', kindOf(p.hero), 'full'], ...p.gallery];
  page({
    file: `project-${p.id}.html`, active: 'projects.html', light: true, name: 'project',
    title: `${p.name} | ${p.tags[0]} ${p.tags[0] === 'Architecture' ? '' : 'Interiors '}| One Storey`.replace('  ', ' '),
    desc: `${p.name}, ${p.loc}: ${p.line}`,
    body: `
<section class="pj-hero" data-hd="light">${img(p.hero, p.name, { eager: true })}<div class="pj-in"><div class="wrap"><div><span class="eb">${p.tags.join(' · ')} — ${p.loc}</span><h1 class="h1 split">${p.name}</h1></div><span class="tag">${KIND[kindOf(p.hero)]}</span></div></div></section>
<section class="sec tight" data-bg="#F6F1EB"><div class="wrap lr"><div class="lbl"><span class="eb">Project information</span></div><div>
 <p class="quote split">${p.line}</p>
 <dl class="facts mt-l" data-rise><div><dt>Location</dt><dd>${p.loc}</dd></div><div><dt>Project type</dt><dd>${p.tags.join(', ')}</dd></div><div><dt>Scope</dt><dd>${p.scope}</dd></div><div><dt>Status</dt><dd>${p.status}</dd></div></dl>
</div></div></section>
<section class="sec tight" data-bg="#F6F1EB" style="padding-top:0"><div class="wrap lr"><div class="lbl"><span class="eb">The brief</span></div><p class="lede" data-rise>${p.brief.replace('DRAFT · ', '')}</p></div>
 <div class="wrap lr mt-l"><div class="lbl"><span class="eb">The approach</span></div><div><p class="lede" data-rise>${p.appr.replace('DRAFT · ', '')}</p>${/DRAFT/.test(p.brief) ? '<p class="note mt-m">Draft copy written from the visualisations; the studio to confirm the brief, location and scope.</p>' : ''}</div></div></section>
<section class="sec tight" data-bg="#F6F1EB" style="padding-top:0"><div class="wrap"><div class="lr" style="margin-bottom:30px"><div class="lbl"><span class="eb">The details</span></div><p class="small">${gal.length} image${gal.length > 1 ? 's' : ''} · click to enlarge</p></div>
 <div class="gal" data-gal>${gal.map(([n, cap, k, w]) => `<figure class="g ${w === 'full' ? '' : w}" data-lb="assets/img/${n}.jpg" data-cap="${esc(cap)}" data-cursor="Open">${fig(n, cap, { ratio: /photo/.test(n) ? 'r43' : w === 'full' ? 'r169' : 'r43', tag: false, sizes: w === 'full' ? '100vw' : '50vw' })}<figcaption><span>${cap}</span><span>${KIND[k]}</span></figcaption></figure>`).join('')}</div></div></section>
${p.pair ? `<section class="sec tight" data-bg="#EADBCD"><div class="wrap lr"><div class="lbl"><span class="eb">Drawing to space</span></div><p class="h3 split">${p.pair[2]}</p></div><div class="wrap"><div class="ba" data-cursor="Drag">${img(p.pair[1], 'Visualisation')}<div class="top">${img(p.pair[0], 'Line drawing')}</div><span class="bal" style="left:16px">Visualisation</span><span class="bal" style="right:16px">Drawing</span><div class="hd2"><i>${I.drag}</i></div><input type="range" min="0" max="100" value="50" aria-label="Compare drawing and visualisation"></div></div></section>` : ''}
<a class="next" href="project-${nx.id}.html" data-hd="light" data-cursor="Next">${img(nx.hero, '')}<div class="nx-in"><span class="eb">Next project</span><h2>${nx.name}</h2><span class="small" style="color:#ddd">${nx.tags.join(' · ')} — ${nx.loc}</span></div></a>
${ctaBand('Have a space like this in <em>mind?</em>')}`,
  });
});

/* ======================================================================= */
/* SERVICES                                                                 */
/* ======================================================================= */
page({
  file: 'services.html', active: 'services.html',
  title: 'Architecture & Interior Design Services | One Storey',
  desc: 'Architecture, residential interiors and commercial interiors by One Storey, Bengaluru, from initial conversation to handover.',
  body: `
<section class="ph" data-bg="#F6F1EB"><div class="wrap"><span class="eb">Services</span><h1 class="h1 split">A considered approach to every <em>space.</em></h1>
 <div class="ph-cols"><p class="lede" data-rise>Every project has its own set of requirements. Our services are structured to respond to the different ways people build, inhabit and experience spaces.</p><p class="lede" data-rise>From architecture to residential and commercial interiors, we approach each project through a process of understanding, planning, design development and execution.</p></div></div></section>
<section data-bg="#F6F1EB"><div class="wrap">${SERVICES.map((s, i) => `<article class="svc" id="${s.id}"><div class="media">${fig(s.img, s.n, { ratio: '', sizes: '(max-width:900px) 100vw, 48vw' })}</div><div><span class="no">${pad2(i + 1)} — ${s.n}</span><h2 class="h2 split">${s.h}</h2><div class="body" data-rise>${s.body.map(b => `<p>${b}</p>`).join('')}</div><dl data-rise><div><dt>What this service includes</dt><dd>${s.inc}</dd></div><div><dt>Who it suits</dt><dd>${s.who}</dd></div></dl><a class="btn mag mt-m" href="contact.html">Discuss a ${s.n.toLowerCase()} project <span class="ar">${I.arrow}</span></a></div></article>`).join('')}</div></section>
<section class="sec" data-bg="#EADBCD"><div class="wrap lr"><div class="lbl"><span class="eb">The process</span></div><p class="h2 split">What happens when we work <em>together?</em></p></div>
 <div class="wrap"><ol class="steps6">${STEPS6.map((s, i) => `<li data-rise style="--d:${(i % 3) * .08}s"><span class="n">${pad2(i + 1)}</span><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol><p class="note mt-m">The studio will confirm the exact sequence, deliverables and responsibilities before this process is published.</p></div></section>
<section class="sec" data-bg="#F6F1EB"><div class="wrap lr"><div class="lbl"><span class="eb">Questions</span></div><div><p class="h2 split">Frequently asked <em>questions.</em></p><div class="faq mt-l">${FAQ.map(q => `<details><summary>${q[0]}<i></i></summary><p class="a">${q[1]}</p></details>`).join('')}</div></div></div></section>
${ctaBand('Not sure which service <em>fits?</em>', 'Discuss your space with us')}`,
});

/* ======================================================================= */
/* ABOUT                                                                    */
/* ======================================================================= */
page({
  file: 'about.html', active: 'about.html',
  title: 'About One Storey | Our Design Philosophy',
  desc: 'One Storey believes a well-designed space should feel like a natural extension of the people who inhabit it.',
  body: `
<section class="ph" data-bg="#F6F1EB"><div class="wrap"><span class="eb">About us</span><h1 class="h1 split">Design begins with <em>understanding.</em></h1><div class="ph-cols"><p class="lede" data-rise>At One Storey, we believe a well-designed space should feel like a natural extension of the people who inhabit it.</p></div></div></section>
<section data-bg="#F6F1EB"><div class="wrap">${fig('prakash-double', 'Double-height living room, Prakash residence', { ratio: 'r219', par: true })}</div></section>
<section class="sec" data-bg="#F6F1EB"><div class="wrap lr"><div class="lbl"><span class="eb">Our practice</span></div><div>
 <p class="quote split">Our practice is built around the idea that design should be <em>personal.</em></p>
 <div class="cols2" data-rise><p class="lede">Every project begins with understanding the people, their preferences, the way they live or work, and what they want their space to become. Working across architecture, residential interiors and commercial interiors, we explore organic, bespoke design through thoughtful spatial planning, material exploration and considered detailing.</p><p class="lede">We believe the process matters as much as the outcome. Asking the right questions, understanding the brief and making intentional design decisions allow us to create spaces that are not only visually cohesive but also meaningful in the way they are experienced. For us, design is not about following a fixed aesthetic. It is about finding the right expression for each individual project.</p></div>
 <p class="h3 mt-l" data-rise>One Storey is where that process <em>begins.</em></p></div></div></section>
<section class="sec" data-bg="#EADBCD"><div class="wrap lr"><div class="lbl"><span class="eb">What guides the work</span></div><div>${hoverList(PILLARS.map((x, i) => ({ href: 'projects.html', img: ['natesh-living', 'smoor-office-sketch', 'bhavani-living', 'glr-cabin', 'smoor-storefront-photo'][i], t: x[0], d: x[1] })))}</div></div></section>
<section class="sec dark" data-hd="light"><div class="wrap lr"><div class="lbl"><span class="eb">The founders</span></div><div><p class="h2 split">The people behind the <em>practice.</em></p>
 <div class="cols2 mt-l">${[0, 1].map(i => `<div data-rise style="--d:${i * .1}s"><figure class="fig r34" style="background:#2c2b27;display:grid;place-items:center"><span class="small" style="color:#B6B2AF">Founder portrait to be added</span></figure><div class="sig mt-m"><svg viewBox="0 0 230 70" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="${sigPath[i]}"/></svg><b>Founder ${i + 1} · name and role to be added</b><span>Two lines in the founder’s own words on their approach to architecture, design or the studio.</span></div></div>`).join('')}</div>
 <p class="note mt-l">Founder portraits, names, roles and statements to come from the studio; the founders’ own answers will shape this section.</p></div></div></section>
${ctaBand('Let’s start with a <em>conversation.</em>', 'Start a conversation')}`,
});

/* ======================================================================= */
/* JOURNAL                                                                  */
/* ======================================================================= */
const jcats = ['All', 'Architecture', 'Residential Interiors', 'Commercial Design', 'Materials and Finishes', 'Design Process', 'Studio Conversations'];
page({
  file: 'journal.html', active: 'journal.html',
  title: 'Journal | Design, Architecture & Interiors | One Storey',
  desc: 'Perspectives on architecture, interiors, materials and the everyday considerations that influence the way spaces are designed.',
  body: `
<section class="ph" data-bg="#F6F1EB"><div class="wrap"><span class="eb">Journal</span><h1 class="h1 split">Notes from the <em>studio.</em></h1>
 <div class="ph-cols"><p class="lede" data-rise>Design is shaped by ideas, observations, conversations and decisions. Through the One Storey journal, we share perspectives on architecture, interiors, materials and the everyday considerations that influence the way spaces are designed.</p><p class="small" data-rise>Explore ideas from the studio, practical guides and conversations with our founders.</p></div>
 <div class="jfilters" role="group" aria-label="Filter articles">${jcats.map((c, i) => `<button type="button" data-jf="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}</div></div></section>
<section class="sec tight" data-bg="#F6F1EB" style="padding-top:0"><div class="wrap">
 <a class="jfeat" href="journal-${ARTICLES[0].id}.html" data-cat="${ARTICLES[0].cat}" data-cursor="Read">${fig(ARTICLES[0].img, ARTICLES[0].t, { ratio: '', tag: false })}<div><span class="eb">Featured · ${ARTICLES[0].cat}</span><h2>${ARTICLES[0].t}</h2><p class="lede">${ARTICLES[0].sum}</p><span class="tl mt-m">Read the article <span class="ar">${I.arrow}</span></span></div></a>
 <div class="jgrid">${ARTICLES.slice(1).map(a => jcard(a, '(max-width:900px) 100vw, 33vw').replace('class="jcard"', `class="jcard" data-cat="${a.cat}"`)).join('')}</div>
 <p class="small mt-l jempty" hidden>No articles in this category yet. More from the studio soon.</p>
</div></section>
${ctaBand('Thinking about your own <em>space?</em>')}`,
});

ARTICLES.forEach((a, i) => {
  const rp = P[a.rel];
  page({
    file: `journal-${a.id}.html`, active: 'journal.html', name: 'article',
    title: `${a.t} | One Storey Journal`, desc: a.sum,
    body: `
<header class="art-h" data-bg="#F6F1EB"><div class="wrap"><span class="eb">${a.cat} · ${a.mins} min read</span><h1 class="h2 split">${a.t}</h1><p class="lede">${a.sum}</p><p class="by">By the One Storey studio · founder attribution to be added</p></div></header>
<div class="wrap">${fig(a.img, a.t, { ratio: 'r219', par: true })}</div>
<article class="sec tight" data-bg="#F6F1EB"><div class="wrap"><div class="prose">
 <p class="lead">${a.lead}</p>
 ${a.s.map(([h, t], j) => `<h2>${h}</h2><p>${t}</p>${j === 1 ? `<p class="pull">${a.pull}</p>` : ''}`).join('\n ')}
 <p class="note mt-l">Draft article written from the framework outline. The final text will be written with the founders and supported by real studio examples.</p>
</div></div></article>
<section class="sec tight panel" data-bg="#EFE6DD"><div class="wrap lr"><div class="lbl"><span class="eb">Related project</span></div>
 <a class="ix-row" href="project-${rp.id}.html" style="border:0;padding:0" data-cursor="View"><div class="tx" style="position:static"><h2>${rp.name}</h2><span class="lo">${rp.loc}</span><p class="ln">${rp.line}</p></div>${fig(rp.hero, rp.name, { sizes: '50vw' })}</a></div></section>
<section class="sec tight" data-bg="#F6F1EB"><div class="wrap"><span class="eb">Keep reading</span><div class="jgrid" style="margin-top:30px">${ARTICLES.filter(x => x.id !== a.id).map(x => jcard(x, '33vw')).join('')}</div></div></section>
${ctaBand('Thinking about your own <em>space?</em>')}`,
  });
});

/* ======================================================================= */
/* CONTACT + THANK YOU                                                      */
/* ======================================================================= */
page({
  file: 'contact.html', active: 'contact.html',
  title: 'Contact One Storey | Architecture & Interior Design, Bengaluru',
  desc: 'Tell One Storey about your home, office or commercial project in Bengaluru.',
  body: `
<section class="ph" data-bg="#F6F1EB"><div class="wrap"><span class="eb">Contact</span><h1 class="h1 split">Tell us what you’re <em>imagining.</em></h1>
 <div class="ph-cols"><p class="lede" data-rise>Whether you’re planning a new home, rethinking an existing space or developing a commercial project, we’d like to hear about it. Share a few details with us and our team will get in touch to understand your requirements and discuss how we can take things forward.</p></div></div></section>
<section class="sec tight" data-bg="#F6F1EB" style="padding-top:0"><div class="wrap">
 <div class="ct-grid"><div>${enquiryForm('c', true)}</div>
  <dl class="ct-side">${[['Studio', 'One Storey'], ['Phone', `<a href="tel:${SITE.tel}">${SITE.phone}</a>`], ['WhatsApp', `<a href="${SITE.wa}" target="_blank" rel="noopener">${SITE.phone}</a>`], ['Email', '<span class="tbc">To be confirmed</span>'], ['Address', '<span class="tbc">To be confirmed</span>'], ['Hours', '<span class="tbc">To be confirmed</span>']].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}
   <div><dt>Next</dt><dd class="small">Once we receive your enquiry, our team will review the information and get in touch to understand your requirements. We can then discuss the project scope and appropriate next steps.</dd></div></dl></div>
 <div class="map"><div><b>Studio location</b>The verified One Storey studio map will be embedded here once the address is confirmed.</div></div>
</div></section>`,
});

page({
  file: 'thank-you.html', name: 'thanks',
  title: 'Thank you | One Storey', desc: 'Thank you for getting in touch with One Storey.',
  body: `
<section class="ty" data-bg="#F6F1EB"><div class="ty-l"><span class="eb">Enquiry received</span><h1 class="h1 split">Thank you<span class="ty-name"></span>.</h1>
 <p class="lede" data-rise>We’ve received your details. Our team will be in touch to understand your requirements.</p>
 <ol data-rise><li>We read your enquiry and look at the kind of space you have in mind.</li><li>We call you to arrange an initial conversation.</li><li>Together we agree the scope and the next steps.</li></ol>
 <p class="small" data-rise>Need us sooner? Call or WhatsApp <a class="tl" href="${SITE.wa}" target="_blank" rel="noopener">${SITE.phone}</a></p>
 <div data-rise><a class="btn mag" href="projects.html">Explore our projects <span class="ar">${I.arrow}</span></a></div>
 <p class="note">Preview: enquiries are not sent anywhere yet. The live site will deliver them to the studio by email.</p></div>
 <div class="ty-r">${img('light-all', 'Living room with every light on', { eager: true, sizes: '45vw' })}</div></section>`,
});
