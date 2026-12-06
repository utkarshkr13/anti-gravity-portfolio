/* Adapted from DesignBookmark Parallax Ticket: flip 170/15; tilt 220/18;
   glare 300/26; press 300/18. The QR face stays still for scanning. */
(() => {
  const stage = document.getElementById('contactTicketStage');
  const ticket = document.getElementById('contactTicket');
  if (!stage || !ticket) return;
  const glare = ticket.querySelector('.ticket-glare');
  const layers = [...ticket.querySelectorAll('[data-ticket-depth]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const spring = (x, k, c) => ({ x, v: 0, t: x, k, c });
  const rx = spring(0, 220, 18), ry = spring(0, 220, 18), flip = spring(0, 170, 15);
  const glow = spring(0, 300, 26), lift = spring(1, 300, 18);
  const springs = [rx, ry, flip, glow, lift];
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  let hover = false, nx = 0, ny = 0, gx = 50, gy = 30, flipped = false, clock = 0, last = 0, visible = false, frame = 0;
  const animate = now => {
    frame = 0;
    if (!visible || document.hidden) { last = 0; return; }
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0; last = now; clock += dt;
    if (motion.matches) { rx.t = 0; ry.t = 0; glow.t = 0; }
    else if (hover && !flipped) { rx.t = -ny * 14; ry.t = nx * 14; glow.t = 1; }
    else if (flipped) { rx.t = 0; ry.t = 0; glow.t = 0; }
    else { rx.t = Math.sin(clock * .9) * 4; ry.t = Math.cos(clock * .7) * 7; glow.t = .25; }
    for (let i = 0; i < 4; i++) for (const s of springs) {
      const sub = dt / 4;
      s.v += (-s.k * (s.x - s.t) - s.c * s.v) * sub;
      s.x += s.v * sub;
    }
    ticket.style.transform = `rotateX(${rx.x}deg) rotateY(${ry.x + flip.x}deg) scale(${lift.x})`;
    layers.forEach(layer => { const depth = Number(layer.dataset.ticketDepth); layer.style.transform = `translate(${ry.x / 14 * 12 * depth}px,${-rx.x / 14 * 12 * depth}px)`; });
    glare.style.setProperty('--ticket-glare', clamp(glow.x, 0, 1));
    glare.style.setProperty('--ticket-gx', `${hover ? gx : 50 + ry.x / 14 * 30}%`);
    glare.style.setProperty('--ticket-gy', `${hover ? gy : 30 - rx.x / 14 * 30}%`);
    if (!motion.matches || springs.some(s => Math.abs(s.x-s.t) > .01 || Math.abs(s.v) > .01)) frame = requestAnimationFrame(animate);
  };
  const wake = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(animate); };
  stage.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const r = stage.getBoundingClientRect(); nx = clamp((event.clientX-r.left)/r.width*2-1,-1,1); ny = clamp((event.clientY-r.top)/r.height*2-1,-1,1);
    gx=(nx+1)*50; gy=(ny+1)*50; hover=true; wake();
  });
  stage.addEventListener('pointerleave', () => { hover=false; wake(); });
  ticket.addEventListener('pointerdown', () => { if (!motion.matches) lift.t=.97; wake(); });
  window.addEventListener('pointerup', () => { lift.t=1; wake(); });
  ticket.addEventListener('click', () => {
    flipped=!flipped; flip.t=flipped?180:0; ticket.setAttribute('aria-pressed',String(flipped));
    ticket.setAttribute('aria-label', flipped ? 'Flip LinkedIn QR card back' : 'Show LinkedIn QR code');
    if (motion.matches) { flip.x=flip.t; flip.v=0; } else lift.v+=1.5;
    wake();
  });
  motion.addEventListener('change', wake);
  document.addEventListener('visibilitychange', wake);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { visible=entries[0].isIntersecting; wake(); }, { threshold:.05 }).observe(stage);
  else { visible=true; wake(); }
})();
