const $ = id => document.getElementById(id);
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
$('year').textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const menuBtn = $('menuBtn');
const navLinks = $('navLinks');
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.nav')) setMenu(false); });
matchMedia('(min-width: 1101px)').addEventListener('change', () => setMenu(false));

/* ---------- Sliding indicators (nav and project filter) ---------- */
function moveTo(thumb, target) {
  /* Read everything first: writing in between makes the browser lay out the page again. */
  const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = target;
  thumb.style.cssText = `--x: ${x}px; --y: ${y}px; --w: ${w}px; --h: ${h}px`;
}
const pill = document.querySelector('.nav-pill');
const links = [...navLinks.querySelectorAll('a')];
function placePill() {
  const active = links.find(link => link.hasAttribute('aria-current'));
  pill.classList.toggle('on', Boolean(active));
  if (active) moveTo(pill, active.parentElement);
}
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const hash = '#' + entry.target.id;
    links.forEach(link => link.getAttribute('href') === hash ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
    placePill();
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > section[id]').forEach(section => spy.observe(section));
}
const thumb = document.querySelector('.segmented-thumb');
const placeThumb = () => moveTo(thumb, document.querySelector('[data-filter].active'));
addEventListener('resize', placePill);
/* The observer reports sizes once the browser has laid out the page, so nothing forces an early layout.
   Transitions switch on after the indicator is in place. */
if ('ResizeObserver' in window) new ResizeObserver(placeThumb).observe(thumb.parentElement);
else { placeThumb(); addEventListener('resize', placeThumb); }
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));

/* ---------- Project filter ---------- */
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(other => {
      other.classList.toggle('active', other === button);
      other.setAttribute('aria-pressed', String(other === button));
    });
    placeThumb();
    let visibleCount = 0;
    document.querySelectorAll('.project-card').forEach(card => {
      const wasHidden = card.hidden;
      card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
      card.classList.remove('waiting');
      card.classList.toggle('fade-in', wasHidden && !card.hidden);
      if (!card.hidden) visibleCount += 1;
    });
    const category = { all: 'all projects', ai: 'AI and machine learning projects', fullstack: 'full-stack projects' }[filter];
    $('projectStatus').textContent = `Showing ${visibleCount} ${category}.`;
  });
});

/* Counts up to the number already in the page, keeping its shape: 06, 8.86, 2027. */
function countFact(node) {
  const final = node.textContent, goal = Number(final);
  if (!goal) return;
  const places = (final.split('.')[1] || '').length, start = performance.now();
  let shown = final;
  requestAnimationFrame(function step(now) {
    if (node.textContent !== shown) return; // The database has just filled in a newer number.
    const t = Math.min(1, Math.max(0, now - start) / 1300);
    shown = t === 1 ? final : (goal * (1 - (1 - t) ** 4)).toFixed(places).padStart(final.length, '0');
    node.textContent = shown;
    if (t < 1) requestAnimationFrame(step);
  });
}

/* ---------- Reveals: only for blocks that start below the fold ---------- */
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting && entry.boundingClientRect.top > 0) { entry.target.classList.add('waiting'); return; }
    entry.target.classList.replace('waiting', 'arrived');
    if (entry.target.matches('.about-facts')) entry.target.querySelectorAll('strong').forEach(countFact);
    reveal.unobserve(entry.target);
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.section-heading, .project-card, .about-copy, .about-facts, .skills, .timeline-item, .cert, .link-list, .contact-copy, .contact-form').forEach(el => reveal.observe(el));
  document.querySelector('.hero-copy').classList.add('enter');
}

/* ---------- Light that follows the pointer across a glass surface ---------- */
if (matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', event => {
  const el = event.target.closest?.('.project-body, .btn-glass, .cert, .skill-row, .timeline-item, .link-list .glass, .gh-repos a, .about-facts > div');
  if (!el) return;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--mx', event.clientX - box.left + 'px');
  el.style.setProperty('--my', event.clientY - box.top + 'px');
}, { passive: true });

/* ---------- Refraction ----------
   Draws a displacement map for a rounded shape: neutral in the middle, bending
   inward near the rim. Red carries the x shift and green the y shift. */
