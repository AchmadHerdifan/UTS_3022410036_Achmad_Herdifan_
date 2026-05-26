    // =========================================
    // CUSTOM CURSOR
    // =========================================
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .stat-card, .project-card, .skill-tag, .tool-item, .social-link, .filter-btn, .tab-btn').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });

    document.addEventListener('mousedown', () => dot.classList.add('clicked'));
    document.addEventListener('mouseup', () => dot.classList.remove('clicked'));

    // =========================================
    // DARK / LIGHT MODE TOGGLE
    // =========================================
    const html = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);

    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });

    // =========================================
    // SCROLL PROGRESS BAR
    // =========================================
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressBar.style.width = (scrollTop / docHeight * 100) + '%';
    }, { passive: true });

    // =========================================
    // NAVBAR SHRINK ON SCROLL
    // =========================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('shrunk', window.scrollY > 60);
    }, { passive: true });

    // =========================================
    // HAMBURGER MENU
    // =========================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // =========================================
    // TYPING ANIMATION
    // =========================================
    const typingEl = document.getElementById('typing-text');
    const phrases = [
      'Web Developer & UI Designer',
      'Frontend Engineer',
      'UX Enthusiast',
      'Creative Problem Solver',
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function typeEffect() {
      const phrase = phrases[phraseIdx];
      if (!deleting) {
        typingEl.textContent = phrase.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === phrase.length) {
          deleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
        setTimeout(typeEffect, 65);
      } else {
        typingEl.textContent = phrase.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(typeEffect, 400);
          return;
        }
        setTimeout(typeEffect, 38);
      }
    }
    setTimeout(typeEffect, 1800);

    // =========================================
    // SCROLL REVEAL (IntersectionObserver)
    // =========================================
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Animate skill bars when visible
          entry.target.querySelectorAll('.skill-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
          });
          // Counter animation
          entry.target.querySelectorAll('[data-target]').forEach(el => {
            animateCounter(el);
          });
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      revealObserver.observe(el);
    });

    // Also observe skill bars directly
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width + '%';
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-fill').forEach(bar => skillObserver.observe(bar));

    // =========================================
    // COUNTER ANIMATION
    // =========================================
    function animateCounter(el) {
      if (el.dataset.animated) return;
      el.dataset.animated = 'true';
      const target = parseInt(el.dataset.target);
      const duration = 1500;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + '+';
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + '+';
      }
      requestAnimationFrame(step);
    }

    // =========================================
    // BUTTON RIPPLE
    // =========================================
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });

    // =========================================
    // TABS (Education / Experience)
    // =========================================
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      });
    });

    // =========================================
    // PORTFOLIO FILTER
    // =========================================
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '1';
          } else {
            card.style.opacity = '0';
            setTimeout(() => { if (card.dataset.category !== filter) card.style.display = 'none'; }, 300);
          }
        });
      });
    });

    // =========================================
    // CONTACT FORM VALIDATION
    // =========================================
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    function showError(inputId, errorId, show) {
      document.getElementById(inputId).classList.toggle('error', show);
      document.getElementById(errorId).classList.toggle('show', show);
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fname = document.getElementById('fname').value.trim();
      const lname = document.getElementById('lname').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!fname) { showError('fname', 'fnameError', true); valid = false; }
      else showError('fname', 'fnameError', false);

      if (!lname) { showError('lname', 'lnameError', true); valid = false; }
      else showError('lname', 'lnameError', false);

      if (!validateEmail(email)) { showError('email', 'emailError', true); valid = false; }
      else showError('email', 'emailError', false);

      if (!subject) { showError('subject', 'subjectError', true); valid = false; }
      else showError('subject', 'subjectError', false);

      if (message.length < 20) { showError('message', 'messageError', true); valid = false; }
      else showError('message', 'messageError', false);

      if (valid) {
        form.style.display = 'none';
        formSuccess.style.display = 'block';
      }
    });

    // Clear error on input
    ['fname','lname','email','subject','message'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        document.getElementById(id).classList.remove('error');
        document.getElementById(id + 'Error').classList.remove('show');
      });
    });

    // =========================================
    // SMOOTH SCROLL (extra safety for all nav links)
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // =========================================
    // PARALLAX EFFECT on hero grid
    // =========================================
    const heroGrid = document.getElementById('heroGrid');
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (heroGrid) {
        heroGrid.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }, { passive: true });

    // =========================================
    // IMAGE LAZY FADE (simulated for SVGs with lazy loading)
    // =========================================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.6s ease';
      img.addEventListener('load', () => { img.style.opacity = '1'; });
      if (img.complete) img.style.opacity = '1';
    });

    // =========================================
    // STAGGER REVEAL for nav active state
    // =========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.style.color = 'var(--gold)';
            }
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => sectionObserver.observe(s));

    // =========================================
    // PERFORMANCE: reduce motion for users who prefer it
    // =========================================
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        el.classList.add('visible');
      });
      document.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
