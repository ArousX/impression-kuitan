/* ============================================
   印象·葵潭 — main.js
   Interactions: nav, reveal, carousel, mobile
   ============================================ */
(function () {
  'use strict';

  // ---------- 1. Nav scroll state ----------
  const nav = document.getElementById('nav');
  if (nav) {
    const update = () => {
      if (window.scrollY > 60) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ---------- 2. Mobile menu toggle ----------
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (toggle && menu) {
    const close = () => {
      toggle.classList.remove('is-open');
      menu.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    toggle.addEventListener('click', () => {
      const opening = !toggle.classList.contains('is-open');
      toggle.classList.toggle('is-open');
      menu.classList.toggle('is-open');
      document.body.style.overflow = opening ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  }

  // ---------- 3. Reveal on scroll ----------
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // ---------- 4. Hero carousel (home only) ----------
  const hero = document.getElementById('hero');
  if (hero && hero.dataset.carousel) {
    let slides;
    try { slides = JSON.parse(hero.dataset.carousel); }
    catch (e) { slides = []; }

    if (slides.length > 1) {
      const imgEl = hero.querySelector('.hero__img');
      const titleEl = hero.querySelector('[data-slide-title]');
      const subEl = hero.querySelector('[data-slide-sub]');
      let idx = 0;
      let timer;

      const goTo = (next) => {
        idx = (next + slides.length) % slides.length;
        imgEl.style.opacity = '0';
        setTimeout(() => {
          imgEl.src = slides[idx].img;
          if (titleEl) titleEl.textContent = slides[idx].title;
          if (subEl) subEl.textContent = slides[idx].sub;
          imgEl.style.opacity = '1';
        }, 600);
      };

      const start = () => { timer = setInterval(() => goTo(idx + 1), 5000); };
      const stop = () => clearInterval(timer);

      hero.addEventListener('mouseenter', stop);
      hero.addEventListener('mouseleave', start);
      start();
    }
  }

  // ---------- 5. Back to top ----------
  const back = document.querySelector('.back-to-top');
  if (back) {
    window.addEventListener('scroll', () => {
      back.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });
    back.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- 6. Pause videos when out of view ----------
  const videos = document.querySelectorAll('video[data-autoplay]');
  if (videos.length && 'IntersectionObserver' in window) {
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting) {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    videos.forEach((v) => vio.observe(v));
  }
})();