function setRefraction(filterId, width, height, radius, bezel) {
  if (!width || !height) return;
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d'), image = context.createImageData(width, height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const px = x + .5 - width / 2, py = y + .5 - height / 2;
    const qx = Math.max(Math.abs(px) - (width / 2 - radius), 0), qy = Math.max(Math.abs(py) - (height / 2 - radius), 0);
    const length = Math.hypot(qx, qy) || 1;
    const depth = Math.min(Math.max(1 - (radius - length) / bezel, 0), 1);
    const bend = depth * depth * 127, i = (y * width + x) * 4;
    image.data[i] = 128 - Math.sign(px) * qx / length * bend;
    image.data[i + 1] = 128 - Math.sign(py) * qy / length * bend;
    image.data[i + 2] = 128;
    image.data[i + 3] = 255;
  }
  context.putImageData(image, 0, 0);
  const filter = $(filterId), map = filter.querySelector('feImage');
  [filter, map].forEach(el => { el.setAttribute('x', 0); el.setAttribute('y', 0); el.setAttribute('width', width); el.setAttribute('height', height); });
  map.setAttribute('href', canvas.toDataURL());
}
/* Used in Chromium only, and not on phones, to save work. Everyone else gets the plain lens and blurred nav.
   Drawn when the browser is idle, so it never delays the page. */
const whenIdle = window.requestIdleCallback ? task => requestIdleCallback(task, { timeout: 2000 }) : task => setTimeout(task, 200);
const nav = $('nav');
const canRefract = Boolean(navigator.userAgentData?.brands.some(b => b.brand === 'Chromium')) && matchMedia('(hover: hover) and (min-width: 861px)').matches;
const canRefractBehind = canRefract && matchMedia('(min-width: 1101px)').matches;
if (canRefractBehind && 'ResizeObserver' in window) new ResizeObserver(() => whenIdle(() => {
  setRefraction('refract-nav', nav.offsetWidth, nav.offsetHeight, nav.offsetHeight / 2, 22);
  nav.classList.add('refracts');
})).observe(nav);

/* ---------- Hero lens ---------- */
(() => {
  const stage = $('lensStage'), lens = $('lens'), view = lens.querySelector('.lens-view'), photo = view.firstElementChild;
  const ZOOM = 1.25;
  let size, d, frame = 0;
  const target = { x: .38, y: .46 }, now = { x: .38, y: .46 };
  function draw() {
    const cx = now.x * size, cy = now.y * size;
    lens.style.setProperty('--lx', cx - d / 2 + 'px');
    lens.style.setProperty('--ly', cy - d / 2 + 'px');
    photo.style.setProperty('--ix', d / 2 - cx * ZOOM + 'px');
    photo.style.setProperty('--iy', d / 2 - cy * ZOOM + 'px');
  }
  function step() {
    now.x += (target.x - now.x) * .16; now.y += (target.y - now.y) * .16;
    const settled = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < .0008;
    if (settled) Object.assign(now, target);
    draw();
    frame = settled ? 0 : requestAnimationFrame(step);
  }
  function aim(x, y) {
    target.x = Math.min(Math.max(x, .16), .84); target.y = Math.min(Math.max(y, .16), .84);
    lens.setAttribute('aria-valuenow', Math.round(target.x * 100));
    lens.setAttribute('aria-valuetext', `${Math.round(target.x * 100)}% across, ${Math.round(target.y * 100)}% down`);
    if (reduceMotion.matches) { Object.assign(now, target); draw(); } else if (!frame) frame = requestAnimationFrame(step);
  }
  function measure() {
    size = stage.clientWidth; d = lens.offsetWidth;
    photo.style.setProperty('--iw', size * ZOOM + 'px');
    if (canRefract) whenIdle(() => { setRefraction('refract-lens', d, d, d / 2, d * .14); view.classList.add('refracts'); });
    draw();
  }
  const follow = event => { const box = stage.getBoundingClientRect(); aim((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height); };
  stage.addEventListener('pointermove', event => { if (event.pointerType === 'mouse' || lens.hasPointerCapture(event.pointerId)) follow(event); });
  stage.addEventListener('pointerdown', event => { if (event.target.closest('.lens')) lens.setPointerCapture(event.pointerId); });
  stage.addEventListener('click', follow);
  lens.addEventListener('keydown', event => {
    const move = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[event.key];
    if (move) { event.preventDefault(); aim(target.x + move[0], target.y + move[1]); }
  });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(stage); else measure();
})();

/* ---------- Certificate and resume popup ----------
   Each link points at the real file, so it still works without script.
   data-cert holds the image size and data-second an optional second page.
   data-sheet names a template to show instead, with a switch between versions and a button to download the one showing. */
const certDialog = $('certDialog');
if (certDialog.showModal) {
  const certFrame = $('certFrame'), versions = [...$('certVersions').children];
  const showVersion = button => {
    versions.forEach(other => other.setAttribute('aria-pressed', other === button));
    certFrame.replaceChildren($(button.dataset.version).content.cloneNode(true));
    $('certDownload').href = button.dataset.file;
  };
  versions.forEach(button => button.addEventListener('click', () => showVersion(button)));
  /* Listens on the page, so links added later by content.js work too. */
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-cert]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const sheet = link.dataset.sheet && $(link.dataset.sheet);
    const title = sheet ? 'Resume' : link.dataset.title || (link.closest('.cert')?.querySelector('h3') || link.querySelector('b') || link).textContent;
    const known = link.dataset.cert !== 'auto';
    const [width, height] = known ? link.dataset.cert.split('x') : [];
    const shape = (w, h) => certDialog.style.setProperty('--shape', w / h * (pages.length > 1 ? .85 : 1)); // Leaves the next page peeking in.
    const pages = [link.getAttribute('href'), link.dataset.second].filter(Boolean);
    if (sheet) showVersion(versions.find(button => button.dataset.version === link.dataset.sheet));
    else certFrame.replaceChildren(...pages.map((src, i) => {
      const image = known ? new Image(width, height) : new Image();
      if (!known && i === 0) image.onload = () => shape(image.naturalWidth, image.naturalHeight);
      image.alt = pages.length > 1 ? `${title}, page ${i + 1} of ${pages.length}` : title;
      image.src = src;
      return image;
    }));
    certFrame.tabIndex = sheet || pages.length > 1 ? 0 : -1;
    certDialog.classList.toggle('is-sheet', Boolean(sheet));
    $('certDownload').hidden = $('certVersions').hidden = !sheet;
    $('certTitle').textContent = title;
    if (known) shape(width, height); else certDialog.style.removeProperty('--shape');
    certDialog.showModal();
    certFrame.scrollTop = 0;
  });
  $('certClose').addEventListener('click', () => certDialog.close());
  /* The panel fills the dialog, so a click on the dialog itself is a click outside. */
  certDialog.addEventListener('click', event => { if (event.target === certDialog) certDialog.close(); });
}

