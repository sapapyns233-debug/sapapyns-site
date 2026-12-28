/* =========================================================
   sapapyns 的小站 — 交互脚本
   功能：幽灵吉祥物互动 / 滚动出现动画 / 回到顶部 / 年份
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. 看板娘：点击蹦一下 + 随机台词 ---------- */
  var ghostBtn = document.getElementById('ghostBtn');
  var ghostSay = document.getElementById('ghostSay');

  var lines = [
    '？……你在戳我吗？',
    '脑袋上的问号不是装饰哦。',
    '今天也要好好做设计呀！',
    '作品在下面，往下逛逛嘛～',
    '留言板还在施工中……再等等！',
    '有事可以给我写信哦 ♪',
    '不要一直戳我啦！',
    'sapapyns 让我在这里看店～'
  ];
  var lineIndex = 0;
  var hopTimer = null;

  if (ghostBtn && ghostSay) {
    ghostBtn.addEventListener('click', function () {
      ghostSay.textContent = lines[lineIndex];
      lineIndex = (lineIndex + 1) % lines.length;

      ghostSay.classList.remove('pop');
      void ghostSay.offsetWidth;
      ghostSay.classList.add('pop');

      ghostBtn.classList.remove('hop');
      void ghostBtn.offsetWidth;
      ghostBtn.classList.add('hop');
      clearTimeout(hopTimer);
      hopTimer = setTimeout(function () {
        ghostBtn.classList.remove('hop');
      }, 650);
    });
  }

  /* ---------- 2. 滚动渐入 ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 3. 回到顶部按钮 ---------- */
  var toTop = document.getElementById('toTop');

  function syncToTop() {
    if (!toTop) return;
    toTop.classList.toggle('show', window.scrollY > 420);
  }

  if (toTop) {
    syncToTop();
    window.addEventListener('scroll', syncToTop, { passive: true });
    toTop.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 4. 页脚年份 ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
