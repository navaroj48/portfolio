/* Shows the content saved in the admin page. load.js hides the copy written in the page
   and asks the database. Without an answer, returning visitors see the last content this
   browser saved, and everyone else sees a short message. */
(() => {
  const db = window.SITE_DB;
  if (!db || !db.url || !db.key || !window.siteContent) return;
  const CACHE = 'pnr_content_2';
  const root = document.documentElement;
  const base = document.body.dataset.base || '';

  /* ---------- Small helpers ---------- */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (name === 'class') node.className = value;
      else if (name === 'data') Object.assign(node.dataset, value);
      else node.setAttribute(name, value === true ? '' : value);
    }
    node.append(...children.flat().filter(child => child !== null && child !== undefined && child !== false && child !== ''));
    return node;
  }
  function icon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.setAttribute('class', 'ico'); svg.setAttribute('aria-hidden', 'true'); use.setAttribute('href', '#i-out');
    svg.append(use);
    return svg;
  }
  /* Only web addresses, email links and files on this site are ever used as links. */
  function safe(url) {
    const value = (url || '').trim();
    if (!value) return '';
    if (/^(https?:|mailto:)/i.test(value)) return value;
    return /^[a-z][a-z0-9+.-]*:|^\/\//i.test(value) ? '' : base + value;
  }
  const paragraphs = list => (list || []).map(text => el('p', {}, text));
  /* "Name: text" lines become a title and a description. */
  function split(line) {
    const at = line.indexOf(':');
    return at < 0 ? [line.trim(), ''] : [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }

  /* "Group: one, two" becomes a named group. A line without a colon is one technology. */
  function stackGroup(line) {
    const [name, items] = split(line);
    return items ? [name, items.split(',').map(item => item.trim()).filter(Boolean)] : ['', [name]];
  }
  /* **Words** become bold. */
  const rich = line => line.split(/\*\*(.+?)\*\*/).map((part, i) => i % 2 ? el('strong', {}, part) : part);
  const small = url => /^src\/assets\/project-covers\/[\w-]+\.webp$/.test(url) && base + url.replace('.webp', '-720.webp');

  /* ---------- Home page ---------- */
  const two = number => String(number).padStart(2, '0');
  const $ = selector => document.querySelector(selector);
  const text = (selector, value) => { const node = $(selector); if (node && value) node.textContent = value; };

  /* Files download on the same page, so they don't leave an empty tab behind. */
  const newTab = url => /\.apk$/i.test(url) ? {} : { target: '_blank', rel: 'noreferrer' };

  const LEADS = 3;
  /* Every project has a compact card. The first three also get a large row. */
  function projectCard(project, lead, i, count) {
    const page = safe(project.page_url) || `${base}project.html?p=${encodeURIComponent(project.slug)}`;
    const cover = safe(project.cover_url), live = safe(project.live_url);
    const less = small(project.cover_url);
    const about = project.card_text || project.subtitle;
    const tech = project.card_tech || project.stack.flatMap(line => stackGroup(line)[1]).slice(0, 6).join(' \u00b7 ');
    const more = (label, url) => url && el('a', { class: 'text-link', href: url, ...newTab(url), 'aria-label': `${label}, ${project.title}` }, label, icon());
    const picture = el('a', { class: lead ? 'project-visual frame' : 'frame', href: page, tabindex: '-1', 'aria-hidden': 'true' },
      el('span', {}, cover && el('img', { src: cover, srcset: less && `${less} 720w, ${cover} 1280w`, sizes: less && `(max-width: 860px) calc(100vw - 40px), ${lead ? 768 : 526}px`, alt: '', loading: 'lazy' })));
    const words = [
      el('p', { class: 'meta' }, live && el('i', { class: 'led', 'aria-hidden': 'true' }), project.meta),
      el('h3', {}, el('a', { href: page }, project.title)),
      about && el('p', {}, about), tech && el('p', { class: 'tech' }, tech),
      el('div', { class: 'project-links' },
        el('a', { class: 'text-link', href: page, 'aria-label': `View project overview, ${project.title}` }, 'View project overview', icon()),
        more(/github\.io\/|\/releases\//.test(live) ? 'Download' : 'Live demo', live), more('GitHub', safe(project.github_url)))
    ].filter(Boolean);
    const data = { category: project.categories.join(' ') };
    if (lead) return el('article', { class: 'project-card', data }, el('div', { class: 'project-inner' }, picture, el('div', { class: 'project-body glass' }, words)));
    const extra = i >= LEADS;
    return el('article', { class: extra && i === count - 1 && (count - LEADS) % 2 ? 'project-mini alone glass' : 'project-mini glass', data, 'data-lead': !extra, hidden: !extra }, picture, words);
  }

  function experience(item) {
    const [first, ...rest] = item.points, link = safe(item.link_url);
    const own = /\.(webp|png|jpe?g)$/i.test(link);
    const kind = /intern/i.test(item.title) ? 'Internship' : /freelance/i.test(item.title) ? 'Freelance' : '';
    return el('li', { class: 'timeline-item glass' },
      el('p', { class: 'when' }, item.period),
      el('div', {},
        kind && el('p', { class: 'pill' }, kind),
        el('h3', {}, item.title),
        item.organization && el('p', { class: 'place' }, item.organization),
        first && el('p', { class: 'first' }, first),
        (rest.length > 0 || link) && el('div', { class: 'more-row' },
          rest.length > 0 && el('details', {},
            el('summary', { class: 'btn btn-quiet' }, el('span', { class: 'more' }, 'View details'), el('span', { class: 'less' }, 'Hide details')),
            el('ul', {}, rest.map(point => el('li', {}, point)))),
          link && el('a', own ? { class: 'text-link', href: link, 'data-cert': 'auto', 'data-title': item.title } : { class: 'text-link', href: link }, item.link_label || 'Read more', icon()))));
  }

  const school = item => el('li', { class: 'timeline-item glass' },
    el('div', {}, el('p', { class: 'when' }, item.period), el('h3', {}, item.course || item.title), item.course && el('p', { class: 'place' }, item.title)),
    item.score && el('p', { class: 'score' }, el('strong', {}, item.score), el('span', {}, item.score_label)));

  const certificate = item => el('article', { class: item.badge_url ? 'cert has-badge glass' : 'cert glass' },
    safe(item.badge_url) && el('img', { class: 'cert-badge', src: safe(item.badge_url), alt: '', width: 64, height: 64, loading: 'lazy' }),
    el('h3', {}, item.title), el('p', { class: 'meta' }, item.meta), el('p', {}, item.description),
    safe(item.image_url) && el('p', {}, el('a', { 'data-cert': 'auto', 'data-second': safe(item.second_image_url), class: 'text-link', href: safe(item.image_url), 'aria-label': `View Certificate, ${item.title}` }, 'View', icon())));

  function eventRow(item) {
    const inside = [el('b', {}, item.title), el('span', {}, item.description)];
    const image = safe(item.image_url);
    return el('li', {}, image ? el('a', { class: 'glass', 'data-cert': 'auto', href: image }, inside, el('small', {}, 'View certificate', icon())) : el('div', { class: 'glass' }, inside));
  }

  /* An emptied list hides its section and the links to it. */
  function fill(id, container, items) {
    const section = document.getElementById(id);
    section.hidden = items.length === 0;
    document.querySelectorAll(`.nav-links a[href="#${id}"], .foot-nav a[href="#${id}"]`).forEach(link => { (link.closest('li') || link).hidden = section.hidden; });
    section.querySelector(container).replaceChildren(...items);
  }

  function showHome(data) {
    const me = data.profile, count = data.projects.length;
    $('.hero-tagline').replaceChildren(me.tagline, ' ', el('span', {}, me.tagline_more));
    text('.subtitle', me.hero_text);
    const copy = $('.about-copy'), hello = copy.querySelector('.text-link');
    if (me.about.length) copy.replaceChildren(...paragraphs(me.about), hello);
    const facts = document.querySelectorAll('.about-facts strong');
    [two(count), me.cgpa, two(data.certificates.length), me.graduation].forEach((value, i) => { if (value && facts[i]) facts[i].textContent = value; });
    text('#gradYear', me.graduation);
    text('.foot-line', `${me.tagline} ${me.tagline_more}`);
    text('#projects .section-intro', me.projects_intro);
    text('.contact-email', me.email);
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => { link.href = `mailto:${me.email}`; });
    for (const name of ['github', 'linkedin']) if (safe(me[`${name}_url`])) document.querySelectorAll(`[data-link="${name}"]`).forEach(link => { link.href = safe(me[`${name}_url`]); });
    /* An uploaded resume opens as a PDF. Without one, the popup in the page is used. */
    if (safe(me.resume_url)) document.querySelectorAll('[data-sheet]').forEach(link => {
      link.href = safe(me.resume_url); link.target = '_blank'; link.rel = 'noopener';
      delete link.dataset.cert; delete link.dataset.sheet;
    });

    fill('projects', '.project-grid', data.projects.slice(0, LEADS).map(project => projectCard(project, true)));
    $('.project-more').replaceChildren(...data.projects.map((project, i) => projectCard(project, false, i, count)));
    document.querySelectorAll('.more-line, .project-filters').forEach(node => { node.hidden = count <= LEADS; });
    fill('skills', '.skills', data.skill_groups.map(group => el('div', { class: 'skill-row glass' }, el('h3', {}, group.title), el('ul', {}, group.items.map(item => el('li', {}, item))))));
    fill('internships', '.timeline', data.experiences.map(experience));
    fill('education', '.timeline', data.education.map(school));
    fill('certificates', '.cert-grid', data.certificates.map(certificate));
    fill('hackathons', '.link-list', data.events.map(eventRow));
    delete root.dataset.content; // Visible first, so the effects below can measure it.
    document.dispatchEvent(new Event('contentchange'));
  }

  /* ---------- Project overview pages: projects/name.html, or project.html?p=name ---------- */
  function section(title, id, content, wide) {
    return content && el('section', { class: wide ? 'case-section case-wide' : 'case-section', 'aria-labelledby': id }, el('h2', { id }, title), content);
  }
  /* "Layer: part = what it does | part" lines. A line starting with # begins another diagram. */
  function diagrams(lines, title) {
    const nodes = [];
    let list;
    const begin = label => { list = el('ol', { class: 'arch', 'aria-label': label }); };
    for (const line of lines) {
      if (line.startsWith('#')) {
        const heading = line.slice(1).trim();
        nodes.push(el('h3', { class: 'case-sub' }, heading));
        begin(heading); nodes.push(list);
        continue;
      }
      if (!list) { begin(`${title} architecture, from top to bottom`); nodes.push(list); }
      const [layer, parts] = split(line);
      list.append(el('li', {}, el('p', { class: 'arch-label' }, layer), el('ul', {}, parts.split('|').filter(part => part.trim()).map(part => {
        const at = part.indexOf(' = ');
        return el('li', {}, el('b', {}, (at < 0 ? part : part.slice(0, at)).trim()), at > 0 && el('span', {}, part.slice(at + 3).trim()));
      }))));
    }
    return nodes;
  }
  const titled = lines => lines.map(line => { const [title, more] = split(line); return el('li', {}, el('h3', {}, title), more && el('p', {}, more)); });
  function showProject(data, target) {
    const slug = document.body.dataset.project || new URLSearchParams(location.search).get('p');
    const at = data.projects.findIndex(item => item.slug === slug);
    if (at < 0) return false;
    const project = data.projects[at], next = data.projects[(at + 1) % data.projects.length];
    const live = safe(project.live_url), github = safe(project.github_url), cover = safe(project.cover_url), less = small(project.cover_url);
    const liveLabel = /\/releases\//.test(live) ? 'Download the app' : /github\.io\//.test(live) ? 'Download page' : 'Live demo';
    const link = (label, url, style) => url && el('a', { class: `btn ${style}`, href: url, ...newTab(url), 'aria-label': `${label}, ${project.title}` }, label, icon());
    const shot = (line, i) => {
      const bar = line.indexOf('|'), url = safe(bar < 0 ? line : line.slice(0, bar)), caption = bar < 0 ? '' : line.slice(bar + 1).trim();
      return url && el('figure', {}, el('a', { href: url, 'data-shot': '' }, el('img', { src: url, alt: caption || `${project.title}, screen ${i + 1}`, loading: 'lazy' })), caption && el('figcaption', {}, caption));
    };
    const groups = project.stack.map(stackGroup);
    const shots = project.gallery.filter(line => !line.startsWith('#'));
    const heading = (project.gallery.find(line => line.startsWith('#')) || '').slice(1).trim();
    const chips = items => el('ul', { class: 'chips' }, items.map(item => el('li', {}, item)));
    const download = live && liveLabel !== 'Live demo';
    document.title = `${project.title} project overview | Navaroj Reddy`;
    text('#shotTitle', project.title);
    target.replaceChildren(
      el('header', { class: 'case-hero' },
        safe(project.logo_url) && el('img', { class: 'proj-logo', src: safe(project.logo_url), alt: '', width: 64, height: 64 }),
        el('h1', {}, project.title),
        el('p', { class: 'section-intro' }, project.subtitle || project.meta),
        (live || github) && el('div', { class: 'hero-actions' }, link(liveLabel, live, 'btn-primary'), link('GitHub repository', github, live ? 'btn-quiet' : 'btn-primary')),
        project.facts.length > 0 && el('dl', { class: 'case-facts' }, project.facts.map(line => { const [name, value] = split(line); return el('div', {}, el('dt', {}, name), el('dd', {}, value)); })),
        cover && el('a', { class: 'case-cover', href: cover, 'data-shot': '' }, el('img', { src: cover, srcset: less && `${less} 720w, ${cover} 1280w`, sizes: less && '(max-width: 1160px) calc(100vw - 40px), 1160px', alt: project.cover_alt || `${project.title} preview`, fetchpriority: 'high' }))),
      ...[
        section('Overview', 'overview', project.overview.length > 0 && el('div', { class: 'case-copy' }, project.overview.map(line => el('p', {}, rich(line))))),
        section('Architecture', 'architecture', project.architecture.length > 0 && el('div', {}, project.architecture_intro && el('p', { class: 'case-lead' }, project.architecture_intro), diagrams(project.architecture, project.title))),
        section('Workflow', 'workflow', project.workflow.length > 0 && el('ol', { class: 'steps' }, titled(project.workflow))),
        section('Key details', 'details', project.details.length > 0 && el('ul', { class: 'case-feats' }, titled(project.details))),
        section('Tech stack', 'stack', groups.length > 0 && (groups.every(([name]) => !name)
          ? chips(groups.flatMap(([, items]) => items))
          : el('dl', { class: 'case-stack' }, groups.map(([name, items]) => el('div', {}, el('dt', {}, name || 'Other'), el('dd', {}, chips(items))))))),
        section(heading || 'Screens', 'screens', shots.length > 0 && el('div', { class: 'case-shots' }, shots.map(shot)), true),
        github && el('section', { class: 'case-end glass', 'aria-labelledby': 'code' }, el('h2', { id: 'code' }, 'See how it\u2019s built'), el('p', {}, 'The full source code is on GitHub.'),
          el('div', { class: 'hero-actions' }, download ? [link(liveLabel, live, 'btn-primary'), link('GitHub repository', github, 'btn-quiet')] : [link('GitHub repository', github, 'btn-primary'), link(liveLabel, live, 'btn-quiet')])),
        next !== project && el('a', { class: 'case-next', href: safe(next.page_url) || `${base}project.html?p=${encodeURIComponent(next.slug)}` }, el('span', {}, 'Next project'), el('b', {}, next.title))
      ].filter(Boolean));
    return true;
  }

  /* ---------- Loading: the last copy at once, then the current one ---------- */
  const page = document.getElementById('projectPage') || (document.body.dataset.project && document.getElementById('main'));
  let shown = '';
  function show(raw) {
    if (raw === shown) return;
    const waited = Boolean(root.dataset.content);
    const data = JSON.parse(raw);
    if (!data || !data.profile) return;
    if (page) { if (!showProject(data, page)) return; } else showHome(data);
    shown = raw;
    if (waited) {
      delete root.dataset.content;
      /* The sections were hidden when the browser looked for the one in the address. */
      const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
    }
  }
  function failed() {
    if (shown) return;
    root.dataset.content = 'missing';
    if (page) page.replaceChildren(el('div', { class: 'case-missing' },
      el('h1', {}, 'Project overview unavailable.'),
      el('p', { class: 'section-intro' }, 'This project does not exist, or it could not be loaded right now.'),
      el('a', { class: 'btn btn-quiet', href: `${base}index.html#projects` }, 'Back to projects')));
  }
  document.getElementById('tryAgain')?.addEventListener('click', () => location.reload());
  try { const saved = localStorage.getItem(CACHE); if (saved) show(saved); } catch { try { localStorage.removeItem(CACHE); } catch { /* storage is blocked */ } }
  window.siteContent
    .then(raw => { show(raw); if (shown === raw) try { localStorage.setItem(CACHE, raw); } catch { /* storage is blocked */ } failed(); })
    .catch(failed);
})();
