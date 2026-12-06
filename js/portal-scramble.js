// Character timing adapted from DesignBookmark's Scramble Text study.
(() => {
  const line = document.getElementById('portalScramble');
  if (!line || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phrases = [
    'Business analyst. Product builder.',
    'Barça fan, through the highs and lows.',
    'Always rooting for Lewis Hamilton.',
    'Usually looking for a good photo.',
    'Always up for a coffee.'
  ];
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=/<>';
  let cells = [], clock = 0, index = 0, running = false, hold = 2.6, last = 0, visible = true;
  function decode(text) {
    const n = Math.max(text.length, cells.length);
    while (cells.length < n) {
      const el = document.createElement('span');
      line.appendChild(el);
      cells.push({ el });
    }
    cells.forEach((cell, i) => {
      cell.to = text[i] ?? '';
      cell.at = clock + .18 + i * .035 + Math.random() * .28;
      cell.tick = 0;
      cell.done = false;
      cell.el.className = 'scramble-pending';
    });
    running = true;
  }
  line.textContent = '';
  decode(phrases[0]);
  line.addEventListener('pointerenter', () => { if (!running) decode(phrases[index]); });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; last = 0; }).observe(line);
  function frame(now) {
    if (visible && !document.hidden) {
      const dt = last ? Math.min((now - last) / 1000, .05) : 0;
      clock += dt;
      if (!running && (hold -= dt) <= 0) { index = (index + 1) % phrases.length; decode(phrases[index]); }
      if (running) {
        let left = 0;
        cells.forEach(cell => {
          if (cell.done) return;
          if (clock >= cell.at) {
            cell.done = true;
            if (!cell.to) cell.el.remove();
            else { cell.el.textContent = cell.to; cell.el.className = ''; }
          } else {
            left++;
            if (cell.to === ' ') { cell.el.textContent = ' '; cell.el.className = ''; }
            else if (clock >= cell.tick) { cell.el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)]; cell.tick = clock + .055; }
          }
        });
        if (!left) { cells = cells.filter(cell => cell.to); running = false; hold = 2.6; }
      }
      last = now;
    } else last = 0;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
