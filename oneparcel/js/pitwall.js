// Pit wall: sets data-stage on the entry card (0 pick courier, 1 enter number, 2 ready, 3 opened) for the progress bar and steps.
(function () {
  'use strict';
  var card = document.getElementById('trackerCard');
  if (!card) return;
  var input = document.getElementById('awb');
  var btn = document.getElementById('trackBtn');
  var hold = 0;
  function stage() {
    if (hold) return;
    var s = card.classList.contains('idle') ? 0 : (input && input.value.trim() ? 2 : 1);
    if (card.dataset.stage !== String(s)) card.dataset.stage = s;
  }
  new MutationObserver(stage).observe(card, { attributes: true, attributeFilter: ['class'] });
  if (input) { input.addEventListener('input', stage); input.addEventListener('change', stage); }
  setInterval(stage, 500);                      // catches values set by paste, scan and auto-detect
  if (btn) btn.addEventListener('click', function () {
    if (card.classList.contains('idle') || !input || !input.value.trim()) return;
    card.dataset.stage = 3; hold = 1;
    setTimeout(function () { hold = 0; stage(); }, 2500);
  });
  stage();
})();
