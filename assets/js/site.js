/* One Storey — site interactions.
   GSAP + ScrollTrigger for scroll choreography, Lenis for smooth scroll.
   Every effect checks for reduced motion and touch, and the page works without JS. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const REDUCE = root.classList.contains('reduce');
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const page = document.body.dataset.page;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!REDUCE && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollTo = (y) => lenis ? lenis.scrollTo(y) : window.scrollTo({ top: typeof y === 'number' ? y : y.getBoundingClientRect().top + scrollY, behavior: REDUCE ? 'auto' : 'smooth' });
  $$('[data-top]').forEach(b => b.addEventListener('click', () => scrollTo(0)));

  /* ---------- page transition (terracotta panel) ---------- */
  const pt = $('.pt');
  if (pt && sessionStorage.getItem('os-pt')) {
    sessionStorage.removeItem('os-pt');
    pt.style.transform = 'none';
    requestAnimationFrame(() => requestAnimationFrame(() => { pt.style.transform = ''; pt.classList.add('leave'); }));
    pt.addEventListener('transitionend', () => { pt.classList.remove('leave'); pt.style.transform = ''; }, { once: true });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || REDUCE || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    if (href.split('#')[0] === location.pathname.split('/').pop() && href.includes('#')) return;
    e.preventDefault();
    sessionStorage.setItem('os-pt', '1');
    pt.classList.add('cover');
    setTimeout(() => { location.href = href; }, 650);
  });
  addEventListener('pageshow', e => { if (e.persisted && pt) pt.classList.remove('cover'); });

  /* ---------- preloader (home, once per visit) ---------- */
  const pre = $('.pre');
  let introDone = Promise.resolve();
  if (pre) {
    if (sessionStorage.getItem('os-pre') || REDUCE) { pre.remove(); }
    else {
      sessionStorage.setItem('os-pre', '1');
      if (lenis) lenis.stop();
      const logoPaths = $$('path', pre);
      logoPaths.forEach(p => p.style.setProperty('--len', p.getTotalLength()));
      const num = $('.pre-num span', pre), bar = $('.pre-bar i', pre);
      const imgs = $$('.hj-layer img').slice(0, 2);
      let loaded = 0; const total = imgs.length || 1;
      const bump = () => { loaded++; };
      imgs.forEach(im => im.complete ? bump() : (im.addEventListener('load', bump), im.addEventListener('error', bump)));
      introDone = new Promise(res => {
        const t0 = performance.now(); let shown = 0;
        const tick = (t) => {
          const timeP = Math.min(1, (t - t0) / 1800);
          const target = Math.min(timeP, 0.15 + 0.85 * loaded / total) * 100;
          shown += (target - shown) * 0.12;
          if (target >= 100 && shown > 99.4) shown = 100;
          num.textContent = Math.round(shown);
          bar.style.transform = `scaleX(${shown / 100})`;
          if (shown < 100 && t - t0 < 8000) requestAnimationFrame(tick);
          else { num.textContent = '100'; pre.classList.add('out'); setTimeout(() => { pre.remove(); if (lenis) lenis.start(); res(); }, 1000); }
        };
        requestAnimationFrame(tick);
      });
    }
  }

  /* ---------- scroll progress + header ---------- */
  const prog = $('.prog i'), hd = $('.hd');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (hd) {
      hd.classList.toggle('solid', y > 40);
      const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
      if (goingDown && y > 400 && !document.body.classList.contains('menu-open')) hd.classList.add('hide');
      else if (goingUp) hd.classList.remove('hide');
      // light header while a dark section sits under it
      const probe = 30;
      const dark = $$('[data-hd="light"]').some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
      hd.classList.toggle('light', dark);
    }
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- full-screen menu ---------- */
  const menu = $('#menu'), mBtn = $('.menu-btn');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    mBtn.setAttribute('aria-expanded', open);
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) { hd.classList.remove('hide'); setTimeout(() => $('.menu-close', menu).focus(), 300); } else mBtn.focus();
  };
  if (menu && mBtn) {
    mBtn.addEventListener('click', () => setMenu(true));
    $('.menu-close', menu).addEventListener('click', () => setMenu(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });
  }

  /* ---------- custom cursor + floating hover preview ---------- */
  const cur = $('.cur'), hp = $('.hp');
  let mx = innerWidth / 2, my = innerHeight / 2;
  if (FINE && cur) {
    let cx = mx, cy = my, hx = mx, hy = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      hx += (mx - hx) * 0.12; hy += (my - hy) * 0.12;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      if (hp) hp.style.left = hx + 'px', hp.style.top = hy + 'px';
      requestAnimationFrame(loop);
    };
    loop();
    const lbl = $('span', cur);
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor]');
      if (t) { lbl.textContent = t.dataset.cursor; cur.classList.add('big'); }
      else cur.classList.remove('big');
      cur.classList.toggle('hide', !!e.target.closest('input,textarea,.menu,.lb'));
    });
  } else if (cur) cur.remove();

  if (hp && FINE) {
    const cache = {};
    const show = (src) => {
      let im = cache[src];
      if (!im) { im = cache[src] = new Image(); im.src = `assets/img/${src}-sm.jpg`; im.onerror = () => { im.src = `assets/img/${src}.jpg`; }; im.alt = ''; hp.appendChild(im); }
      $$('img', hp).forEach(x => x.classList.toggle('on', x === im));
      hp.classList.add('on');
    };
    $$('[data-hp] a[data-img]').forEach(a => {
      a.addEventListener('pointerenter', () => show(a.dataset.img));
      a.addEventListener('pointerleave', () => hp.classList.remove('on'));
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (FINE && !REDUCE) $$('.mag').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.28, y = (e.clientY - r.top - r.height / 2) * 0.4;
      el.style.transform = `translate(${x}px,${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
  });

  /* personalise the thank-you heading before it is split into words */
  const tyName = $('.ty-name');
  if (tyName) { const n = sessionStorage.getItem('os-name'); if (n) { tyName.textContent = ', ' + n; } }

  /* ---------- split text: wrap words, keep <em> ---------- */
  let wi = 0;
  const splitNode = (node) => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', wi++);
          w.appendChild(s); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) splitNode(n);
    });
  };
  $$('.split').forEach(el => { wi = 0; el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); splitNode(el); $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true')); });

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver((ents) => ents.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; io.unobserve(el);
    if (el.classList.contains('wipe')) wipe(el); else el.classList.add('in');
  }), { rootMargin: '0px 0px -5% 0px' });
  const wipe = (el) => {
    const bar = $('.wb', el), im = $('img', el);
    if (!hasGSAP || REDUCE || !bar) { el.classList.add('done'); return; }
    gsap.timeline({ onComplete: () => el.classList.add('done') })
      .fromTo(bar, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: .55, ease: 'power3.in' })
      .set(im, { clipPath: 'inset(0 0% 0 0)' })
      .set(bar, { transformOrigin: 'right' })
      .to(bar, { scaleX: 0, duration: .75, ease: 'power3.out' })
      .fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power3.out' }, '<');
  };
  const watch = () => $$('.split, [data-rise], .wipe, .sig, .tile').forEach(el => {
    if (el.closest('.hj-final') || el.closest('.pj-hero')) return;
    io.observe(el);
  });
  introDone.then(watch);
  // the project hero title rises right away
  introDone.then(() => setTimeout(() => $$('.pj-hero .split, .hj-final .split').forEach(el => el.closest('.pj-hero') && el.classList.add('in')), 300));
  $$('.sig path, .tile-mark path').forEach(p => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));

  /* ---------- parallax ---------- */
  if (hasGSAP && !REDUCE) $$('[data-parallax] img').forEach(im => {
    gsap.fromTo(im, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- colour bands between sections ---------- */
  if (hasGSAP) {
    const bands = $$('[data-bg]');
    bands.forEach(s => ScrollTrigger.create({
      trigger: s, start: 'top 55%', end: 'bottom 55%',
      onToggle: self => self.isActive && gsap.to(document.body, { backgroundColor: s.dataset.bg, duration: .8, ease: 'power2.out', overwrite: 'auto' }),
    }));
    // sections show the body colour through, so the band change is visible
    bands.forEach(s => { if (!s.classList.contains('panel') && !s.classList.contains('dark')) s.style.background = 'transparent'; });
    $$('.panel[data-bg]').forEach(s => s.style.background = 'transparent');
  }

  /* ---------- HERO JOURNEY: zoom through doorways ---------- */
  const hj = $('.hj');
  if (hj) {
    const layers = $$('.hj-layer', hj), imgs = layers.map(l => $('img', l));
    const intro = $('.hj-intro', hj), fin = $('.hj-final', hj), hud = $('.hj-hud', hj);
    const nEl = $('.hj-n', hj), roomEl = $('.hj-room', hj), barEl = $('.bar i', hj);
    const rooms = ['Arrive', 'Pause', 'Gather', 'Settle'];
    const showFinal = () => { fin.style.visibility = 'visible'; const h = $('.split', fin); if (h) h.classList.add('in'); };
    if (REDUCE || !hasGSAP) { showFinal(); fin.style.opacity = 1; }
    else {
      const door = () => {
        // an arched doorway in the centre of the frame, sized to the viewport
        const w = Math.min(innerWidth * 0.24, 340), h = Math.min(innerHeight * 0.5, w * 1.7);
        const sx = ((innerWidth - w) / 2 / innerWidth * 100).toFixed(2), top = ((innerHeight - h) / 2 / innerHeight * 100 + 6).toFixed(2);
        const bot = (100 - top - h / innerHeight * 100).toFixed(2);
        return `inset(${top}% ${sx}% ${bot}% ${sx}% round ${w / 2}px ${w / 2}px 0px 0px)`;
      };
      const closed = 'inset(50% 50% 50% 50% round 0px 0px 0px 0px)';
      const full = 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)';
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hj, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: self => {
            const p = self.progress;
            const k = Math.min(layers.length - 1, Math.floor(p * 1.12 * layers.length));
            nEl.textContent = '0' + (k + 1); roomEl.textContent = rooms[k];
            barEl.style.transform = `scaleX(${p})`;
            if (p > 0.9) showFinal();
          },
        },
      });
      tl.to(intro, { opacity: 0, y: -40, duration: .5 }, 0);
      for (let i = 1; i < layers.length; i++) {
        const at = (i - 1) * 2 + 0.2;
        tl.fromTo(layers[i], { clipPath: closed }, { clipPath: () => door(), duration: .7, ease: 'power1.out' }, at)
          .to(imgs[i - 1], { scale: 1.9, duration: 1.6, ease: 'power1.in' }, at + .5)
          .to(layers[i], { clipPath: full, duration: 1.3, ease: 'power2.inOut' }, at + .7)
          .fromTo(imgs[i], { scale: 1.35 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, at + .7);
      }
      const end = (layers.length - 1) * 2 + 0.4;
      tl.to('.hj-dim', { opacity: 1, duration: .8 }, end)
        .to(hud, { opacity: 0, duration: .4 }, end)
        .fromTo(fin, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8 }, end + .2)
        .to({}, { duration: .6 });
      introDone.then(() => gsap.from(intro.children, { y: 60, opacity: 0, duration: 1.4, stagger: .12, ease: 'power3.out' }));
    }
  }

  /* ---------- draggable overlapping row ---------- */
  $$('.drow').forEach(row => {
    const track = $('.drow-track', row), hint = $('.drow-hint b');
    let x = 0, tx = 0, startX = 0, startT = 0, down = false, moved = 0, vel = 0, lastX = 0;
    const max = () => Math.max(0, track.scrollWidth - row.clientWidth);
    const clamp = v => Math.max(-max(), Math.min(0, v));
    row.addEventListener('pointerdown', e => { down = true; moved = 0; startX = e.clientX; lastX = e.clientX; startT = tx; vel = 0; row.setPointerCapture(e.pointerId); });
    row.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx)); vel = e.clientX - lastX; lastX = e.clientX; tx = clamp(startT + dx * 1.2); });
    const up = () => { if (!down) return; down = false; tx = clamp(tx + vel * 14); };
    row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up);
    row.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    // a gentle drift on scroll as well, so the row moves even without dragging
    let drift = 0;
    if (hasGSAP && !REDUCE) ScrollTrigger.create({ trigger: row, start: 'top bottom', end: 'bottom top', onUpdate: s => { const nd = -s.progress * Math.min(260, max() * .25); tx = clamp(tx + (nd - drift)); drift = nd; } });
    const loop = () => {
      x += (tx - x) * 0.09;
      track.style.transform = `translate3d(${x}px,0,0)`;
      if (hint) hint.style.transform = `translateX(${(max() ? -x / max() : 0) * 455}%)`;
      requestAnimationFrame(loop);
    };
    loop();
  });

  /* ---------- marquee that follows scroll direction ---------- */
  $$('.mq').forEach(mq => {
    const track = $('.mq-track', mq);
    if (!hasGSAP || REDUCE) return;
    const tw = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({ trigger: mq, start: 'top bottom', end: 'bottom top', onUpdate: s => {
      const d = s.direction; if (d !== dir) { dir = d; mq.classList.toggle('rev', d < 0); }
      gsap.to(tw, { timeScale: dir * (1 + Math.min(4, Math.abs(s.getVelocity()) / 600)), duration: .3, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: dir, duration: 1 }) });
    } });
  });

  /* ---------- lighting study: switch + 3D tilt ---------- */
  $$('.lux').forEach(lux => {
    const btns = $$('.lux-btns button', lux), ims = $$('.lux-stage img', lux), desc = $('.lux-desc', lux);
    const data = { off: ['Lights off', 'The architecture on its own: volume, curtains, the sculpted wall.'], sun: ['Daylight', 'Sheer curtains drawn back. The double height lets daylight reach the back of the room.'], pendant: ['Pendant', 'The cloud pendants on, and the ceiling cove glows above them.'], cove: ['Cove', 'Only the cove: a soft, indirect wash that makes the ceiling feel higher.'], all: ['Every layer', 'Pendants, cove and floor lamps together, for an evening with guests.'] };
    const set = k => {
      btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      ims.forEach(im => im.classList.toggle('on', im.dataset.k === k));
      desc.innerHTML = `<b>${data[k][0]}.</b> ${data[k][1]}`;
    };
    btns.forEach(b => b.addEventListener('click', () => set(b.dataset.k)));
    const stage = $('.lux-stage', lux), glare = $('.glare', lux);
    if (hasGSAP && !REDUCE) {
      gsap.fromTo(stage, { rotateX: 24, rotateY: -10, scale: .86, y: 40 }, { rotateX: 0, rotateY: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: lux, start: 'top 90%', end: 'center 55%', scrub: 1 } });
      if (FINE) {
        const inner = $('.imgs', stage);
        stage.addEventListener('pointermove', e => {
          const r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
          gsap.to(inner, { rotateY: px * 9, rotateX: -py * 7, z: 30, duration: .8, ease: 'power3.out', transformPerspective: 1400 });
          glare.style.setProperty('--gx', (px + .5) * 100 + '%'); glare.style.setProperty('--gy', (py + .5) * 100 + '%');
        });
        stage.addEventListener('pointerleave', () => gsap.to(inner, { rotateY: 0, rotateX: 0, z: 0, duration: 1, ease: 'power3.out' }));
      }
    }
  });

  /* ---------- postcards: the two cards turn as you scroll ---------- */
  if (hasGSAP && !REDUCE) $$('[data-pc]').forEach((pc, i) => {
    const card = $('.pc-card', pc), photo = $('.pc-photo', pc), s = i % 2 ? -1 : 1;
    gsap.timeline({ scrollTrigger: { trigger: pc, start: 'top bottom', end: 'bottom top', scrub: 1 } })
      .fromTo(card, { rotate: 9 * s, y: 60 }, { rotate: -2 * s, y: -30, ease: 'none' }, 0)
      .fromTo(photo, { rotate: -12 * s, y: 140, x: -30 * s }, { rotate: 3 * s, y: -20, x: 0, ease: 'none' }, 0);
  });

  /* ---------- drawing ↔ visualisation slider ---------- */
  $$('.ba').forEach(ba => {
    const r = $('input', ba);
    const set = v => ba.style.setProperty('--x', v + '%');
    r.addEventListener('input', () => set(r.value));
    set(r.value);
    // a small hint sweep the first time it comes into view
    if (hasGSAP && !REDUCE) {
      const o = { v: 50 };
      ScrollTrigger.create({ trigger: ba, start: 'top 70%', once: true, onEnter: () => gsap.timeline().to(o, { v: 28, duration: .9, ease: 'power2.inOut', onUpdate: () => set(o.v) }).to(o, { v: 62, duration: 1.1, ease: 'power2.inOut', onUpdate: () => set(o.v) }).to(o, { v: 50, duration: .8, ease: 'power2.inOut', onUpdate: () => { set(o.v); r.value = o.v; } }) });
    }
  });

  /* ---------- process: sticky image follows the active step ---------- */
  $$('.proc').forEach(proc => {
    const ims = $$('.proc-media img', proc), steps = $$('.proc-steps li', proc), tag = $('.proc-media .tag', proc);
    const act = i => { steps.forEach((s, j) => s.classList.toggle('act', i === j)); ims.forEach((m, j) => m.classList.toggle('on', i === j)); tag.textContent = steps[i].dataset.tag; };
    const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && act(+e.target.dataset.i)), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => so.observe(s));
  });

  /* ---------- founder film (placeholder slideshow until the film exists) ---------- */
  $$('[data-film]').forEach(f => {
    const v = $('video', f), mute = $('.mute', f);
    if (v && mute) {
      mute.hidden = false;
      mute.addEventListener('click', () => { v.muted = !v.muted; mute.setAttribute('aria-pressed', v.muted); $('span', mute).textContent = v.muted ? 'Sound off' : 'Sound on'; $('.x', mute).style.display = v.muted ? '' : 'none'; });
      return;
    }
    const ims = $$('img', f); let i = 0;
    if (REDUCE || ims.length < 2) return;
    setInterval(() => { ims[i].classList.remove('on'); i = (i + 1) % ims.length; ims[i].classList.add('on'); }, 4200);
  });

  /* ---------- journal carousel ---------- */
  $$('.jc').forEach(jc => {
    const sec = jc.closest('section'), prev = $('.jp', sec), next = $('.jn', sec), ct = $('.ct', sec);
    const cards = $$('.jcard', jc);
    const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(jc).columnGap || 20);
    const upd = () => {
      const i = Math.round(jc.scrollLeft / step());
      if (ct) ct.textContent = String(Math.min(i + 1, cards.length - 1)).padStart(2, '0') + ' / ' + String(cards.length - 1).padStart(2, '0');
      prev.disabled = jc.scrollLeft < 4; next.disabled = jc.scrollLeft > jc.scrollWidth - jc.clientWidth - 4;
    };
    prev.addEventListener('click', () => jc.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => jc.scrollBy({ left: step(), behavior: 'smooth' }));
    jc.addEventListener('scroll', upd, { passive: true }); upd();
  });

  /* ---------- projects index: filter + list/grid ---------- */
  const ix = $('.ix');
  if (ix) {
    const list = $('.ix-list', ix), rows = $$('.ix-row', ix);
    const swap = (fn) => { list.classList.add('fade'); setTimeout(() => { fn(); list.classList.remove('fade'); if (hasGSAP) ScrollTrigger.refresh(); }, 300); };
    $$('.fbar [data-f]').forEach(b => b.addEventListener('click', () => {
      $$('.fbar [data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
      swap(() => rows.forEach(r => r.classList.toggle('gone', b.dataset.f !== 'All' && !r.dataset.tags.split(',').includes(b.dataset.f))));
    }));
    $$('.fbar [data-v]').forEach(b => b.addEventListener('click', () => {
      $$('.fbar [data-v]').forEach(x => x.setAttribute('aria-pressed', x === b));
      swap(() => ix.classList.toggle('grid', b.dataset.v === 'grid'));
    }));
  }

  /* ---------- journal filter ---------- */
  const jf = $$('[data-jf]');
  if (jf.length) jf.forEach(b => b.addEventListener('click', () => {
    jf.forEach(x => x.setAttribute('aria-pressed', x === b));
    let n = 0;
    $$('[data-cat]').forEach(c => { const on = b.dataset.jf === 'All' || c.dataset.cat === b.dataset.jf; c.hidden = !on; n += on; });
    $('.jempty').hidden = n > 0;
  }));

  /* ---------- lightbox ---------- */
  const lb = $('.lb');
  $$('[data-gal]').forEach(gal => {
    const items = $$('[data-lb]', gal); if (!items.length || !lb) return;
    const im = $('img', lb), cap = $('.lb-cap', lb), ct = $('.lb-ct', lb);
    let i = 0, sx = 0, last = null;
    const show = (n) => {
      i = (n + items.length) % items.length;
      im.classList.add('swap');
      setTimeout(() => { im.src = items[i].dataset.lb; im.alt = items[i].dataset.cap; cap.textContent = items[i].dataset.cap; ct.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`; im.onload = () => im.classList.remove('swap'); }, 180);
    };
    const open = (n) => { last = document.activeElement; show(n); lb.classList.add('open'); if (lenis) lenis.stop(); $('.lb-x', lb).focus(); };
    const close = () => { lb.classList.remove('open'); if (lenis) lenis.start(); if (last) last.focus(); };
    items.forEach((it, n) => { it.tabIndex = 0; it.setAttribute('role', 'button'); it.setAttribute('aria-label', 'Enlarge: ' + it.dataset.cap); it.addEventListener('click', () => open(n)); it.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open(n))); });
    $('.lb-x', lb).addEventListener('click', close);
    $('.prev', lb).addEventListener('click', () => show(i - 1));
    $('.next2', lb).addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  });

  /* ---------- enquiry forms → thank-you page ---------- */
  $$('[data-enquiry]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', f).forEach(inp => {
      const err = inp.parentElement.querySelector('.err');
      let msg = '';
      if (!inp.value.trim()) msg = 'Please fill this in.';
      else if (inp.type === 'tel' && inp.value.replace(/\D/g, '').length < 10) msg = 'Please enter a valid phone number.';
      if (err) err.textContent = msg;
      inp.setAttribute('aria-invalid', !!msg);
      if (msg && ok) { ok = false; inp.focus(); }
    });
    if (!ok) return;
    // Preview only: nothing is sent. The live build posts to the studio's form endpoint here.
    const name = (f.elements.name.value || '').trim().split(/\s+/)[0];
    sessionStorage.setItem('os-name', name);
    sessionStorage.setItem('os-pt', '1');
    if (pt && !REDUCE) pt.classList.add('cover');
    setTimeout(() => { location.href = 'thank-you.html'; }, REDUCE ? 0 : 650);
  }));

  /* ---------- footer wordmark rises letter by letter ---------- */
  if (hasGSAP && !REDUCE) $$('.ft-word').forEach(w => gsap.from($$('span', w), { yPercent: 100, stagger: .04, ease: 'power3.out', duration: 1.2, scrollTrigger: { trigger: w, start: 'top 95%' } }));

  /* ---------- tidy up layout-dependent triggers once images arrive ---------- */
  if (hasGSAP) addEventListener('load', () => ScrollTrigger.refresh());
})();
