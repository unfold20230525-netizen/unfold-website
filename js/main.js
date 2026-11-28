/* =========================================================
   合同会社UNFOLD — main.js
   ハンバーガーメニュー / ヘッダーの影・トップへ戻るの表示 /
   フェードイン / ナビの現在地表示 / YouTube埋め込み
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement;
  var header = document.getElementById('header');
  var menuBtn = document.getElementById('menu-btn');
  var gnav = document.getElementById('gnav');
  var toTop = document.getElementById('to-top');
  var pcQuery = window.matchMedia('(min-width: 1024px)');
  function setMenu(open) {
    root.classList.toggle('is-menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.querySelector('.visually-hidden').textContent = open ? 'メニューを閉じる' : 'メニューを開く';
  }
  if (menuBtn && gnav) {
    menuBtn.addEventListener('click', function () { setMenu(!root.classList.contains('is-menu-open')); });
    gnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-menu-open')) { setMenu(false); menuBtn.focus(); }
    });
    pcQuery.addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    toTop.classList.toggle('is-visible', y > window.innerHeight * 0.8);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  var fadeItems = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); fadeObserver.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    fadeItems.forEach(function (el) {
      if (el.classList.contains('service-card')) {
        var index = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = (index % 3) * 0.1 + 's';
      }
      fadeObserver.observe(el);
    });
  } else { fadeItems.forEach(function (el) { el.classList.add('is-in'); }); }
  var navLinks = document.querySelectorAll('.gnav__list a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var current = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-current', current);
          if (current) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (sec) { navObserver.observe(sec); });
  }
  function getYouTubeId(url) {
    var m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  document.querySelectorAll('.movie').forEach(function (movie) {
    var url = (movie.getAttribute('data-video-url') || '').trim();
    var frame = movie.querySelector('.movie__frame');
    var link = movie.querySelector('.movie__link');
    var note = movie.querySelector('.movie__note');
    if (!url) return;
    var id = getYouTubeId(url);
    if (id) {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0';
      iframe.title = movie.getAttribute('data-video-title') || '動画';
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.innerHTML = '';
      frame.appendChild(iframe);
    } else {
      link.href = url; link.hidden = false;
      if (note) note.textContent = '外部サイトで動画をご覧いただけます';
    }
  });
})();
