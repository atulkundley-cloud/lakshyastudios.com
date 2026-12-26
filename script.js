/* ==========================================================================
   Lakshya Studios — Playing-Card Stack Deck & Live Clefer Engine
   Bottom-to-top blurred playing-card transitions on scroll (no 9 chip boxes),
   tight spacing, unified animated hero indigo-violet-amber theme
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919876543210';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SERVICES = [
    {
      id: 'video-production',
      priority: 1,
      numStr: '01',
      label: 'Video Production House',
      selectValue: 'Video Production House',
      pillars: 'CONCEPT  |  SHOOT  |  PRODUCE  |  DELIVER',
      title: 'Video Production House',
      lead: 'Full-service cinema-grade video production from script and shoot through editing, color grading, and multi-channel delivery.',
      bottomTag: 'FULL-SERVICE VIDEO PRODUCTION',
      poster: 'assets/posters/video-production-new.jpg',
      items: ['Ad & Brand Films', 'Corporate Videos', 'Product Videos', 'Social Media Content', 'Music Videos & Promos', 'Documentaries & Short Films']
    },
    {
      id: 'photoshoot',
      priority: 2,
      numStr: '02',
      label: 'Photoshoots & Video Shoots',
      selectValue: 'Photoshoots & Video Shoots',
      pillars: 'CAPTURE  |  CREATE  |  SHOWCASE',
      title: 'Photoshoots & Video Shoots',
      lead: 'Studio lighting, sharp direction, and high-converting visual storytelling tailored for products, catalogues, ads, and social reels.',
      bottomTag: 'SHOOT  |  EDIT  |  POST-PRODUCE  |  DELIVER',
      poster: 'assets/services/02-photoshoot.jpg',
      items: ['Product Photography & Videography', 'Brand & Lifestyle Shoots', 'Fashion & Catalogue Shoots', 'Ad & Campaign Shoots', 'Studio & On-Location Shoots', 'Reels, Social Media & Promo Content']
    },
    {
      id: 'modelling',
      priority: 3,
      numStr: '03',
      label: 'Modelling Agency',
      selectValue: 'Modelling Agency',
      pillars: 'DISCOVER  |  DEVELOP  |  REPRESENT  |  MANAGE',
      title: 'Modelling Agency',
      lead: 'Discovering, grooming, and representing standout talent for fashion shoots, brand campaigns, ramp shows, and lifestyle projects.',
      bottomTag: 'TALENT  |  TRAINING  |  OPPORTUNITY  |  GROWTH',
      poster: 'assets/posters/modelling-new.jpg',
      items: ['Model Representation & Management', 'Portfolio Development & Shoot', 'Training & Grooming', 'Brand, Fashion & Lifestyle Assignments', 'Ramp Shows & Fashion Events', 'Casting & Project Placements']
    },
    {
      id: 'casting',
      priority: 4,
      numStr: '04',
      label: 'Casting Agency',
      selectValue: 'Casting Agency',
      pillars: 'TALENT  |  CAST  |  CONNECT  |  EXECUTE',
      title: 'Casting Agency',
      lead: 'Right talent for the right project with smooth audition workflows, artist coordination, and an active curated database.',
      bottomTag: 'RIGHT TALENT  |  RIGHT PROJECT  |  SMOOTH EXECUTION',
      poster: 'assets/services/04-casting.jpg',
      items: ['Talent Sourcing & Shortlisting', 'Audition Management', 'Casting for Ads, Films & Digital Content', 'Artist Coordination & Scheduling', 'Model & Talent Database', 'Placement for Projects & Campaigns']
    },
    {
      id: 'pr-agency',
      priority: 5,
      numStr: '05',
      label: 'PR Agency',
      selectValue: 'PR Agency',
      pillars: 'MEDIA  |  BRAND  |  REPUTATION  |  VISIBILITY',
      title: 'PR Agency',
      lead: 'Strategic media planning, influencer outreach, press coverage, and reputation management that keep your brand in the right spotlight.',
      bottomTag: 'BUILD  |  ENGAGE  |  MANAGE  |  PROTECT',
      poster: 'assets/services/05-pr-agency.jpg',
      items: ['Media Planning & Strategy', 'Press Release & Media Communication', 'Brand Reputation Management', 'Influencer Collaboration & Outreach', 'Media Relations & Coverage', 'Crisis Communication & Management']
    },
    {
      id: 'development',
      priority: 6,
      numStr: '06',
      label: 'Website, Software & App Development',
      selectValue: 'Website, Software & App Development',
      pillars: 'BUILD  |  DEVELOP  |  INTEGRATE  |  SCALE',
      title: 'Website, Software & App Development',
      lead: 'Fast, scalable digital products engineered to convert visitors, automate operations, and grow seamlessly with your business.',
      bottomTag: 'WEBSITES  |  SOFTWARE  |  MOBILE APPS  |  SUPPORT',
      poster: 'assets/services/06-development.jpg',
      items: ['Website Development (Business & E-commerce)', 'Custom Software Solutions (ERP, CRM & MIS)', 'Mobile App Development (Android & iOS)', 'Cloud & Digital Integration', 'Maintenance & Support (AMC)', 'Digital Growth & Automation Solutions']
    },
    {
      id: 'branding',
      priority: 7,
      numStr: '07',
      label: 'Branding',
      selectValue: 'Branding',
      pillars: 'BUILD  |  POSITION  |  DIFFERENTIATE  |  GROW',
      title: 'Branding',
      lead: 'Build a stronger, unforgettable identity for your business — from strategy and visual guidelines to campaigns and launch support.',
      bottomTag: 'IDENTITY  |  DESIGN  |  EXPERIENCE  |  BRAND VALUE',
      poster: 'assets/services/07-branding.jpg',
      items: ['Brand Strategy & Positioning', 'Logo & Visual Identity', 'Marketing Collaterals (Print & Digital)', 'Packaging Design', 'Retail & Outlet Branding', 'Brand Campaigns & Launch Support']
    },
    {
      id: 'branding-solutions',
      priority: 8,
      numStr: '08',
      label: 'Branding Solutions',
      selectValue: 'Branding Solutions',
      pillars: 'YOUR VISION  |  OUR CREATIVITY  |  LASTING IMPACT',
      title: 'Branding Solutions',
      lead: 'Complete end-to-end brand collaterals — logos, packaging, social media branding, signage, visiting cards, brochures, uniforms, and vehicle wraps.',
      bottomTag: 'YOUR BRAND  |  OUR DESIGN',
      poster: 'assets/services/08-branding-solutions.jpg',
      items: ['Logo Design (Memorable, Modern & Timeless)', 'Brand Identity (Colors, Typography & Guidelines)', 'Packaging Design (Product, Label, Box & Bag)', 'Social Media Branding (Posts & Templates)', 'Print Design (Cards, Letterheads & Brochures)', 'Signage, Uniforms & Vehicle Branding']
    },
    {
      id: 'events',
      priority: 9,
      numStr: '09',
      label: 'Events Management',
      selectValue: 'Events Management',
      pillars: 'PLAN  |  EXECUTE  |  ENGAGE  |  DELIVER',
      title: 'Events Management',
      lead: 'End-to-end event conceptualization, stage production, and flawless execution for corporate gatherings, launches, and fashion shows.',
      bottomTag: 'CONCEPT  |  PLANNING  |  PRODUCTION  |  EXECUTION',
      poster: 'assets/services/09-events.jpg',
      items: ['Corporate Events', 'Brand Launches', 'Fashion & Talent Shows', 'Festive Events', 'End-to-End Event Management', 'Influencer & Artist Engagement']
    }
  ];

  const CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

  /* Bottom-Center Audio-Waveform Scroll Progress Ruler */
  const ruler = document.getElementById('waveformRuler');
  const tickHeights = [8, 12, 16, 10, 14, 18, 11, 9, 15, 20, 13, 8, 16, 12, 19, 11, 9, 14, 17, 10, 13, 18, 12, 8, 15, 11, 16, 10, 14, 9, 12, 16];
  const ticks = tickHeights.map((h) => {
    const t = document.createElement('span');
    t.className = 'wf-tick';
    t.style.height = `${h}px`;
    ruler.appendChild(t);
    return t;
  });

  /* Build Playing-Card Stack & Footer Service Links */
  const serviceDeck = document.getElementById('serviceDeck');
  const footerServiceLinks = document.getElementById('footerServiceLinks');
  const serviceSelect = document.getElementById('serviceSelect');
  const fractionCurrent = document.getElementById('fractionCurrent');
  const servicesTrack = document.getElementById('services');
  const stickyProgressFill = document.getElementById('stickyProgressFill');
  const scrollHintText = document.getElementById('scrollHintText');

  let activeIndex = 0;
  const deckCards = [];

  SERVICES.forEach((svc, idx) => {
    // Editorial Split Playing Card (Zero fog over photo, exact bottom-to-top playing-card animation)
    const cardEl = document.createElement('article');
    cardEl.className = 'deck-card';
    cardEl.innerHTML = `
      <div class="stage-info deck-card-copy">
        <div class="stage-counter-row">
          <div class="rolling-counter" aria-hidden="true">${svc.numStr}</div>
          <div class="stage-pillars">${svc.pillars}</div>
        </div>
        <h3 class="stage-title">${svc.title}</h3>
        <p class="stage-lead">${svc.lead}</p>
        <ul class="stage-checklist">
          ${svc.items.map((item) => `<li><span class="check-mark" aria-hidden="true">${CHECK_SVG}</span><span>${item}</span></li>`).join('')}
        </ul>
        <div class="stage-tag-line">${svc.bottomTag}</div>
        <div class="stage-buttons">
          <button type="button" class="key-btn key-btn-gold js-inquire">Inquire for This Service</button>
          <button type="button" class="key-btn key-btn-glass js-zoom">View Full Image</button>
        </div>
      </div>
      <div class="deck-card-media">
        <button type="button" class="deck-photo-btn js-zoom" aria-label="Enlarge ${svc.title} image">
          <img src="${svc.poster}" alt="Lakshya Studios — ${svc.title}" />
        </button>
      </div>
    `;
    cardEl.querySelector('.js-inquire').addEventListener('click', () => {
      serviceSelect.value = svc.selectValue;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => document.getElementById('nameInput').focus(), 550);
    });
    cardEl.querySelectorAll('.js-zoom').forEach((b) => b.addEventListener('click', () => openServiceLightbox(idx)));
    serviceDeck.appendChild(cardEl);
    deckCards.push(cardEl);

    // Footer Priority Links
    const liF = document.createElement('li');
    const aF = document.createElement('a');
    aF.href = '#services';
    aF.textContent = `${svc.priority}. ${svc.title}`;
    aF.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToServiceStep(idx);
    });
    liF.appendChild(aF);
    footerServiceLinks.appendChild(liF);
  });

  function applyDeckState(idx) {
    activeIndex = idx;
    fractionCurrent.textContent = String(idx + 1);
    deckCards.forEach((el, i) => {
      el.classList.remove('is-prev', 'is-active', 'is-next', 'is-queued');
      if (i < idx) el.classList.add('is-prev');
      else if (i === idx) el.classList.add('is-active');
      else if (i === idx + 1) el.classList.add('is-next');
      else el.classList.add('is-queued');
    });
    if (scrollHintText) {
      const s = SERVICES[idx];
      scrollHintText.textContent =
        idx < SERVICES.length - 1
          ? `Scroll to reveal next card (${s.numStr} / 09)`
          : 'All 9 services viewed — continue scrolling';
    }
  }

  function scrollToServiceStep(idx) {
    if (servicesTrack && window.innerWidth > 1080) {
      const scrollable = servicesTrack.offsetHeight - window.innerHeight;
      const targetProgress = (idx + 0.12) / SERVICES.length;
      const top = servicesTrack.offsetTop + Math.max(0, Math.min(scrollable, scrollable * targetProgress));
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      deckCards[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  applyDeckState(0);

  /* Header, Waveform, Animated Color Drift & Playing-Card Scroll Listener */
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
    document.documentElement.style.setProperty('--scroll-pct', pageProgress.toFixed(4));

    const litCount = Math.round(pageProgress * ticks.length);
    ticks.forEach((t, i) => t.classList.toggle('lit', i < litCount));

    const offset = y + 200;
    let activeId = '';
    for (const sec of sections) {
      if (offset >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${activeId}`));

    // Playing-Card Stack Scroll Progression
    if (servicesTrack && window.innerWidth > 1080) {
      const rect = servicesTrack.getBoundingClientRect();
      const scrollable = servicesTrack.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        stickyProgressFill.style.width = `${Math.max(11.1, p * 100)}%`;
        const idx = Math.min(SERVICES.length - 1, Math.floor(p * SERVICES.length));
        if (idx !== activeIndex) applyDeckState(idx);
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Blur-Words & Reveal-Up Observers */
  const blurGroups = document.querySelectorAll('.blur-words');
  blurGroups.forEach((group) => {
    group.querySelectorAll('.bw').forEach((word, i) => {
      word.style.transitionDelay = `${i * 75}ms`;
    });
  });

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const blurObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    blurGroups.forEach((g) => blurObs.observe(g));

    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    document.querySelectorAll('.reveal-up').forEach((el) => revObs.observe(el));
  } else {
    blurGroups.forEach((g) => g.classList.add('in-view'));
    document.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('visible'));
  }

  /* Mobile Drawer */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function setDrawer(open) {
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuToggle.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('open')));
  mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSub = document.getElementById('lightboxSub');
  let lightboxItems = [];
  let lightboxIndex = 0;

  function openServiceLightbox(startIndex) {
    lightboxItems = SERVICES.map((s) => ({ src: s.poster, title: `${s.numStr}. ${s.title}`, sub: s.pillars }));
    lightboxIndex = startIndex;
    showLightboxItem(lightboxIndex);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function showLightboxItem(index) {
    const item = lightboxItems[index];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxSub.textContent = item.sub || '';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    showLightboxItem(lightboxIndex);
  });
  lightboxNext.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    showLightboxItem(lightboxIndex);
  });
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  /* Contact Form -> Direct WhatsApp Brief */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const phone = document.getElementById('phoneInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const service = serviceSelect.value;
    const message = document.getElementById('messageInput').value.trim();
    if (!name || !phone || !message) {
      formFeedback.className = 'form-feedback err';
      formFeedback.textContent = 'Please enter your name, phone/WhatsApp number, and project details.';
      return;
    }
    const lines = [
      'Hello Lakshya Studios!',
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      `Brief: ${message}`
    ].filter(Boolean);
    formFeedback.className = 'form-feedback ok';
    formFeedback.textContent = 'Brief ready! Opening WhatsApp to connect with Lakshya Studios.';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    contactForm.reset();
  });

  /* Ambient Canvas Drifting Particles */
  const canvas = document.getElementById('ambientCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, notes = [], rafId = 0;
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(26, Math.max(12, Math.floor((width * height) / 52000)));
      notes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.7,
        vy: -Math.random() * 0.22 - 0.06,
        alpha: Math.random() * 0.24 + 0.06,
        gold: i % 4 === 0
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const n of notes) {
        n.y += n.vy;
        if (n.y < -10) { n.y = height + 10; n.x = Math.random() * width; }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.gold ? `rgba(245, 166, 35, ${n.alpha})` : `rgba(170, 153, 255, ${n.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) window.cancelAnimationFrame(rafId);
      else rafId = window.requestAnimationFrame(draw);
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
