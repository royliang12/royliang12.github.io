/* Lumos 彩蛋。打 lumos 點亮；按蠟燭、Esc 或打 nox 熄滅。改法見 LUMOS.md */
(function () {
  var dark = document.querySelector('.lumos'), nox = document.querySelector('.nox');
  var map = document.querySelector('.marauder'), tags = map.querySelectorAll('.walker');
  var root = document.documentElement, timer, typed = '', walking = {};
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var font = map.dataset.font;

  // 字型只有點亮時才向 Google Fonts 下載
  function loadFont() {
    if (!font || document.getElementById('lumos-font')) return;
    var link = document.createElement('link');
    link.id = 'lumos-font'; link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(font).replace(/%20/g, '+') + ':ital@1&family=Noto+Serif+TC&display=swap';  // 後者給沒有內建宋體的裝置
    document.head.appendChild(link);
    root.style.setProperty('--lumos-font', '"' + font + '"');
  }
  function store(on) { try { on ? sessionStorage.setItem('lumos', '1') : sessionStorage.removeItem('lumos'); } catch (e) {} }
  function at(x, y) { dark.style.setProperty('--x', x + 'px'); dark.style.setProperty('--y', y + 'px'); }
  function light(x, y, instant) {
    clearTimeout(timer);
    at(x, y);
    dark.classList.remove('off');
    dark.classList.toggle('instant', !!instant);
    nox.classList.remove('snuffed');
    dark.hidden = false; nox.hidden = false;
    root.classList.add('lumos-on');
    store(true);
    loadFont();
    animatePhoto(true);
    map.hidden = false;
    if (!calm.matches) start();
    else tags.forEach(function (t) { t.hidden = true; });
  }
  function out() {
    if (!root.classList.contains('lumos-on')) return;
    var r = nox.querySelector('svg').getBoundingClientRect();
    root.classList.remove('lumos-on');
    store(false);
    animatePhoto(false);
    stop();
    map.hidden = true;
    map.querySelectorAll('.step').forEach(function (p) { p.remove(); });
    nox.classList.add('snuffed');
    at(r.left + r.width / 2, r.top + r.height / 2);
    dark.classList.remove('instant');
    dark.classList.add('off');
    timer = setTimeout(function () { dark.hidden = true; nox.hidden = true; nox.classList.remove('snuffed'); }, 2600);
  }
  // 地圖上走動的腳印：左右交替，慢慢轉彎，碰到邊緣折返
  // 兩串腳印：鞋印帶名牌，貓腳印步伐小、走得快一點
  function track(kind, x, y, way, stride, gap) {
    var t = { kind: kind, x: x, y: y, way: way, stride: stride, gap: gap, foot: 1, count: 0 };
    t.step = function () {
      // 優雅的走法是平緩的 S 形弧線，其他人則隨意亂晃
      t.way += t.graceful ? Math.sin(t.count++ / 6) * .11 : (Math.random() - .5) * .5;
      var nx = t.x + Math.cos(t.way) * stride, ny = t.y + Math.sin(t.way) * stride;
      if (nx < 40 || nx > innerWidth - 150 || ny < 100 || ny > innerHeight - 40) {
        t.way = Math.atan2(innerHeight / 2 - t.y, innerWidth / 2 - t.x);
        nx = t.x + Math.cos(t.way) * stride; ny = t.y + Math.sin(t.way) * stride;
      }
      t.x = nx; t.y = ny; t.foot = -t.foot;
      var print = document.createElement('i');
      print.className = 'step ' + t.kind;
      print.style.left = t.x - Math.sin(t.way) * gap * t.foot + 'px';
      print.style.top = t.y + Math.cos(t.way) * gap * t.foot + 'px';
      print.style.transform = 'rotate(' + (t.way + Math.PI / 2) + 'rad) scaleX(' + t.foot + ')';
      print.addEventListener('animationend', function () { print.remove(); });
      map.appendChild(print);
    };
    return t;
  }
  var shoes = track('shoe', innerWidth * .25, innerHeight * .7, -.5, 34, 8);
  var heels = track('heel', innerWidth * .55, innerHeight * .45, 1.2, 30, 2.5);  // 左右腳靠近中線，像走直線
  heels.graceful = true;
  var paws = track('paw', innerWidth * .75, innerHeight * .8, 3.6, 22, 6);
  // 每串腳印自己決定節奏：小跑、慢走、停下張望，每走幾步換一次
  function roam(trail, paces, after) {
    var pace = paces[1], left = 0;
    (function next() {
      if (!document.hidden) {
        if (left-- <= 0) { pace = paces[Math.floor(Math.random() * paces.length)]; left = 3 + Math.floor(Math.random() * 8); }
        trail.step();
        if (after) after(pace);
      }
      // 優雅的那一位節奏固定、不停頓
      var rest = !trail.graceful && Math.random() < .03 ? 1400 : 0;
      var jitter = trail.graceful ? 1 : .85 + Math.random() * .3;
      walking[trail.kind] = setTimeout(next, pace * jitter + rest);
    })();
  }
  function stop() { clearTimeout(walking.shoe); clearTimeout(walking.heel); clearTimeout(walking.paw); }
  // 讓名字跟著自己的腳印走
  function follow(trail) {
    var tag = map.querySelector('.walker[data-feet="' + trail.kind + '"]');
    return function (pace) {
      tag.style.setProperty('--pace', pace + 'ms');
      tag.style.transform = 'translate(' + (trail.x + 18) + 'px,' + (trail.y - 30) + 'px)';
    };
  }
  function start() {
    stop();
    roam(shoes, [320, 560, 900], follow(shoes));
    roam(heels, [720], follow(heels));
    roam(paws, [140, 280, 620]);
  }
  // 首頁的照片：影片真的開始播了才淡入，播不了就維持原照片
  var stopping;
  function animatePhoto(on) {
    var portrait = document.querySelector('.portrait');
    if (!portrait || calm.matches) return;
    var film = portrait.querySelector('video');
    clearTimeout(stopping);
    if (on) {
      film.muted = true;
      film.onplaying = function () { if (root.classList.contains('lumos-on')) portrait.classList.add('alive'); };
      var p = film.play();
      if (p) p.catch(function () {});
    } else {
      portrait.classList.remove('alive');
      stopping = setTimeout(function () { film.pause(); film.currentTime = 0; }, 1600);
    }
  }

  // 從搜尋框施咒時，光從右上角亮起（手機則在畫面中間）
  function cast(word) {
    if (word !== 'lumos') return out();
    var r = document.querySelector('.find-toggle').getBoundingClientRect();
    var touch = matchMedia('(pointer: coarse), (max-width: 720px)').matches;
    light(touch ? innerWidth / 2 : r.left - 180, touch ? innerHeight * .35 : r.bottom + 160);
  }
  document.addEventListener('spell', function (e) { cast(e.detail); });
  nox.addEventListener('click', out);
  document.addEventListener('pointermove', function (e) { if (root.classList.contains('lumos-on') && e.target !== nox) at(e.clientX, e.clientY); });
  ['touchstart', 'touchmove'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (root.classList.contains('lumos-on') && !nox.contains(e.target)) at(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { out(); return; }
    if (e.key.length !== 1 || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed === 'lumos') light(innerWidth / 2, innerHeight / 2);
    else if (typed.slice(-3) === 'nox') out();
  });
  try { if (sessionStorage.getItem('lumos')) light(innerWidth / 2, innerHeight / 3, true); } catch (e) {}
})();
