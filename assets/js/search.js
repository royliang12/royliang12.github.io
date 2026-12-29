/* 右上角搜尋。一般字詞跳到 Research 頁篩選；咒語交給 lumos.js（沒開彩蛋就沒反應） */
(function () {
  var form = document.querySelector('.finder'), box = form.querySelector('input');
  var toggle = document.querySelector('.find-toggle');
  var hasMagic = !!document.querySelector('.marauder'), casting;
  function isSpell(word) { return hasMagic && (word === 'lumos' || word === 'nox'); }
  function show(open) {
    form.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    if (open) box.focus();
  }
  function cast() {
    clearTimeout(casting);
    var word = box.value.trim().toLowerCase();
    if (!isSpell(word)) return false;
    box.value = ''; box.classList.remove('spelled'); box.blur(); show(false);
    document.dispatchEvent(new CustomEvent('spell', { detail: word }));
    return true;
  }
  toggle.addEventListener('click', function () { show(form.hidden); });
  box.addEventListener('input', function () {
    var spell = isSpell(box.value.trim().toLowerCase());
    clearTimeout(casting);
    box.classList.toggle('spelled', spell);
    if (spell) casting = setTimeout(cast, 800);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (cast()) return;
    var q = box.value.trim();
    if (q) location.href = '/research/?q=' + encodeURIComponent(q);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { clearTimeout(casting); show(false); } });
})();
