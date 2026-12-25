/* Decoration shared by every page: glass shapes and soft light drifting behind the page, a band of light
   across glass on hover, and a ripple where a button is pressed.
   The movement is CSS transforms only, so it stays off the main thread. */
(() => {
  const small = matchMedia('(max-width: 640px)').matches;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  /* kind, left vw, top vh, size px, seconds each way, drift vw, drift vh, turn deg, end scale. Marked shapes are left out on phones. */
  const LIGHT = [
    ['blue', -19, -14, 920, 8, 15, 14, 0, 1.2], ['white', 62, 26, 780, 9.5, -14, -13, 0, 1.18], ['blue', 23, 68, 720, 8.6, 12, -12, 0, .86, 1]
  ];
  const SHAPES = [
    ['ring', 71, 11, 286, 6.5, -7, 12, 110, 1.1], ['ball', 7, 47, 124, 7.4, 8, -12, -100, .92], ['tile', 73, 70, 156, 7, -9, -9, 86, 1.1],
    ['ring', 30, 81, 148, 7.8, 7, -12, -90, .92], ['ball', 41, 7, 66, 6.8, -8, 8, 80, 1.1, 1], ['tile', 11, 21, 114, 6.2, -6, 11, 100, 1.1, 1], ['ball', 82, 45, 184, 8.2, 6, -12, -100, .9, 1]
  ];
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');
  const planes = [LIGHT, SHAPES].map(group => {
    const plane = document.createElement('div');
    for (const [kind, x, y, size, time, dx, dy, turn, grow, large] of group) {
      if (small && large) continue;
      const shape = document.createElement('i');
      shape.className = kind;
      shape.style.cssText = `--x:${x}vw;--y:${y}vh;--d:min(${size}px, ${(size * .112).toFixed(1)}vw);--t:${time}s;--dx:${dx}vw;--dy:${dy}vh;--turn:${turn}deg;--grow:${grow}`;
      if (small) { shape.style.setProperty('--d', `${Math.round(size * .42)}px`); shape.style.opacity = .6; }
      plane.append(shape);
    }
    layer.append(plane);
    return plane;
  });
  document.body.prepend(layer);
  /* The two planes pass at different speeds as the page scrolls, which gives them depth. */
  let frame = 0;
  const depth = () => {
    frame = 0;
    const room = document.documentElement.scrollHeight - innerHeight, at = room > 0 ? scrollY / room : 0;
    planes.forEach((plane, i) => { plane.style.transform = `translateY(${((i ? 9 : 5) - at * (i ? 26 : 15)).toFixed(2)}vh)`; });
  };
  if (!calm.matches) { addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(depth); }, { passive: true }); depth(); }

  /* Anything that keeps moving needs a way to stop it. */
  const KEY = 'pnr_still_water';
  const foot = document.querySelector('.foot-end');
  if (foot && !calm.matches) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'water-btn';
    const set = still => { layer.classList.toggle('still', still); button.textContent = still ? 'Play background' : 'Pause background'; };
    let still = false;
    try { still = localStorage.getItem(KEY) === '1'; } catch { /* storage is blocked */ }
    set(still);
    button.addEventListener('click', () => {
      still = !still; set(still);
      try { localStorage.setItem(KEY, still ? '1' : '0'); } catch { /* storage is blocked */ }
    });
    foot.append(button);
  }

  /* One band per element. It is created on entry, and removed once it has glided back out. */
  const GLASS = '.btn, .pill, .nav, .project-body, .project-mini, .fact-card, .most-used, .cert, .skill-row, .about-facts > div, .timeline-item, .link-list .glass, .gh-stats, .gh-repos a, .contact-form, .arch > li, .case-cover, .case-shots a, .case-end';
  const glides = new WeakMap();
  /* Every glass element the pointer crossed the edge of, including the ones around it. */
  function crossed(event, act) {
    if (event.pointerType !== 'mouse' || !event.target.closest) return;
    for (let el = event.target.closest(GLASS); el; el = el.parentElement.closest(GLASS)) if (!el.contains(event.relatedTarget)) act(el);
  }
  document.addEventListener('pointerover', event => crossed(event, el => {
    if (calm.matches) return;
    const running = glides.get(el);
    if (running) { if (running.playbackRate < 0) running.reverse(); return; }
    const light = document.createElement('span'), band = document.createElement('i');
    light.className = 'glint';
    light.setAttribute('aria-hidden', 'true');
    light.append(band);
    el.prepend(light);
    const { offsetWidth: width, offsetHeight: height } = light;
    const wide = Math.max(90, width * .6), slant = height * .2; // The slant needs extra room to start and end out of sight.
    light.style.setProperty('--band', `${wide}px`);
    const at = x => ({ transform: `translateX(${x}px) skewX(-20deg)` });
    const glide = band.animate([at(-wide - slant), at(width + slant)], { duration: 1100, easing: 'cubic-bezier(.3, .3, .2, 1)', fill: 'both' });
    glides.set(el, glide);
    glide.onfinish = () => { if (glide.playbackRate < 0) { light.remove(); glides.delete(el); } };
  }));
  document.addEventListener('pointerout', event => crossed(event, el => {
    const glide = glides.get(el);
    if (glide && glide.playbackRate > 0) glide.reverse();
  }));

  document.addEventListener('pointerdown', event => {
    const button = event.target.closest('.btn');
    if (!button || event.button) return;
    const box = button.getBoundingClientRect();
    const water = document.createElement('span');
    water.className = 'ripple';
    water.style.cssText = `--rx:${event.clientX - box.left}px;--ry:${event.clientY - box.top}px;--rd:${Math.round(box.width * 2.2)}px`;
    button.append(water);
    setTimeout(() => water.remove(), 700);
  });
})();
