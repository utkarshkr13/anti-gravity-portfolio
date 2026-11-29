(() => {
  'use strict';

  const proof = document.querySelector('.editorial-hero-proof');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  if (!proof || prefersReducedMotion.matches || !finePointer.matches) return;

  let frame = null;
  let pointerX = 0;
  let pointerY = 0;

  const render = () => {
    frame = null;
    proof.style.setProperty('--proof-x', `${pointerX * 7}px`);
    proof.style.setProperty('--proof-y', `${pointerY * 5}px`);
    proof.style.setProperty('--proof-frame-x', `${pointerX * -4}px`);
    proof.style.setProperty('--proof-frame-y', `${pointerY * -3}px`);
  };

  proof.addEventListener('pointermove', (event) => {
    const bounds = proof.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;

    if (!frame) frame = window.requestAnimationFrame(render);
  });

  proof.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    if (!frame) frame = window.requestAnimationFrame(render);
  });
})();
