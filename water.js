/* Decoration shared by every page: bubbles rising behind the glass, a line of light across glass on hover,
   and a ripple where a button is pressed.
   The movement is CSS transforms only, so it stays off the main thread. */
(() => {
  const small = matchMedia('(max-width: 640px)').matches;
  /* left %, size px, seconds to rise, head start 0-1, sideways sway px. Uneven on purpose. */
  const BUBBLES = [
    [4, 132, 46, .62, 26], [13, 34, 27, .18, 16], [21, 64, 36, .86, 22], [31, 18, 21, .44, 10],
    [38, 92, 42, .3, 28], [47, 26, 25, .74, 14], [55, 48, 33, .08, 18], [63, 14, 19, .56, 8],
    [70, 78, 39, .92, 24], [77, 30, 26, .36, 14], [84, 164, 54, .5, 30], [91, 42, 30, .14, 16],
    [96, 22, 23, .7, 10], [58, 112, 48, .68, 26]
  ];
  const layer = document.createElement('div');
  layer.className = 'bubbles';
  layer.setAttribute('aria-hidden', 'true');
  for (const [x, size, time, start, sway] of small ? BUBBLES.filter((_, i) => i % 2 === 0) : BUBBLES) {
    const bubble = document.createElement('i');
    bubble.style.cssText = `--x:${x}%;--d:${Math.round(size * (small ? .55 : 1))}px;--t:${time}s;--start:${start};--sway:${small ? sway / 2 : sway}px`;
    /* Fainter where it passes behind text. */
    if (small || (x > 8 && x < 82)) bubble.className = 'faint';
    layer.append(bubble);
  }
  document.body.prepend(layer);

  /* Anything that keeps moving needs a way to stop it. */
  const KEY = 'pnr_still_water';
  const foot = document.querySelector('.footer .container');
  if (foot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'water-btn';
    const set = still => { layer.classList.toggle('still', still); button.textContent = still ? 'Play bubbles' : 'Pause bubbles'; };
    let still = false;
    try { still = localStorage.getItem(KEY) === '1'; } catch { /* storage is blocked */ }
    set(still);
    button.addEventListener('click', () => {
      still = !still; set(still);
      try { localStorage.setItem(KEY, still ? '1' : '0'); } catch { /* storage is blocked */ }
    });
    foot.append(button);
  }

  /* The line starts at the side the pointer came in from and leaves at the other. */
  const GLASS = '.btn, .nav, .project-inner, .cert, .skill-row, .about-facts > div, .timeline-item, .link-list a, .gh-stats, .gh-repos a, .contact-form, .arch > li, .case-cover, .case-shots a, .case-end';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || calm.matches) return;
    for (let el = event.target.closest(GLASS); el; el = el.parentElement.closest(GLASS)) {
      if (el.contains(event.relatedTarget) || el.querySelector(':scope > .glint')) continue;
      const line = document.createElement('span');
      line.className = 'glint';
      line.setAttribute('aria-hidden', 'true');
      el.prepend(line);
      const { left, width, height } = line.getBoundingClientRect();
      const edge = 70 + height * .15; // Room for the slant, so the line starts and ends out of sight.
      const across = [-edge, width + edge];
      if (event.clientX > left + width / 2) across.reverse();
      line.style.cssText = `--from:${across[0]}px;--to:${across[1]}px;--gt:${Math.min(1500, 700 + width * .7)}ms`;
      line.addEventListener('animationend', () => line.remove());
    }
  });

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
