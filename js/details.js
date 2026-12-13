(() => {
  const find = selector => document.querySelector(selector);
  find('.extras').hidden = false;
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrive');
        entry.target.addEventListener('animationend', () => entry.target.classList.remove('arrive'), { once: true });
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('#about .bento-card, .timeline-item, .music-player, .contact-layout').forEach(el => observer.observe(el));
  }

  const race = find('#race');
  const lights = [...race.querySelectorAll('i')];
  const launch = find('#launch');
  const status = race.querySelector('p');
  let timer, start, best;
  function reset(message) {
    clearTimeout(timer);
    timer = null;
    start = null;
    lights.forEach(light => light.classList.remove('on'));
    status.textContent = message;
    launch.textContent = 'Start';
  }
  find('#race-open').onclick = () => {
    stopInspect();
    reset('Tap as soon as all five red lights go out.');
    race.showModal();
  };
  find('#race-close').onclick = () => race.close();
  race.onclose = () => reset('');
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && race.open) reset('Run interrupted. Start again.');
  });
  function light(index) {
    if (index === lights.length) {
      lights.forEach(el => el.classList.remove('on'));
      status.textContent = 'Go!';
      start = performance.now();
      return;
    }
    lights[index].classList.add('on');
    timer = setTimeout(() => light(index + 1), index === 4 ? 700 + Math.random() * 2100 : 550);
  }
  launch.onkeydown = event => { if (event.repeat) event.preventDefault(); };
  launch.onclick = () => {
    if (start != null) {
      const time = Math.round(performance.now() - start);
      best = Math.min(best ?? Infinity, time);
      reset(time + ' ms');
      race.querySelector('output').textContent = 'Session best · ' + best + ' ms';
      launch.textContent = 'Race again';
    } else if (timer != null) {
      reset('Jump start. Wait for lights out.');
    } else {
      status.textContent = 'Wait for lights out…';
      launch.textContent = 'Launch';
      light(0);
    }
  };

  const inspect = find('#inspect-open');
  const probe = find('#probe');
  let target;
  function measure(event) {
    const node = event.target.closest('h1,h2,h3,p,img,button,a,li,section');
    if (!node || node === target || probe.contains(node) || node === inspect) return;
    target?.removeAttribute('data-inspected');
    target = node;
    const font = getComputedStyle(node).fontSize;
    probe.querySelector('span').textContent = node.localName + ' · ' + node.offsetWidth + ' × ' + node.offsetHeight + ' · ' + font;
    node.setAttribute('data-inspected', '');
  }
  function stopInspect() {
    target?.removeAttribute('data-inspected');
    target = null;
    probe.hidden = true;
    inspect.setAttribute('aria-pressed', 'false');
    document.removeEventListener('pointerover', measure);
    document.removeEventListener('focusin', measure);
  }
  inspect.onclick = () => {
    if (!probe.hidden) return stopInspect();
    probe.hidden = false;
    inspect.setAttribute('aria-pressed','true');
    probe.querySelector('span').textContent = 'Point or tab to an element';
    document.addEventListener('pointerover', measure);
    document.addEventListener('focusin', measure);
  };
  probe.querySelector('button').onclick = stopInspect;
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !probe.hidden) stopInspect();
  });
})();
