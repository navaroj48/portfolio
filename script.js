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

/* ---------- Sliding indicator in the nav ---------- */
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
addEventListener('resize', placePill);
document.fonts?.ready.then(placePill);
/* Transitions switch on after the indicator is in place. */
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));

/* ---------- Project groups ----------
   "More work" leaves out the projects already shown large above. */
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const group = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  const cards = [...document.querySelectorAll('.project-mini')];
  const shown = cards.filter(card => group === 'more' ? !('lead' in card.dataset) : card.dataset.category.split(' ').includes(group));
  cards.forEach(card => {
    card.hidden = !shown.includes(card);
    card.classList.remove('waiting', 'arrived', 'fade-in', 'alone');
    void card.offsetWidth; // Restarts the entrance.
    if (!card.hidden) card.classList.add('fade-in');
  });
  if (shown.length % 2) shown.at(-1).classList.add('alone');
  $('projectStatus').textContent = `Showing ${shown.length} ${{ more: 'more projects', ai: 'AI and machine learning projects', fullstack: 'full-stack projects' }[group]}.`;
}));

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
    /* Plays again each time a block comes back from below. */
    if (!entry.isIntersecting && entry.boundingClientRect.top > 0) { entry.target.classList.remove('arrived', 'fade-in'); entry.target.classList.add('waiting'); return; }
    if (!entry.isIntersecting || !entry.target.classList.replace('waiting', 'arrived')) return;
    if (entry.target.matches('.about-facts')) entry.target.querySelectorAll('strong').forEach(countFact);
  }), { rootMargin: '0px 0px -6% 0px' });
  const BLOCKS = '.section-heading, .project-body, .project-mini, .about-copy > p:not(:first-child), .about-facts, .fact-card, .most-used, .skill-row, .timeline-item, .cert, .link-list li, .gh-stats, .contact-form, .foot-line';
  const watch = () => document.querySelectorAll(BLOCKS).forEach(el => reveal.observe(el));
  watch();
  document.addEventListener('contentchange', watch);
  document.querySelector('.hero-copy').classList.add('enter');
}

/* ---------- Light that follows the pointer across a glass surface ---------- */
if (matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', event => {
  const el = event.target.closest?.('.project-body, .project-mini, .cert, .skill-row, .timeline-item, .link-list .glass, .gh-repos a, .about-facts > div');
  if (!el) return;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--mx', event.clientX - box.left + 'px');
  el.style.setProperty('--my', event.clientY - box.top + 'px');
}, { passive: true });

/* ---------- Hero ----------
   The name is split into letters, which swell near the pointer like text under a magnifying glass.
   The portrait and its disc shift a little in opposite directions. */
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion.matches;
if (fine) {
  const name = document.querySelector('.hero-name'), portrait = $('portrait'), hero = $('top');
  name.setAttribute('aria-label', name.textContent);
  const letters = [...name.children].flatMap(line => {
    const parts = [...line.textContent].map(letter => {
      const node = document.createElement(letter === ' ' ? 'span' : 'b');
      node.textContent = letter;
      node.setAttribute('aria-hidden', 'true');
      return node;
    });
    line.replaceChildren(...parts);
    return parts.filter(node => node.localName === 'b');
  });
  let point = null, frame = 0;
  const draw = () => {
    frame = 0;
    const spots = point && letters.map(letter => { const line = letter.offsetParent.getBoundingClientRect(); return [line.left + letter.offsetLeft + letter.offsetWidth / 2, line.top + letter.offsetTop + letter.offsetHeight / 2]; });
    letters.forEach((letter, i) => {
      const near = point ? Math.max(0, 1 - Math.hypot(point.x - spots[i][0], point.y - spots[i][1]) / 130) : 0;
      letter.style.transform = near ? `scale(${1 + near * near * .3})` : '';
    });
    portrait.style.setProperty('--px', point ? point.x / innerWidth * 2 - 1 : 0);
    portrait.style.setProperty('--py', point ? point.y / innerHeight * 2 - 1 : 0);
  };
  const move = next => { point = next; if (!frame) frame = requestAnimationFrame(draw); };
  hero.addEventListener('pointermove', event => move({ x: event.clientX, y: event.clientY }), { passive: true });
  hero.addEventListener('pointerleave', () => move(null));
}

/* ---------- About: the opening words light up one by one as they scroll up ---------- */
if (!reduceMotion.matches) {
  let words = [], frame = 0, text;
  const draw = () => {
    frame = 0;
    if (!text) return;
    const box = text.getBoundingClientRect();
    const done = (innerHeight * .9 - box.top) / (innerHeight * .35 + box.height) * (words.length + 3);
    words.forEach((word, i) => { word.style.opacity = Math.min(1, Math.max(.55, .55 + (done - i) * .15)); });
  };
  const split = () => {
    text = document.querySelector('.about-copy > p:first-child');
    if (!text || text.querySelector('b')) return;
    words = text.textContent.trim().split(/\s+/).map(value => { const word = document.createElement('b'); word.textContent = value; return word; });
    text.replaceChildren(...words.flatMap(word => [word, ' ']));
    draw();
  };
  split();
  document.addEventListener('contentchange', split);
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(draw); }, { passive: true });
}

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
   With a database the message is saved for the admin page, and Netlify Forms emails a copy with the visitor as Reply-to.
   Without a database it is written in the visitor's own email app. */
const siteDb = window.SITE_DB?.url && window.SITE_DB.key ? window.SITE_DB : null;
const contactForm = $('contactForm'), formNote = $('formNote');
const myEmail = () => document.querySelector('.contact-email').textContent;
function writeEmail({ name, subject, message }) {
  const body = `${message}\n\n${name}`;
  location.href = `mailto:${myEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
const saveMessage = fields => fetch(`${siteDb.url}/rest/v1/messages`, { method: 'POST', headers: { apikey: siteDb.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(fields), signal: AbortSignal.timeout(12000) });
const emailMessage = fields => fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', website: '', ...fields }), signal: AbortSignal.timeout(12000) });
if (siteDb) {
  $('replyField').hidden = false;
  $('cEmail').disabled = false;
  contactForm.querySelector('[type="submit"]').textContent = 'Send message';
  formNote.textContent = 'Your email is only used to reply to you.';
}
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  /* Netlify adds its own hidden field to the form, so the wanted fields are picked by name. */
  const { website, name, email, subject, message } = Object.fromEntries(new FormData(contactForm));
  const fields = { name, email, subject, message };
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
      const saved = await saveMessage(fields).catch(() => null);
      /* A 4xx answer means the message was refused, for example by the spam limit, so it is not emailed either. */
      if (saved && saved.status >= 400 && saved.status < 500) throw new Error(saved.status);
      const emailed = await emailMessage(fields).catch(() => null);
      if (!saved?.ok && !emailed?.ok) throw new Error('not sent');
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
