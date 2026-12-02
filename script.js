/* ==========================================================================
   VISHA V — PORTFOLIO ENGINE (JAVASCRIPT)
   Theme Controller · Role Typing · Scroll Reveals · Speech Synthesis · CV Modal
   ========================================================================== */

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('anim-enabled');
}

// -----------------------------------------------------------------------------
// 1. STATE INITIALIZATION
// -----------------------------------------------------------------------------
let currentTheme = sessionStorage.getItem('visha_theme') || 'light';

// Dynamic Roles array for typing animation
const roles = [
  "CBSE French Pedagogy (8th, 9th, 10th)",
  "French Translation & Interpretation",
  "AI & Educational Technology",
  "Interactive Web App Development",
  "DELF B2 / C1 French Instruction"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout = null;

// -----------------------------------------------------------------------------
// 2. THEME CONTROLLER
// -----------------------------------------------------------------------------
function setTheme(theme) {
  currentTheme = theme;
  sessionStorage.setItem('visha_theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
}

// -----------------------------------------------------------------------------
// 3. DYNAMIC ROLE TYPING ANIMATION
// -----------------------------------------------------------------------------
function typeRole() {
  const roleEl = document.getElementById('dynamicRole');
  if (!roleEl) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    roleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    roleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentRole.length) {
    typingSpeed = 2200; // Pause at end of text
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 400; // Pause before typing next
  }

  typingTimeout = setTimeout(typeRole, typingSpeed);
}

function restartTyping() {
  if (typingTimeout) clearTimeout(typingTimeout);
  charIndex = 0;
  isDeleting = false;
  roleIndex = 0;
  typeRole();
}

// -----------------------------------------------------------------------------
// 6. SPEECH SYNTHESIS API (FRENCH VOICE GREETING)
// -----------------------------------------------------------------------------
function speakFrenchGreeting() {
  const btn = document.getElementById('audioGreetingBtn');
  
  if (!('speechSynthesis' in window)) {
    alert("Audio speech synthesis is not supported on this browser.");
    return;
  }

  window.speechSynthesis.cancel(); // Stop any pending speech

  const greetingText = "Bonjour ! Je m'appelle Visha V, enseignant de français et créateur d'outils éducatifs. Bienvenue sur mon portfolio !";
  const utterance = new SpeechSynthesisUtterance(greetingText);
  utterance.lang = 'fr-FR';
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  // Find a French voice if available
  const voices = window.speechSynthesis.getVoices();
  const frenchVoice = voices.find(v => v.lang.startsWith('fr'));
  if (frenchVoice) {
    utterance.voice = frenchVoice;
  }

  btn.classList.add('speaking');

  utterance.onend = () => {
    btn.classList.remove('speaking');
  };

  utterance.onerror = () => {
    btn.classList.remove('speaking');
  };

  window.speechSynthesis.speak(utterance);
}

// -----------------------------------------------------------------------------
// 7. RESUME / CV MODAL & PRINT CONTROLS
// -----------------------------------------------------------------------------
function setupCvModal() {
  const modalOverlay = document.getElementById('cvModalOverlay');
  const openBtn = document.getElementById('cvModalBtn');
  const closeBtn = document.getElementById('closeCvModal');
  const printBtn = document.getElementById('printCvBtn');

  if (!modalOverlay) return;

  const openModal = () => {
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

// -----------------------------------------------------------------------------
// 8. QUICK CONTACT ACTIONS (EMAIL & WHATSAPP)
// -----------------------------------------------------------------------------
function sendQuickMessage() {
  const name = document.getElementById('senderName')?.value.trim() || 'Visitor';
  const subject = document.getElementById('senderSubject')?.value.trim() || 'Inquiry regarding French Education';
  const message = document.getElementById('senderMessage')?.value.trim() || '';

  const mailtoLink = `mailto:vvisha48@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + "\n\n" + message)}`;
  window.location.href = mailtoLink;
}

function sendWhatsAppMessage() {
  const name = document.getElementById('senderName')?.value.trim() || 'Visitor';
  const subject = document.getElementById('senderSubject')?.value.trim() || 'Inquiry';
  const message = document.getElementById('senderMessage')?.value.trim() || '';

  const waText = `Bonjour Visha, I am ${name}.\nTopic: ${subject}\n\n${message}`;
  const waUrl = `https://wa.me/916385544813?text=${encodeURIComponent(waText)}`;
  window.open(waUrl, '_blank');
}

// -----------------------------------------------------------------------------
// 9. ADVANCED ANIMATIONS (SCROLL REVEALS, PROGRESS BAR & POINTER TILT)
// -----------------------------------------------------------------------------
function animateCountUp(el) {
  if (!el || el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';

  const target = parseInt(el.dataset.target || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 950;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

function setupScrollProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  if (!progressBar) return;

  let ticking = false;
  const update = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();
}

function setupScrollReveals(prefersReducedMotion) {
  const revealGroups = [
    { selector: '.section-header', variant: 'up', stagger: 0 },
    { selector: '.stats-container .stat-item', variant: 'scale', stagger: 90 },
    { selector: '.about-grid .about-card', variant: 'up', stagger: 110 },
    { selector: '.featured-project-card', variant: 'up', stagger: 0 },
    { selector: '.project-features-panel', variant: 'up', stagger: 80 },
    { selector: '.timeline-item', variant: 'left', stagger: 140 },
    { selector: '.education-grid .edu-card', variant: 'up', stagger: 110 },
    { selector: '.cert-grid .cert-card', variant: 'up', stagger: 110 },
    { selector: '.cefr-scale-card', variant: 'up', stagger: 0 },
    { selector: '.cefr-level', variant: 'scale', stagger: 65 },
    { selector: '.projects-grid .project-item', variant: 'up', stagger: 110 },
    { selector: '.skills-matrix-grid .skill-category-card', variant: 'up', stagger: 110 },
    { selector: '.contact-info-column .contact-card', variant: 'up', stagger: 85 },
    { selector: '.contact-form-column', variant: 'up', stagger: 0 }
  ];

  revealGroups.forEach(({ selector, variant, stagger }) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      if (!el.hasAttribute('data-reveal')) {
        el.setAttribute('data-reveal', variant);
      }
      if (stagger > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * stagger, 450)}ms`);
      }
    });
  });

  const targets = document.querySelectorAll('[data-reveal], .timeline, .skills-matrix-grid');

  const revealElement = (el) => {
    el.classList.add('is-revealed');
    el.querySelectorAll('.count-up').forEach(animateCountUp);
    const delayMs = parseInt(el.style.getPropertyValue('--reveal-delay') || '0', 10);
    setTimeout(() => {
      el.classList.add('reveal-settled');
    }, delayMs + 720);
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(revealElement);
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        revealElement(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px -24px 0px' });

  targets.forEach(target => revealObserver.observe(target));
}

function setupCardInteractions(prefersReducedMotion) {
  if (prefersReducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  // Subtle pointer-following spotlight on glass cards
  document.querySelectorAll('.glass-panel').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Damped 3D perspective tilt on hero avatar card
  const avatarCardWrap = document.querySelector('.avatar-card-wrapper');
  if (avatarCardWrap) {
    avatarCardWrap.addEventListener('pointermove', (e) => {
      const rect = avatarCardWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 10).toFixed(2);
      const rotateX = (-y * 10).toFixed(2);
      avatarCardWrap.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    avatarCardWrap.addEventListener('pointerleave', () => {
      avatarCardWrap.style.transform = '';
    });
  }
}

function setupFeaturedVideo() {
  const video = document.getElementById('featuredAppVideo');
  const playBtn = document.getElementById('videoPlayBtn');
  const playLabel = document.getElementById('videoPlayLabel');
  const muteBtn = document.getElementById('videoMuteBtn');
  const muteLabel = document.getElementById('videoMuteLabel');
  const fsBtn = document.getElementById('videoFsBtn');

  if (!video) return;

  // Ensure muted autoplay works reliably across browsers
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;

  const tryPlay = () => {
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const syncPlayUI = () => {
    if (!playBtn || !playLabel) return;
    const isPaused = video.paused;
    playBtn.firstElementChild.textContent = isPaused ? '▶' : '⏸';
    playLabel.textContent = isPaused ? 'Play' : 'Pause';
  };

  const syncMuteUI = () => {
    if (!muteBtn || !muteLabel) return;
    const isMuted = video.muted;
    muteBtn.firstElementChild.textContent = isMuted ? '🔇' : '🔊';
    muteLabel.textContent = isMuted ? 'Sound Off' : 'Sound On';
    muteBtn.classList.toggle('is-active', !isMuted);
  };

  const togglePlay = () => {
    if (video.paused) {
      tryPlay();
    } else {
      video.pause();
    }
  };

  video.addEventListener('play', syncPlayUI);
  video.addEventListener('pause', syncPlayUI);
  video.addEventListener('click', togglePlay);
  playBtn?.addEventListener('click', togglePlay);

  muteBtn?.addEventListener('click', () => {
    video.muted = !video.muted;
    syncMuteUI();
  });

  fsBtn?.addEventListener('click', () => {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    }
  });

  if ('IntersectionObserver' in window) {
    let userPaused = false;
    video.addEventListener('pause', () => {
      if (document.visibilityState === 'visible') {
        userPaused = true;
      }
    });
    video.addEventListener('play', () => {
      userPaused = false;
    });

    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && video.paused && !userPaused) {
          tryPlay();
        }
      });
    }, { threshold: 0.15 });
    videoObserver.observe(video);
  }

  tryPlay();
  syncPlayUI();
  syncMuteUI();
}

function setupFeaturedFeatureTabs(prefersReducedMotion) {
  const panelRoot = document.getElementById('projectFeaturesPanel');
  if (!panelRoot) return;

  const tabs = Array.from(panelRoot.querySelectorAll('.feature-switch-tab'));
  const panels = Array.from(panelRoot.querySelectorAll('.feature-switch-panel'));
  if (!tabs.length || !panels.length) return;

  let isHovered = false;
  let isFocused = false;
  let isVisible = true;

  const syncPauseState = () => {
    panelRoot.classList.toggle('is-paused', prefersReducedMotion || isHovered || isFocused || !isVisible);
  };

  const activateTab = (tabName) => {
    tabs.forEach(tab => {
      const active = tab.getAttribute('data-feature-tab') === tabName;
      tab.classList.remove('is-active');
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        void tab.offsetWidth; // Restart progress bar animation cleanly
        tab.classList.add('is-active');
      }
    });

    panels.forEach(panel => {
      const active = panel.getAttribute('data-feature-panel') === tabName;
      panel.classList.toggle('is-active', active);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activateTab(tab.getAttribute('data-feature-tab'));
    });

    const progressLine = tab.querySelector('.tab-progress-line');
    if (progressLine && !prefersReducedMotion) {
      progressLine.addEventListener('animationend', () => {
        if (!tab.classList.contains('is-active')) return;
        const currentIndex = tabs.indexOf(tab);
        const nextTab = tabs[(currentIndex + 1) % tabs.length];
        activateTab(nextTab.getAttribute('data-feature-tab'));
      });
    }
  });

  panelRoot.addEventListener('pointerenter', () => {
    isHovered = true;
    syncPauseState();
  });
  panelRoot.addEventListener('pointerleave', () => {
    isHovered = false;
    syncPauseState();
  });
  panelRoot.addEventListener('focusin', () => {
    isFocused = true;
    syncPauseState();
  });
  panelRoot.addEventListener('focusout', () => {
    isFocused = panelRoot.contains(document.activeElement);
    syncPauseState();
  });

  if ('IntersectionObserver' in window) {
    isVisible = false;
    syncPauseState();
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        syncPauseState();
      });
    }, { threshold: 0.15 });
    obs.observe(panelRoot);
  }
}

function initPortfolioAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setupScrollProgress();
  setupScrollReveals(prefersReducedMotion);
  setupCardInteractions(prefersReducedMotion);
  setupFeaturedFeatureTabs(prefersReducedMotion);
}

// -----------------------------------------------------------------------------
// 10. SCROLL, NAVIGATION & DOM BINDINGS
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State Load
  setTheme(currentTheme);
  restartTyping();
  initPortfolioAnimations();
  setupFeaturedVideo();

  // 2. Theme Switcher Event
  const themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
    });
  }

  // 3. Speech Synthesis Button Event
  const audioBtn = document.getElementById('audioGreetingBtn');
  if (audioBtn) {
    audioBtn.addEventListener('click', speakFrenchGreeting);
  }

  // 4. CV Modal Setup
  setupCvModal();

  // 5. Navbar scroll background & scroll-to-top button
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      scrollTopBtn?.classList.add('visible');
    } else {
      scrollTopBtn?.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileBtn.classList.toggle('is-open');
    });

    // Close menu when clicking any nav-link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileBtn.classList.remove('is-open');
      });
    });
  }

  // 8. Intersection Observer for Active Nav Link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(sec => observer.observe(sec));
});