/* ---------- Contact form ----------
   With a database the message is saved for the admin page. Without one, or if sending fails, it is written in the visitor's own email app. */
const siteDb = window.SITE_DB?.url && window.SITE_DB.key ? window.SITE_DB : null;
const contactForm = $('contactForm'), formNote = $('formNote');
const myEmail = () => document.querySelector('.contact-email').textContent;
function writeEmail({ name, subject, message }) {
  const body = `${message}\n\n${name}`;
  location.href = `mailto:${myEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
if (siteDb) {
  $('replyField').hidden = false;
  $('cEmail').disabled = false;
  contactForm.querySelector('[type="submit"]').textContent = 'Send message';
  formNote.textContent = 'Your email is only used to reply to you.';
}
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const { website, ...fields } = Object.fromEntries(new FormData(contactForm));
  if (!siteDb) {
    writeEmail(fields);
    formNote.textContent = `Your email app should now be open with the message. If nothing opened, write to ${myEmail()}.`;
    return;
  }
  const send = contactForm.querySelector('[type="submit"]');
  send.disabled = true;
  formNote.textContent = 'Sending...';
  try {
    /* People never see the website field, so only bots fill it in. */
    if (!website) {
      const response = await fetch(`${siteDb.url}/rest/v1/messages`, { method: 'POST', headers: { apikey: siteDb.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(fields), signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error(response.status);
    }
    contactForm.reset();
    formNote.textContent = 'Thank you. Your message was sent.';
  } catch {
    formNote.textContent = `The message could not be sent, and it is still here. You can also write to ${myEmail()}.`;
  } finally { send.disabled = false; }
});

/* ---------- Live GitHub data ---------- */
function countUp(el, to) {
  if (reduceMotion.matches || to < 1) { el.textContent = to; return; }
  const start = performance.now();
  const tick = now => { const p = Math.min((now - start) / 900, 1); el.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
async function loadGitHub() {
  const note = $('ghNote'), list = $('ghRepoList');
  try {
    const get = url => fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    const [user, repos] = await Promise.all([
      get('https://api.github.com/users/navarojreddy48'),
      get('https://api.github.com/users/navarojreddy48/repos?sort=updated&per_page=6')
    ]);
    countUp($('ghRepos'), user.public_repos); countUp($('ghFollowers'), user.followers);
    repos.forEach(repo => {
      const li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small');
      a.className = 'glass'; a.href = repo.html_url; a.target = '_blank'; a.rel = 'noreferrer'; b.textContent = repo.name;
      s.textContent = [repo.language, repo.stargazers_count ? repo.stargazers_count + ' stars' : ''].filter(Boolean).join(' \u00b7 ') || 'Public repository';
      a.append(b, s); li.append(a); list.append(li);
    });
    note.textContent = 'Live data from the public GitHub API.';
  } catch { note.textContent = 'GitHub data could not be loaded right now. Visit the profile link above.'; }
}
/* Fetched only when the section is close to view. */
if ('IntersectionObserver' in window) new IntersectionObserver((entries, observer) => {
  if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); loadGitHub(); }
}, { rootMargin: '600px 0px' }).observe($('github'));
else loadGitHub();
