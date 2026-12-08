/* ==========================================================================
   LUXE VOGUE — luxe-ai.js  (Full-page LUXE AI Stylist)
   ========================================================================== */
(function () {
  'use strict';
  const LV = window.LV, $ = LV.$, esc = LV.esc;
  if (document.body.dataset.page !== 'luxe-ai') return;
  const EXAMPLES = ['Style me for a wedding.', 'Outfit under ₦100,000.', 'Complete my look.', 'Gift for her under ₦50,000.', 'Gold necklaces under 200000', 'Silver earrings for her', 'Red dress', 'Men\'s shoes', 'Bags under ₦150,000', 'What are your delivery times?'];
  const box = $('#aiExamples');
  if (box) box.innerHTML = EXAMPLES.map((t) => '<button class="chip" data-ai-ask="' + esc(t) + '">' + esc(t) + '</button>').join('');
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="ai-reset"]')) { location.href = location.pathname; return; }
    const b = e.target.closest('[data-ai-ask]'); if (!b) return;
    LV.ai.send(b.dataset.aiAsk);
    const log = $('.ai-chat__log'); if (log && log.scrollIntoView) log.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  const p = new URLSearchParams(location.search).get('prompt');
  if (p) setTimeout(() => LV.ai.send(p), 350);
})();
