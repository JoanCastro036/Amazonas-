/* =========================================================
   C.D.F.E. AMAZONAS — Interacciones
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Íconos ---------- */
  const renderIcons = () => window.lucide && window.lucide.createIcons();
  renderIcons();

  /* ---------- Año del footer ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- AOS (animaciones al hacer scroll) ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60, disable: reduceMotion });
  }

  /* ---------- Nav: fondo al hacer scroll, menú móvil, link activo ---------- */
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  const progress = $('.scroll-progress');
  const heroImg = $('.hero__bg img');

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (heroImg && !reduceMotion && y < window.innerHeight) {
      heroImg.style.transform = `scale(1.08) translateY(${y * 0.18}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    toggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
    renderIcons();
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
  $$('a', links).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('is-open')) setMenu(false); });

  // Resaltar sección activa en el menú y capítulo activo en la historia
  const navMap = new Map($$('a', links).map((a) => [a.getAttribute('href').slice(1), a]));
  const chapterLinks = $$('.history__index a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      if (navMap.has(id)) {
        navMap.forEach((a) => a.classList.remove('is-active'));
        navMap.get(id).classList.add('is-active');
      }
      if (id.startsWith('cap-')) {
        chapterLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id], .chapter[id]').forEach((el) => spy.observe(el));

  /* ---------- Línea de tiempo interactiva ---------- */
  const milestones = [
    {
      icon: 'circle-dot', kicker: 'Hito 01 · El inicio',
      title: 'Campeonato de pelota nacional',
      text: 'Un grupo de vecinos del barrio La Carretera —entre ellos Alfonso Herrera, Carlos Maldonado y Humberto Rodríguez— participa en un campeonato de pelota nacional y alcanza el primer lugar.'
    },
    {
      icon: 'trophy', kicker: 'Hito 02 · El premio',
      title: 'Un trofeo con propósito',
      text: 'Como premio a su destacada participación reciben un trofeo. Nace entonces el deseo de darle un propósito a aquel reconocimiento.'
    },
    {
      icon: 'users', kicker: 'Hito 03 · La idea',
      title: 'Un club para el barrio',
      text: 'Surge la idea de formar un club que represente al barrio y fortalezca la unión, la amistad y la integración de sus habitantes. Se convoca a una reunión de moradores.'
    },
    {
      icon: 'vote', kicker: 'Hito 04 · La decisión',
      title: 'Amazonas gana la votación',
      text: 'En la reunión surgen varias propuestas de nombre, entre ellas Ecuador y Amazonas. Tras escuchar las distintas opiniones se realiza una votación y resulta elegido el nombre Amazonas.'
    },
    {
      icon: 'star', kicker: 'Hito 05 · La fundación',
      title: 'Nace el Club Amazonas',
      text: 'Con la señora Lolita Tayupanta como primera presidenta, nace el Club Social, Cultural y Deportivo Amazonas, hoy Club Deportivo Especializado Formativo Amazonas.'
    }
  ];

  const steps = $$('.timeline__step');
  const tl = {
    visual: $('#tlVisual'), kicker: $('#tlKicker'), title: $('#tlTitle'), text: $('#tlText'),
    count: $('#tlCount'), bar: $('#tlBar'), content: $('.timeline__content')
  };
  let current = 0;
  let autoTimer = null;

  const showMilestone = (i) => {
    current = (i + milestones.length) % milestones.length;
    const m = milestones[current];
    tl.visual.innerHTML = `<div class="big-icon"><i data-lucide="${m.icon}"></i></div><span class="big-num">0${current + 1}</span>`;
    tl.kicker.textContent = m.kicker;
    tl.title.textContent = m.title;
    tl.text.textContent = m.text;
    tl.count.textContent = `${current + 1} / ${milestones.length}`;
    tl.bar.style.width = `${(current / (milestones.length - 1)) * 100}%`;
    tl.content.classList.remove('is-changing'); void tl.content.offsetWidth; tl.content.classList.add('is-changing');
    steps.forEach((s, idx) => {
      s.classList.toggle('is-active', idx === current);
      s.classList.toggle('is-done', idx < current);
      s.setAttribute('aria-selected', String(idx === current));
      s.tabIndex = idx === current ? 0 : -1;
    });
    renderIcons();
  };

  const stopAuto = () => { clearInterval(autoTimer); autoTimer = null; };
  const startAuto = () => {
    if (reduceMotion || autoTimer) return;
    autoTimer = setInterval(() => showMilestone(current + 1), 6000);
  };

  steps.forEach((s, idx) => s.addEventListener('click', () => { stopAuto(); showMilestone(idx); }));
  $('#tlPrev').addEventListener('click', () => { stopAuto(); showMilestone(current - 1); });
  $('#tlNext').addEventListener('click', () => { stopAuto(); showMilestone(current + 1); });
  $('.timeline__rail').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); stopAuto();
      showMilestone(current + (e.key === 'ArrowRight' ? 1 : -1));
      steps[current].focus();
    }
  });
  showMilestone(0);

  // Autoavance solo cuando la sección está visible
  const tlSection = $('#hitos');
  new IntersectionObserver(([e]) => (e.isIntersecting ? startAuto() : stopAuto()), { threshold: 0.35 }).observe(tlSection);

  /* ---------- Votación interactiva ---------- */
  const vote = $('.vote');
  const voteMsg = $('#voteMsg');
  $$('.vote__card').forEach((card) => {
    card.addEventListener('click', () => {
      const pick = card.dataset.name;
      const already = vote.classList.contains('is-revealed');
      vote.classList.add('is-revealed');
      $$('.vote__card').forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
      voteMsg.innerHTML = pick === 'Amazonas'
        ? '¡Exacto! Tras la votación de los moradores, <strong>Amazonas</strong> fue el nombre elegido.'
        : 'Buena propuesta, pero la votación de los moradores eligió <strong>Amazonas</strong>.';
      if (!already) confetti();
    });
  });

  function confetti() {
    if (reduceMotion) return;
    const colors = ['#4fc3f0', '#ffffff', '#d4a537', '#0f7fb0'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('span');
      p.className = 'confetti';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      document.body.appendChild(p);
      const fall = p.animate([
        { transform: `translate(0, -20px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${(Math.random() - 0.5) * 200}px, ${window.innerHeight + 40}px) rotate(${Math.random() * 720}deg)`, opacity: 0.9 }
      ], { duration: 1800 + Math.random() * 1600, easing: 'cubic-bezier(.2,.6,.4,1)', delay: Math.random() * 300 });
      fall.onfinish = () => p.remove();
    }
  }

  /* ---------- Carruseles (Swiper) ---------- */
  if (window.Swiper) {
    const squadSwiper = new Swiper('.squad-swiper', {
      slidesPerView: 1.08,
      spaceBetween: 14,
      centeredSlides: true,
      loop: true,
      speed: 800,
      grabCursor: true,
      autoplay: reduceMotion ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true },
      a11y: { prevSlideMessage: 'Foto anterior', nextSlideMessage: 'Foto siguiente' },
      pagination: { el: '.squad-pagination', clickable: true },
      navigation: { prevEl: '.squad-prev', nextEl: '.squad-next' },
      breakpoints: {
        700: { slidesPerView: 1.25, spaceBetween: 24 },
        1100: { slidesPerView: 1.5, spaceBetween: 32 }
      }
    });

    const gallerySwiper = new Swiper('.gallery-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 18,
      speed: 600,
      grabCursor: true,
      freeMode: { enabled: true, sticky: false, momentumRatio: 0.6 },
      mousewheel: { forceToAxis: true },
      keyboard: { enabled: true },
      scrollbar: { el: '.gallery-scrollbar', draggable: true },
      navigation: { prevEl: '.gal-prev', nextEl: '.gal-next' }
    });

    // Si una foto no existe, su diapositiva se elimina y los carruseles se recalculan
    document.addEventListener('amazonas:slide-removed', () => {
      if (squadSwiper.params.loop) { squadSwiper.loopDestroy(); squadSwiper.update(); squadSwiper.loopCreate(); }
      squadSwiper.update();
      gallerySwiper.update();
    });
  }

  /* ---------- Lightbox de la galería ---------- */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCap = $('#lbCap');
  let lbItems = [];
  let lbIndex = 0;
  let lastFocus = null;

  const collectItems = () => $$('.gal-card').map((fig) => {
    const img = $('.gal-card__btn > img', fig);
    return img ? { src: img.currentSrc || img.src, alt: img.alt, cap: $('figcaption', fig)?.textContent || '' } : null;
  }).filter(Boolean);

  const openLb = (src) => {
    lbItems = collectItems();
    lbIndex = Math.max(0, lbItems.findIndex((it) => it.src === src));
    paintLb();
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  };
  const paintLb = () => {
    const it = lbItems[lbIndex];
    if (!it) return;
    lbImg.src = it.src; lbImg.alt = it.alt; lbCap.textContent = it.cap;
  };
  const closeLb = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  const stepLb = (d) => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; paintLb(); };

  $$('.gal-card__btn').forEach((btn) => btn.addEventListener('click', () => {
    const img = $(':scope > img', btn);
    if (img) openLb(img.currentSrc || img.src); // si la foto no existe (fallback), no abre
  }));
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => stepLb(-1));
  $('#lbNext').addEventListener('click', () => stepLb(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') stepLb(1);
    if (e.key === 'ArrowLeft') stepLb(-1);
  });

  /* ---------- Escudo interactivo: hotspots + efecto 3D ---------- */
  const hotspots = $$('.hotspot');
  const crestItems = $$('#crestList li');
  const activateSpot = (i) => {
    hotspots.forEach((h) => h.classList.toggle('is-active', h.dataset.spot === String(i)));
    crestItems.forEach((li) => li.classList.toggle('is-active', li.dataset.spot === String(i)));
  };
  hotspots.forEach((h) => h.addEventListener('click', () => activateSpot(h.dataset.spot)));
  crestItems.forEach((li) => {
    li.tabIndex = 0;
    li.addEventListener('click', () => activateSpot(li.dataset.spot));
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activateSpot(li.dataset.spot); } });
  });
  activateSpot(0);

  const tilt = $('#crestTilt');
  if (tilt && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    const area = tilt.parentElement;
    area.addEventListener('mousemove', (e) => {
      const r = area.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    });
    area.addEventListener('mouseleave', () => { tilt.style.transform = ''; });
  }
})();
