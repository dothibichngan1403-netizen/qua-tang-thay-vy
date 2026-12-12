/* ==========================================================================
   WEBSITE QUÀ TẶNG TRI ÂN — PGS.TS. TRƯƠNG VĂN VỸ
   4D 6-Page Navigation · Audio "Triệu đoá hoa hồng (Миллион алых роз)" · Lightbox · A-/A+
   ========================================================================== */

(function () {
  'use strict';

  const PAGE_META = [
    { roman: 'I',   title: 'Chào Đón' },
    { roman: 'II',  title: 'Tri Thức' },
    { roman: 'III', title: 'An Nhiên' },
    { roman: 'IV',  title: 'Kỷ Niệm' },
    { roman: 'V',   title: 'Tri Ân' },
    { roman: 'VI',  title: 'Kết Nối' }
  ];

  const GALLERY_ITEMS = [
    {
      src: 'assets/images/moment-01.jpg',
      caption: '01 · Nụ cười rạng rỡ, thân tình của Thầy bên các bạn sinh viên tại Ulaw TopView – Educafé.'
    },
    {
      src: 'assets/images/moment-02.jpg',
      caption: '02 · Dấu ấn gắn bó tại Trường ĐH Khoa học Xã hội và Nhân văn – ĐHQG TP.HCM (USSH).'
    },
    {
      src: 'assets/images/moment-03.jpg',
      caption: '03 · Mùa hoa tri ân 20/11 — Giỏ hoa rực rỡ và nụ cười hạnh phúc khi đón nhận tình cảm học trò.'
    },
    {
      src: 'assets/images/moment-04.jpg',
      caption: '04 · Rạng rỡ giữa rừng hoa chúc mừng Ngày Nhà giáo Việt Nam tại sảnh Trường Đại học Luật TP.HCM.'
    },
    {
      src: 'assets/images/moment-05.jpg',
      caption: '05 · Tận tâm lắng nghe, gợi mở và đồng hành cùng sinh viên trong từng đề tài nghiên cứu khoa học.'
    },
    {
      src: 'assets/images/moment-06.jpg',
      caption: '06 · “Sáng tri thức – Vững công minh” cùng quý Thầy Cô và đông đảo sinh viên tại hội trường.'
    },
    {
      src: 'assets/images/moment-07.jpg',
      caption: '07 · Không khí làm việc chuyên môn tận tụy và ấm áp tại Khoa Khoa học Cơ bản.'
    },
    {
      src: 'assets/images/moment-08.jpg',
      caption: '08 · Phút giây bình yên, sum vầy rạng rỡ ánh đèn bên người thân tại phố biển Vũng Tàu.'
    },
    {
      src: 'assets/images/moment-09.jpg',
      caption: '09 · Hội ngộ tri kỷ, nâng ly chúc sức khỏe và tận hưởng trọn vẹn cuộc sống tươi đẹp.'
    }
  ];

  // DOM References
  const body = document.body;
  const welcomeOverlay = document.getElementById('welcomeOverlay');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicLabel = document.getElementById('musicLabel');

  const pages = Array.from(document.querySelectorAll('.loc-page'));
  const chapterPills = Array.from(document.querySelectorAll('.chapter-pill'));
  const pagerDots = Array.from(document.querySelectorAll('.pager-dots .dot'));
  const prevPageBtn = document.getElementById('prevPageBtn');
  const nextPageBtn = document.getElementById('nextPageBtn');
  const pageIndicatorText = document.getElementById('pageIndicatorText');
  const progressFill = document.getElementById('progressFill');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const stageViewport = document.getElementById('stageViewport');

  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const toastNotice = document.getElementById('toastNotice');

  let currentPage = 0;
  let currentLightboxIndex = 0;
  let fontScale = 1;
  let isMusicPlaying = false;
  let usedBackupAudio = false;
  let toastTimer = null;

  body.classList.add('overlay-open');

  /* ========================================================================
     1. TOAST HELPER
     ======================================================================== */
  function showToast(message) {
    if (!toastNotice) return;
    toastNotice.textContent = message;
    toastNotice.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.classList.remove('is-visible');
    }, 2600);
  }

  /* ========================================================================
     2. AUDIO CONTROLLER ("TRIỆU ĐOÁ HOA HỒNG" TIẾNG NGA + AUTOMATIC BACKUP)
     ======================================================================== */
  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle('is-playing', playing);
    musicToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    if (musicLabel) {
      musicLabel.textContent = playing ? 'Nhạc: Đang phát' : 'Nhạc: Tắt';
    }
  }

  function fadeInAudio(audioEl, targetVol = 0.58, durationMs = 1400) {
    try {
      audioEl.volume = 0.05;
      const steps = 20;
      const stepTime = durationMs / steps;
      const increment = (targetVol - 0.05) / steps;
      let count = 0;
      const timer = setInterval(() => {
        count += 1;
        audioEl.volume = Math.min(targetVol, 0.05 + increment * count);
        if (count >= steps || audioEl.paused) {
          clearInterval(timer);
        }
      }, stepTime);
    } catch (_) {
      // Ignore volume restrictions on iOS Safari
    }
  }

  function startMusic() {
    if (!bgMusic) return;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          fadeInAudio(bgMusic, 0.58, 1300);
          updateMusicUI(true);
        })
        .catch(() => {
          if (!usedBackupAudio) {
            usedBackupAudio = true;
            bgMusic.src = 'assets/audio/trieu-doa-hoa-hong-russian-backup.mp3';
            bgMusic.load();
            bgMusic.play()
              .then(() => {
                fadeInAudio(bgMusic, 0.58, 1200);
                updateMusicUI(true);
              })
              .catch(() => {
                updateMusicUI(false);
              });
          } else {
            updateMusicUI(false);
          }
        });
    }
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      startMusic();
      showToast('Đang phát “Triệu đoá hoa hồng” (Миллион алых роз)');
    } else {
      bgMusic.pause();
      updateMusicUI(false);
      showToast('Đã tạm dừng nhạc nền');
    }
  }

  if (bgMusic) {
    bgMusic.addEventListener('error', () => {
      if (!usedBackupAudio) {
        usedBackupAudio = true;
        bgMusic.src = 'assets/audio/trieu-doa-hoa-hong-russian-backup.mp3';
        bgMusic.load();
      }
    });
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  /* ========================================================================
     3. WELCOME OVERLAY OPEN GESTURE
     ======================================================================== */
  if (openGiftBtn && welcomeOverlay) {
    openGiftBtn.addEventListener('click', () => {
      welcomeOverlay.classList.add('is-hidden');
      body.classList.remove('overlay-open');
      startMusic();
      setTimeout(() => {
        welcomeOverlay.setAttribute('aria-hidden', 'true');
      }, 900);
    });
  }

  /* ========================================================================
     4. 6 TRANG LỘC NAVIGATION (4D TRANSITIONS + KEYBOARD + TOUCH SWIPE)
     ======================================================================== */
  function goToPage(targetIndex) {
    const clamped = Math.max(0, Math.min(pages.length - 1, targetIndex));
    if (clamped === currentPage && pages[clamped].classList.contains('is-active')) {
      return;
    }

    const goingPrev = clamped < currentPage;
    currentPage = clamped;

    pages.forEach((pageEl, idx) => {
      pageEl.classList.remove('is-active', 'is-entering-prev');
      if (idx === currentPage) {
        pageEl.classList.add('is-active');
        if (goingPrev) {
          pageEl.classList.add('is-entering-prev');
        }
      }
    });

    chapterPills.forEach((pill, idx) => {
      pill.classList.toggle('is-active', idx === currentPage);
      pill.setAttribute('aria-current', idx === currentPage ? 'page' : 'false');
    });

    pagerDots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentPage);
      dot.setAttribute('aria-selected', idx === currentPage ? 'true' : 'false');
    });

    if (prevPageBtn) prevPageBtn.disabled = currentPage === 0;
    if (nextPageBtn) nextPageBtn.disabled = currentPage === pages.length - 1;

    const meta = PAGE_META[currentPage];
    if (pageIndicatorText) {
      pageIndicatorText.textContent = `Lộc ${meta.roman} / VI · ${meta.title}`;
    }

    if (progressFill) {
      progressFill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Bind navigation triggers
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-goto'), 10);
      if (!Number.isNaN(idx)) goToPage(idx);
    });
  });

  document.querySelectorAll('.next-page-trigger').forEach((btn) => {
    btn.addEventListener('click', () => goToPage(currentPage + 1));
  });

  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => goToPage(currentPage - 1));
  }
  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => goToPage(currentPage + 1));
  }
  if (brandHomeBtn) {
    brandHomeBtn.addEventListener('click', () => goToPage(0));
  }

  // Initial pager state
  goToPage(0);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showLightboxImage(currentLightboxIndex + 1);
      if (e.key === 'ArrowLeft') showLightboxImage(currentLightboxIndex - 1);
      return;
    }

    if (welcomeOverlay && !welcomeOverlay.classList.contains('is-hidden')) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGiftBtn.click();
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      goToPage(currentPage + 1);
    } else if (e.key === 'ArrowLeft') {
      goToPage(currentPage - 1);
    }
  });

  // Mobile Touch Swipe Navigation
  let touchStartX = 0;
  let touchStartY = 0;
  if (stageViewport) {
    stageViewport.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    stageViewport.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0 && currentPage < pages.length - 1) {
          goToPage(currentPage + 1);
        } else if (dx > 0 && currentPage > 0) {
          goToPage(currentPage - 1);
        }
      }
    }, { passive: true });
  }

  /* ========================================================================
     5. ACCESSIBILITY FONT SCALER (A- / A+)
     ======================================================================== */
  function applyFontScale(nextScale, notify = false) {
    fontScale = Math.max(0.88, Math.min(1.32, Number(nextScale.toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    try {
      localStorage.setItem('thayVyFontScale', String(fontScale));
    } catch (_) {}
    if (notify) {
      const pct = Math.round(fontScale * 100);
      showToast(`Cỡ chữ hiện tại: ${pct}%`);
    }
  }

  try {
    const saved = parseFloat(localStorage.getItem('thayVyFontScale'));
    if (!Number.isNaN(saved) && saved >= 0.88 && saved <= 1.32) {
      applyFontScale(saved, false);
    }
  } catch (_) {}

  if (fontDecBtn) {
    fontDecBtn.addEventListener('click', () => applyFontScale(fontScale - 0.08, true));
  }
  if (fontIncBtn) {
    fontIncBtn.addEventListener('click', () => applyFontScale(fontScale + 0.08, true));
  }

  /* ========================================================================
     6. LIGHTBOX VIEWER
     ======================================================================== */
  function showLightboxImage(idx) {
    const len = GALLERY_ITEMS.length;
    currentLightboxIndex = ((idx % len) + len) % len;
    const item = GALLERY_ITEMS[currentLightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.caption;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
  }

  function openLightbox(idx) {
    if (!lightboxModal) return;
    showLightboxImage(idx);
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    body.classList.remove('lightbox-open');
  }

  document.querySelectorAll('.lightbox-trigger').forEach((el) => {
    const triggerOpen = () => {
      const idx = parseInt(el.getAttribute('data-index'), 10);
      if (!Number.isNaN(idx)) openLightbox(idx);
    };
    el.addEventListener('click', triggerOpen);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxImage(currentLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxImage(currentLightboxIndex + 1));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  /* ========================================================================
     7. COPY PHONE NUMBER (0902.65.2225)
     ======================================================================== */
  function copyPhone(phone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(phone)
        .then(() => showToast(`Đã sao chép số điện thoại ${phone}`))
        .catch(() => fallbackCopy(phone));
    } else {
      fallbackCopy(phone);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Đã sao chép số điện thoại ${text}`);
    } catch (_) {
      showToast(`Số điện thoại: ${text}`);
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('.copy-phone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const phone = btn.getAttribute('data-phone') || '0902.65.2225';
      copyPhone(phone);
    });
  });

  /* ========================================================================
     8. SUBTLE MOONLIGHT GOLDEN MOTES (Lightweight & Battery-Friendly)
     ======================================================================== */
  const canvas = document.getElementById('moonlightCanvas');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const motes = Array.from({ length: 22 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.22,
      alpha: 0.14 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2
    }));

    function render() {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.phase += 0.014;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const pulse = m.alpha * (0.65 + 0.35 * Math.sin(m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 155, 39, ${pulse.toFixed(3)})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    }

    render();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !animId) {
        render();
      }
    });
  }
})();
