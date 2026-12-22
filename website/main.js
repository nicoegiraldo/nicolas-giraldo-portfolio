(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');

  /* ---------- Render: project index ---------- */
  function renderIndex() {
    const [feat, ...rest] = PROJECTS;
    $('#project-index').innerHTML = `
      <a class="featured" href="#/marketing/${feat.slug}">
        <div class="frame hover-zoom${feat.coverContain ? ' logo-frame' : ''}" data-reveal="img"><img src="${feat.cover}" alt="${esc(feat.name)} logo" loading="lazy"></div>
        <div class="meta">
          <span class="num" data-reveal>01 — Founder</span>
          <h2 data-reveal>${esc(feat.name)}</h2>
          <p class="role" data-reveal>${esc(feat.role)} · ${esc(feat.period)}</p>
          <p class="tag" data-reveal>${esc(feat.tagline)}</p>
          <span class="more" data-reveal>View project <span class="line"></span></span>
        </div>
      </a>
      <div class="grid grid-3">
        ${rest.map((p, i) => `
          <a class="item project-card" href="#/marketing/${p.slug}" data-reveal style="--d:${i * 0.08}s">
            ${p.logo
              ? `<div class="frame hover-zoom brand-frame${p.logo.outline ? ' outlined' : ''}" style="background:${p.logo.bg};--logo-size:${p.logo.size}"><img src="${p.logo.src}" alt="${esc(p.name)} logo" loading="lazy"></div>`
              : `<div class="frame hover-zoom"><img src="${p.cover}" alt="${esc(p.name)}" loading="lazy"></div>`}
            <div class="caption"><span class="n">${pad(i + 2)}</span>${esc(p.name)}<small>${esc(p.role)} · ${esc(p.period)}</small></div>
          </a>`).join('')}
      </div>`;
  }

  /* ---------- Render: project detail ---------- */
  function galleryHTML(images, group) {
    return `<div class="gallery">${images.map((im, i) => `
      <figure class="g" data-reveal style="--d:${(i % 3) * 0.06}s" data-group="${group}" data-index="${i}">
        <img src="${im.src}" alt="${esc(im.alt)}" loading="lazy">
      </figure>`).join('')}</div>`;
  }

  function renderDetail(slug) {
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    if (idx < 0) return false;
    const p = PROJECTS[idx];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    lightboxGroups = { interactive: lightboxGroups.interactive };

    let html = `
      <a class="back" href="#/marketing">← Digital Marketing</a>
      <div class="detail-head">
        <div>
          <p class="label" data-reveal>${pad(idx + 1)} — ${idx === 0 ? 'Founder' : 'Project'}</p>
          <h1 class="display" data-reveal>${esc(p.name)}</h1>
          <ul class="detail-meta" data-reveal>
            <li><span>Role</span><span>${esc(p.role)}</span></li>
            <li><span>Period</span><span>${esc(p.period)}</span></li>
            <li><span>Location</span><span>${esc(p.place)}</span></li>
          </ul>
        </div>
        <div class="detail-body">
          ${p.intro.map(t => `<p data-reveal>${esc(t)}</p>`).join('')}
          <div class="detail-links" data-reveal>
            ${p.links.map(l => `<a class="text-link" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
          </div>
        </div>
      </div>`;

    if (p.pillars) {
      html += `<h2 class="subhead" data-reveal>What Nube does</h2>
        <div class="pillars">${p.pillars.map((x, i) => `
          <div class="pillar" data-reveal style="--d:${i * 0.07}s"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}
        </div>`;
    }

    if (p.identity) {
      const id = p.identity;
      const all = [...id.logos, ...id.mascots];
      lightboxGroups.identity = all;
      html += `<h2 class="subhead" data-reveal>Brand identity</h2>
        <figure class="banner" data-reveal="img"><img src="${id.banner.src}" alt="${esc(id.banner.alt)}" loading="lazy"></figure>
        <div class="logos">${id.logos.map((im, i) => `
          <figure class="g logo-tile" data-reveal style="--d:${i * 0.08}s" data-group="identity" data-index="${i}">
            <img src="${im.src}" alt="${esc(im.alt)}" loading="lazy">
          </figure>`).join('')}
        </div>
        <div class="mascots">${id.mascots.map((im, i) => `
          <figure class="g mascot-tile" data-reveal style="--d:${i * 0.06}s" data-group="identity" data-index="${i + id.logos.length}">
            <img src="${im.src}" alt="${esc(im.alt)}" loading="lazy">
          </figure>`).join('')}
        </div>`;
    }

    if (p.caset) {
      const c = p.caset;
      html += `<h2 class="subhead" data-reveal>Project · Caset</h2>
        <div class="caset">
          <div class="video-frame" data-reveal="img">
            <video src="${c.video}" poster="${c.poster}" muted loop playsinline preload="none" controls aria-label="Caset — day in the life at Nube"></video>
          </div>
          <div>
            <h3 data-reveal>${esc(c.title)}</h3>
            <p data-reveal>${esc(c.text)}</p>
          </div>
        </div>`;
    }

    if (p.stats) {
      html += `<h2 class="subhead" data-reveal>Results</h2>
        <div class="stats">${p.stats.map((s, i) => `
          <div class="stat" data-reveal style="--d:${i * 0.07}s"><div class="v" data-count="${esc(s.value)}">${esc(s.value)}</div><div class="l">${esc(s.label)}</div></div>`).join('')}
        </div>
        <p class="stats-note${p.insights ? ' tight' : ''}" data-reveal>${esc(p.statsNote)}</p>`;
      if (p.insights) {
        lightboxGroups.insights = p.insights;
        html += `<div class="insights">${galleryHTML(p.insights, 'insights')}</div>`;
      }
    }

    if (p.videos) {
      html += `<h2 class="subhead" data-reveal>YouTube · Immigration Records Presents</h2>
        <div class="yt-row">${p.videos.map((v, i) => `
          <a class="item" href="${v.href}" target="_blank" rel="noopener" data-reveal style="--d:${i * 0.08}s">
            <div class="frame hover-zoom"><img src="${v.src}" alt="${esc(v.title)}" loading="lazy"></div>
            <div class="caption">${esc(v.title)}<small>Watch on YouTube ↗</small></div>
          </a>`).join('')}
        </div>`;
    }

    if (p.gallery) {
      lightboxGroups.main = p.gallery;
      html += `<h2 class="subhead" data-reveal>${p.insights ? 'Publications' : 'Selected work'}</h2>${galleryHTML(p.gallery, 'main')}`;
    }

    html += `<a class="next-project" href="#/marketing/${next.slug}">
        <p class="label">Next project</p>
        <span class="display">${esc(next.name)} →</span>
      </a>`;

    $('#project-detail').innerHTML = html;
    return true;
  }

  /* ---------- Render: audio ---------- */
  function audioItem(a, i) {
    const media = a.src
      ? `<img src="${a.src}" alt="${esc(a.artist + ' — ' + a.title)}" loading="lazy">`
      : `<div class="type-tile">${esc(a.title)}</div>`;
    return `<a class="item" href="${a.href}" target="_blank" rel="noopener" data-reveal style="--d:${(i % 3) * 0.08}s">
        <div class="frame hover-zoom">${media}</div>
        <div class="caption">${esc(a.artist)} / ${esc(a.title)}<small>Listen on ${esc(a.platform)} ↗</small></div>
      </a>`;
  }
  function renderAudio() {
    $('#discography').innerHTML = DISCOGRAPHY.map(audioItem).join('');
    $('#audiovisual').innerHTML = AUDIOVISUAL.map((a, i) => audioItem({ ...a, platform: a.platform }, i))
      .join('').replace(/Listen on (Vimeo|YouTube)/g, 'Watch on $1');
  }

  function renderInteractive() {
    lightboxGroups.interactive = INTERACTIVE.map(p => p.image);
    $('#interactive').innerHTML = INTERACTIVE.map((p, i) => `
      <article class="system">
        <div>
          <p class="label" data-reveal>${esc(p.kind)}</p>
          <h3 data-reveal>${esc(p.name)}</h3>
          <p data-reveal>${esc(p.text)}</p>
        </div>
        <figure class="g" data-reveal data-group="interactive" data-index="${i}">
          <img src="${p.image.src}" alt="${esc(p.image.alt)}" loading="lazy">
        </figure>
      </article>`).join('');
  }

  function renderExperience() {
    $('#experience').innerHTML = EXPERIENCE.map(e => `
      <li data-reveal><span class="cv-when">${esc(e.when)}</span><span class="cv-what"><strong>${esc(e.org)}</strong>${esc(e.role)}</span></li>`).join('');
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  function observe(root) {
    $$('[data-reveal]', root).forEach(el => {
      if (reduceMotion) { el.classList.add('in'); return; }
      el.classList.remove('in');
      io.observe(el);
    });
  }

  /* ---------- Count-up for stats ---------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target, raw = el.dataset.count;
      const m = raw.match(/^([\d,.]+)(.*)$/);
      if (!m || reduceMotion) return;
      const target = parseFloat(m[1].replace(/,/g, ''));
      const decimals = (m[1].split('.')[1] || '').length;
      const commas = m[1].includes(',');
      const t0 = performance.now(), dur = 1400;
      const fmt = v => {
        let s = v.toFixed(decimals);
        if (commas) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        return s + m[2];
      };
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick); else el.textContent = raw;
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });

  /* ---------- Video: play when visible ---------- */
  const vidIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !reduceMotion) { v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.5 });

  /* ---------- Router with transitions ---------- */
  let current = null, busy = false;

  function parse() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const page = parts[0] || 'marketing';
    if (page === 'marketing' && parts[1]) return { view: 'project', nav: 'marketing', slug: parts[1] };
    if (['marketing', 'audio', 'about', 'contact'].includes(page)) return { view: page, nav: page };
    return { view: 'marketing', nav: 'marketing' };
  }

  function setActive(nav) {
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
  }

  async function go() {
    if (busy) return;
    busy = true;
    const r = parse();
    if (r.view === 'project' && !renderDetail(r.slug)) { location.hash = '#/marketing'; busy = false; return; }
    setActive(r.nav);
    closeMenu();

    const next = $(`.view[data-view="${r.view}"]`);
    const prev = current;

    if (prev && !reduceMotion) {
      prev.classList.remove('entered');
      prev.classList.add('leaving');
      await new Promise(res => setTimeout(res, 340));
    }
    if (prev) { prev.hidden = true; prev.classList.remove('leaving'); $$('video', prev).forEach(v => { v.pause(); vidIO.unobserve(v); }); }

    window.scrollTo(0, 0);
    next.hidden = false;
    next.classList.add('entering');
    observe(next);
    $$('[data-count]', next).forEach(el => countIO.observe(el));
    $$('video', next).forEach(v => vidIO.observe(v));
    void next.offsetWidth;
    next.classList.remove('entering');
    next.classList.add('entered');
    current = next;

    const titles = { marketing: 'Digital Marketing', audio: 'Audio Production', about: 'About Me', contact: 'Contact' };
    const proj = r.view === 'project' ? PROJECTS.find(p => p.slug === r.slug).name : titles[r.view];
    document.title = `${proj} — Nicolás Giraldo`;
    if (prev) $('#app').focus({ preventScroll: true });
    busy = false;
    if (parse().view !== r.view || (r.slug && parse().slug !== r.slug)) go();
  }

  /* ---------- Header & menu ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('.menu-toggle');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  $$('.nav a, .brand').forEach(a => a.addEventListener('click', closeMenu));
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  /* ---------- Lightbox ---------- */
  let lightboxGroups = {}, lbGroup = null, lbIndex = 0;
  const lb = $('.lightbox'), lbImg = $('.lb-figure img'), lbCap = $('.lb-figure figcaption');

  function lbShow(i) {
    const items = lightboxGroups[lbGroup];
    lbIndex = (i + items.length) % items.length;
    lbImg.classList.remove('ready');
    const it = items[lbIndex];
    const img = new Image();
    img.onload = () => { lbImg.src = it.src; lbImg.alt = it.alt; requestAnimationFrame(() => lbImg.classList.add('ready')); };
    img.src = it.src;
    lbCap.textContent = `${lbIndex + 1} / ${items.length}`;
  }
  function lbOpen(group, i) {
    lbGroup = group;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbShow(i);
    $('.lb-close').focus();
  }
  function lbClose() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('.g[data-group]');
    if (g) lbOpen(g.dataset.group, +g.dataset.index);
  });
  $('.lb-close').addEventListener('click', lbClose);
  $('.lb-prev').addEventListener('click', () => lbShow(lbIndex - 1));
  $('.lb-next').addEventListener('click', () => lbShow(lbIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-figure')) lbClose(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) { if (e.key === 'Escape') closeMenu(); return; }
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------- Init ---------- */
  renderIndex();
  renderAudio();
  renderInteractive();
  renderExperience();
  window.addEventListener('hashchange', go);
  if (!location.hash) history.replaceState(null, '', '#/marketing');
  onScroll();
  go();
})();
