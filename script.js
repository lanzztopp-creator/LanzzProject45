/* =========================================================
   LANZZPROJECT45 — SCRIPT.JS (REDESIGN)
   Setiap fitur dipisah jadi fungsi kecil (init...) supaya
   gampang dicari dan dikembangkan satu-satu.

   Daftar isi:
   1. Konfigurasi utama         <-- GANTI NOMOR WHATSAPP DI SINI
   2. Link WhatsApp otomatis
   3. Loader halaman
   4. Toggle Light/Dark Mode
   5. Garis progres scroll
   6. Navbar (solid saat scroll + menu aktif)
   7. Menu hamburger (mobile)
   8. Efek ketik pada judul hero
   9. Baris layanan yang bisa dibuka/tutup
   10. FAQ accordion
   11. Animasi muncul saat discroll
   12. Tombol back to top
   13. Efek ripple pada tombol
   14. Custom cursor (desktop saja)
   15. Tahun copyright otomatis
   ========================================================= */

/* ---------- 1. KONFIGURASI UTAMA ---------- */
// Ganti nomor di bawah untuk mengubah nomor WhatsApp di SEMUA tombol sekaligus.
// Format: kode negara + nomor, tanpa "+" dan tanpa "0" di depan. Contoh: 62851xxxxxxx
const WHATSAPP_NUMBER = '6285137878892';


/* ---------- 2. LINK WHATSAPP OTOMATIS ---------- */
function initWhatsAppLinks() {
  const defaultMessage = 'Halo Lanzzproject45, saya ingin bertanya tentang jasa pembuatan website.';
  document.querySelectorAll('.wa-link').forEach(function (link) {
    const message = link.getAttribute('data-wa-message') || defaultMessage;
    link.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message));
  });
}


/* ---------- 3. LOADER HALAMAN ---------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', function () {
    setTimeout(function () {
      loader.classList.add('hide');
      setTimeout(function () { loader.remove(); }, 600);
    }, 350);
  });
}


/* ---------- 4. TOGGLE LIGHT/DARK MODE ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', function () {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('lanzzproject45-theme', next);
  });
}


/* ---------- 5. GARIS PROGRES SCROLL ---------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', function () {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = percent + '%';
  });
}


/* ---------- 6. NAVBAR (SOLID SAAT SCROLL + MENU AKTIF) ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(function (section) { spyObserver.observe(section); });
}


/* ---------- 7. MENU HAMBURGER (MOBILE) ---------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  function closeMenu() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  hamburger.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('active');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  });

  navMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
}


/* ---------- 8. EFEK KETIK PADA JUDUL HERO ---------- */
// Judul dibiarkan tampil normal (untuk SEO & pengguna tanpa JS), lalu
// dikosongkan dan diketik ulang sekali saat halaman terbuka.
function initHeroTypewriter() {
  const el = document.getElementById('heroTitle');
  if (!el) return;

  const fullText = el.textContent;
  el.textContent = '';
  el.classList.add('typing');

  let i = 0;
  function typeChar() {
    if (i <= fullText.length) {
      el.textContent = fullText.slice(0, i);
      i++;
      setTimeout(typeChar, 26);
    } else {
      el.classList.remove('typing');
    }
  }
  setTimeout(typeChar, 300);
}


/* ---------- 9. BARIS LAYANAN YANG BISA DIBUKA/TUTUP ---------- */
function initServiceRows() {
  document.querySelectorAll('.service-row').forEach(function (row) {
    row.addEventListener('click', function () {
      const isOpen = row.getAttribute('aria-expanded') === 'true';
      row.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}


/* ---------- 10. FAQ ACCORDION ---------- */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
      const isOpen = question.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-question').forEach(function (q) {
        q.setAttribute('aria-expanded', 'false');
      });
      question.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}


/* ---------- 11. ANIMASI MUNCUL SAAT DISCROLL ---------- */
function initRevealAnimation() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) { observer.observe(el); });
}


/* ---------- 12. TOMBOL BACK TO TOP ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    btn.classList.toggle('show', window.scrollY > 600);
  });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ---------- 13. EFEK RIPPLE PADA TOMBOL ---------- */
function initButtonRipple() {
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 650);
    });
  });
}


/* ---------- 14. CUSTOM CURSOR (DESKTOP SAJA) ---------- */
function initCustomCursor() {
  const canHover = window.matchMedia('(pointer: fine)').matches;
  if (!canHover) return; // Lewati sepenuhnya di HP/tablet

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  document.documentElement.classList.add('custom-cursor-active');

  let ringX = 0, ringY = 0, targetX = 0, targetY = 0;

  window.addEventListener('mousemove', function (e) {
    targetX = e.clientX;
    targetY = e.clientY;
    dot.style.transform = 'translate(' + targetX + 'px,' + targetY + 'px) translate(-50%,-50%)';
  });

  // Ring mengikuti dengan sedikit jeda supaya terasa halus (bukan kaku)
  function animateRing() {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    ring.style.transform = 'translate(' + ringX + 'px,' + ringY + 'px) translate(-50%,-50%)';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('mouseenter', function () { ring.classList.add('hovering'); });
    el.addEventListener('mouseleave', function () { ring.classList.remove('hovering'); });
  });
}


/* ---------- 15. TAHUN COPYRIGHT OTOMATIS ---------- */
function initCurrentYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = new Date().getFullYear();
}


/* ---------- JALANKAN SEMUA SAAT HALAMAN SIAP ---------- */
document.addEventListener('DOMContentLoaded', function () {
  initWhatsAppLinks();
  initLoader();
  initThemeToggle();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initHeroTypewriter();
  initServiceRows();
  initFAQ();
  initRevealAnimation();
  initBackToTop();
  initButtonRipple();
  initCustomCursor();
  initCurrentYear();
});
