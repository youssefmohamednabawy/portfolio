/* ═══════════════════════════════════════════════════════
   YOUSSEF PORTFOLIO — PREMIUM JAVASCRIPT
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────
     1. LOADING SCREEN
  ───────────────────────────────────────────────────── */
  var loaderScreen = document.getElementById('loaderScreen');
  var loaderFill   = document.getElementById('loaderFill');
  var progress     = 0;

  var loaderInterval = setInterval(function () {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      if (loaderFill) loaderFill.style.width = '100%';
      setTimeout(function () {
        if (loaderScreen) loaderScreen.classList.add('hidden');
        document.body.style.overflow = '';
        initAll();
      }, 500);
    }
    if (loaderFill) loaderFill.style.width = Math.min(progress, 100) + '%';
  }, 80);

  document.body.style.overflow = 'hidden';

  /* ─────────────────────────────────────────────────────
     2. INIT ALL FEATURES (after loader)
  ───────────────────────────────────────────────────── */
  function initAll() {
    initThreeJS();
    initCursor();
    initScrollProgress();
    initNavbar();
    initSidebar();
    initTyping();
    initReveal();
    initCounters();
    initSkillBars();
    initProjectFilter();
    initTiltEffect();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initSmoothScroll();
  }

  /* ─────────────────────────────────────────────────────
     3. THREE.JS — 3D PARTICLE BACKGROUND
  ───────────────────────────────────────────────────── */
  function initThreeJS() {
    try {
      if (typeof THREE === 'undefined') return;
      var canvas = document.getElementById('bg-canvas');
      if (!canvas) return;

      var isMobile = window.innerWidth < 768;
      var particleCount = isMobile ? 600 : 1400;

      var scene    = new THREE.Scene();
      var camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 28;

      var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2));

      /* Positions + Colors */
      var pos    = new Float32Array(particleCount * 3);
      var colors = new Float32Array(particleCount * 3);
      var c1 = new THREE.Color(0x00f0ff);
      var c2 = new THREE.Color(0x7000ff);
      var c3 = new THREE.Color(0xff007a);

      for (var i = 0; i < particleCount; i++) {
        var spread = 90;
        pos[i*3]   = (Math.random() - 0.5) * spread;
        pos[i*3+1] = (Math.random() - 0.5) * spread;
        pos[i*3+2] = (Math.random() - 0.5) * spread;

        var palettes = [c1, c2, c3];
        var base = palettes[Math.floor(Math.random() * palettes.length)].clone();
        var mix  = base.lerp(c1, Math.random() * 0.5);
        colors[i*3]   = mix.r;
        colors[i*3+1] = mix.g;
        colors[i*3+2] = mix.b;
      }

      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

      var mat = new THREE.PointsMaterial({
        size: isMobile ? 0.12 : 0.16,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      var particles = new THREE.Points(geo, mat);
      scene.add(particles);

      /* Mouse tracking (desktop only) */
      var mx = 0, my = 0;
      if (!isMobile) {
        document.addEventListener('mousemove', function (e) {
          mx = (e.clientX - window.innerWidth  / 2);
          my = (e.clientY - window.innerHeight / 2);
        });
      }

      /* Animation loop */
      var clock = new THREE.Clock();
      var frame = 0;
      function animateParticles() {
        requestAnimationFrame(animateParticles);
        frame++;
        /* Skip frames on mobile for performance */
        if (isMobile && frame % 2 !== 0) return;

        var t  = clock.getElapsedTime();
        var tx = mx * 0.0008;
        var ty = my * 0.0008;
        particles.rotation.y += 0.0015 + 0.05 * (tx - particles.rotation.y);
        particles.rotation.x += 0.0005 + 0.05 * (ty - particles.rotation.x);
        particles.rotation.z  = t * 0.04;
        renderer.render(scene, camera);
      }
      animateParticles();

      /* Resize */
      window.addEventListener('resize', function () {
        isMobile = window.innerWidth < 768;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2));
      });

    } catch (e) {
      console.warn('Three.js init failed:', e);
    }
  }

  /* ─────────────────────────────────────────────────────
     4. CUSTOM CURSOR
  ───────────────────────────────────────────────────── */
  function initCursor() {
    var dot  = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    var ringX = 0, ringY = 0;
    var dotX  = 0, dotY  = 0;

    document.addEventListener('mousemove', function (e) {
      dotX = e.clientX; dotY = e.clientY;
      dot.style.left  = dotX + 'px';
      dot.style.top   = dotY + 'px';
    });

    /* Smooth ring follow */
    function animateCursor() {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    /* Hover effects */
    var hoverTargets = document.querySelectorAll('a, button, .btn, .filter-btn, .slider-btn, .skill-card, .project-card, .tilt-card');
    hoverTargets.forEach(function (el) {
      el.addEventListener('mouseenter', function () { dot.classList.add('hovering'); ring.classList.add('hovering'); });
      el.addEventListener('mouseleave', function () { dot.classList.remove('hovering'); ring.classList.remove('hovering'); });
    });
  }

  /* ─────────────────────────────────────────────────────
     5. SCROLL PROGRESS BAR
  ───────────────────────────────────────────────────── */
  function initScrollProgress() {
    var bar = document.getElementById('scrollProgress');
    if (!bar) return;
    window.addEventListener('scroll', function () {
      var scrollTop  = window.scrollY;
      var docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      var pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────────────
     6. NAVBAR — scroll effect + active links
  ───────────────────────────────────────────────────── */
  function initNavbar() {
    var header    = document.getElementById('header');
    var navLinks  = document.querySelectorAll('.nav-link');
    var sections  = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function () {
      /* Scrolled class */
      if (header) header.classList.toggle('scrolled', window.scrollY > 60);

      /* Active link highlighting */
      var scrollPos = window.scrollY + 120;
      sections.forEach(function (sec) {
        var top    = sec.offsetTop;
        var height = sec.offsetHeight;
        var id     = sec.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          var active = document.querySelector('.nav-link[href="#' + id + '"]');
          if (active) active.classList.add('active');
        }
      });

      /* Back to top */
      var btn = document.getElementById('backToTop');
      if (btn) btn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────────────
     7. MOBILE SIDEBAR
  ───────────────────────────────────────────────────── */
  function initSidebar() {
    var menuBtn  = document.getElementById('menuBtn');
    var sidebar  = document.getElementById('sidebar');
    var overlay  = document.getElementById('sidebarOverlay');
    var closeBtn = document.getElementById('sidebarClose');
    var sideLinks = document.querySelectorAll('.sidebar-link');
    if (!menuBtn || !sidebar) return;

    function openSidebar() {
      sidebar.classList.add('active');
      overlay.classList.add('active');
      menuBtn.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeSidebar() {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      menuBtn.classList.remove('open');
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click',  openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (overlay)  overlay.addEventListener('click',  closeSidebar);
    sideLinks.forEach(function (link) { link.addEventListener('click', closeSidebar); });
  }

  /* ─────────────────────────────────────────────────────
     8. TYPING ANIMATION
  ───────────────────────────────────────────────────── */
  function initTyping() {
    var el = document.getElementById('typingText');
    if (!el) return;
    var words = ['Frontend Developer', 'UI Designer', 'React Developer', 'Problem Solver'];
    var wi = 0, ci = 0, deleting = false;

    function type() {
      var word = words[wi];
      if (!deleting) {
        el.textContent = word.slice(0, ++ci);
        if (ci === word.length) { deleting = true; setTimeout(type, 1600); return; }
        setTimeout(type, 85);
      } else {
        el.textContent = word.slice(0, --ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
        setTimeout(type, 45);
      }
    }
    setTimeout(type, 800);
  }

  /* ─────────────────────────────────────────────────────
     9. SCROLL REVEAL
  ───────────────────────────────────────────────────── */
  function initReveal() {
    var revealEls = document.querySelectorAll('.reveal');

    function show(el) { el.classList.add('active'); }

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) show(entry.target);
        });
      }, { root: null, rootMargin: '0px', threshold: 0.07 });

      revealEls.forEach(function (el) { obs.observe(el); });
    } else {
      revealEls.forEach(show);
    }
  }

  /* ─────────────────────────────────────────────────────
     10. ANIMATED COUNTERS
  ───────────────────────────────────────────────────── */
  function initCounters() {
    var counters = document.querySelectorAll('.stat-number');
    var started  = false;

    function runCounters() {
      if (started) return;
      var statsSection = document.querySelector('.stats');
      if (!statsSection) return;
      var rect = statsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        started = true;
        counters.forEach(function (el) {
          var target = parseInt(el.getAttribute('data-target'), 10);
          var start  = 0;
          var duration = 1800;
          var startTime = null;
          function step(ts) {
            if (!startTime) startTime = ts;
            var elapsed = ts - startTime;
            var pct     = Math.min(elapsed / duration, 1);
            /* Ease-out */
            var ease = 1 - Math.pow(1 - pct, 3);
            el.textContent = Math.round(ease * target);
            if (pct < 1) requestAnimationFrame(step);
            else el.textContent = target;
          }
          requestAnimationFrame(step);
        });
      }
    }
    window.addEventListener('scroll', runCounters, { passive: true });
    runCounters();
  }

  /* ─────────────────────────────────────────────────────
     11. SKILL BARS
  ───────────────────────────────────────────────────── */
  function initSkillBars() {
    var fills   = document.querySelectorAll('.skill-fill');
    var animated = false;

    function animateBars() {
      if (animated) return;
      var skillsSection = document.querySelector('.skills');
      if (!skillsSection) return;
      var rect = skillsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        animated = true;
        fills.forEach(function (bar) {
          var w = bar.getAttribute('data-width') || '0';
          bar.style.width = w + '%';
        });
      }
    }
    window.addEventListener('scroll', animateBars, { passive: true });
    animateBars();
  }

  /* ─────────────────────────────────────────────────────
     12. PROJECT FILTER
  ───────────────────────────────────────────────────── */
  function initProjectFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards      = document.querySelectorAll('.project-card');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');

        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          var show = (filter === 'all' || cat === filter);
          if (show) {
            card.classList.remove('hide');
          } else {
            card.classList.add('hide');
          }
        });
      });
    });
  }

  /* ─────────────────────────────────────────────────────
     13. 3D TILT EFFECT ON PROJECT CARDS
  ───────────────────────────────────────────────────── */
  function initTiltEffect() {
    var tiltCards = document.querySelectorAll('.tilt-card');
    var isMobile  = window.innerWidth < 768;
    if (isMobile) return;

    tiltCards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect   = card.getBoundingClientRect();
        var x      = e.clientX - rect.left;
        var y      = e.clientY - rect.top;
        var cx     = rect.width  / 2;
        var cy     = rect.height / 2;
        var rotX   = ((y - cy) / cy) * -8;
        var rotY   = ((x - cx) / cx) *  8;
        card.style.transform = 'perspective(1000px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.02)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        card.style.transition = 'transform 0.5s ease';
      });

      card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.1s ease';
      });
    });
  }

  /* ─────────────────────────────────────────────────────
     14. TESTIMONIALS SLIDER
  ───────────────────────────────────────────────────── */
  function initTestimonials() {
    var track   = document.getElementById('testimonialsTrack');
    var prevBtn = document.getElementById('sliderPrev');
    var nextBtn = document.getElementById('sliderNext');
    var dotsContainer = document.getElementById('sliderDots');
    if (!track) return;

    var cards   = track.querySelectorAll('.testimonial-card');
    var current = 0;
    var total   = cards.length;
    var autoInterval;

    /* Build dots */
    cards.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); resetAuto(); });
      if (dotsContainer) dotsContainer.appendChild(dot);
    });

    function goTo(idx) {
      current = (idx + total) % total;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      var dots = dotsContainer ? dotsContainer.querySelectorAll('.slider-dot') : [];
      dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); resetAuto(); });

    function startAuto() {
      autoInterval = setInterval(function () { goTo(current + 1); }, 5000);
    }
    function resetAuto() {
      clearInterval(autoInterval);
      startAuto();
    }
    startAuto();
  }

  /* ─────────────────────────────────────────────────────
     15. CONTACT FORM (Formspree)
  ───────────────────────────────────────────────────── */
  function initContactForm() {
    var form    = document.getElementById('contactForm');
    var msg     = document.getElementById('formMessage');
    var btn     = document.getElementById('submitBtn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* Check if Formspree ID has been set */
      var action = form.getAttribute('action');
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        showMsg('error', '⚠️ Please replace YOUR_FORM_ID in index.html with your Formspree form ID to enable email sending.');
        return;
      }

      var textSpan    = btn.querySelector('.btn-text');
      var loadingSpan = btn.querySelector('.btn-loading');
      btn.disabled    = true;
      if (textSpan)    textSpan.style.display    = 'none';
      if (loadingSpan) loadingSpan.style.display = '';

      var data = new FormData(form);
      fetch(action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
      .then(function (res) {
        if (res.ok) {
          showMsg('success', '✅ Message sent successfully! I\'ll get back to you soon.');
          form.reset();
        } else {
          showMsg('error', '❌ Something went wrong. Please try again or contact via WhatsApp.');
        }
      })
      .catch(function () {
        showMsg('error', '❌ Network error. Please check your connection and try again.');
      })
      .finally(function () {
        btn.disabled = false;
        if (textSpan)    textSpan.style.display    = '';
        if (loadingSpan) loadingSpan.style.display = 'none';
      });
    });

    function showMsg(type, text) {
      if (!msg) return;
      msg.className = 'form-message ' + type;
      msg.textContent = text;
      msg.style.display = 'block';
      setTimeout(function () { msg.style.display = 'none'; }, 6000);
    }
  }

  /* ─────────────────────────────────────────────────────
     16. BACK TO TOP
  ───────────────────────────────────────────────────── */
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─────────────────────────────────────────────────────
     17. SMOOTH SCROLL
  ───────────────────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#' || href === '#!' ) return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 75, behavior: 'smooth' });
      });
    });
  }

}());