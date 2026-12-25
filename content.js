/* Shows the content saved in the admin page. The pages already hold a full copy,
   so if the database is empty, slow or offline, visitors still see everything. */
(() => {
  const db = window.SITE_DB;
  if (!db || !db.url || !db.key) return;
  const CACHE = 'pnr_content_1';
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
  const button = (label, url, style, name) => url && el('a', { class: `btn ${style} btn-small`, href: url, target: '_blank', rel: 'noreferrer', 'aria-label': `${label}, ${name}` }, label, icon());
  const paragraphs = list => (list || []).map(text => el('p', {}, text));
  /* "Name: text" lines become a title and a description. */
  function split(line) {
    const at = line.indexOf(':');
    return at < 0 ? [line.trim(), ''] : [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }

  /* ---------- Home page ---------- */
  const NUMBERS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  const two = number => String(number).padStart(2, '0');
  const $ = selector => document.querySelector(selector);
  const text = (selector, value) => { const node = $(selector); if (node && value) node.textContent = value; };

  function projectCard(project, lead) {
    const page = safe(project.page_url) || `${base}project.html?p=${encodeURIComponent(project.slug)}`;
    const cover = safe(project.cover_url);
    const small = /^src\/assets\/project-covers\/[\w-]+\.webp$/.test(project.cover_url) && project.cover_url.replace('.webp', '-720.webp');
    const wide = lead ? '1160px' : '766px';
    return el('article', { class: lead ? 'project-card neuro' : 'project-card', data: { category: project.categories.join(' ') } },
      el('div', { class: 'project-inner' },
        el('a', { class: 'project-visual', href: page, tabindex: '-1', 'aria-hidden': 'true' },
          cover && el('img', { src: cover, srcset: small && `${small} 720w, ${cover} 1280w`, sizes: small && `(max-width: ${lead ? 1160 : 860}px) calc(100vw - 40px), ${wide}`, alt: '', loading: 'lazy' })),
        el('div', { class: 'project-body glass' },
          el('div', { class: 'project-head' },
            safe(project.logo_url) && el('img', { class: 'proj-logo', src: safe(project.logo_url), alt: '', width: 52, height: 52, loading: 'lazy' }),
            el('div', {}, el('h3', {}, el('a', { href: page }, project.title)), el('p', { class: 'meta' }, project.meta))),
          el('div', { class: 'project-links' },
            el('a', { class: 'btn btn-primary btn-small', href: page, 'aria-label': `Full case study, ${project.title}` }, 'Full case study'),
            button('Live demo', safe(project.live_url), 'btn-quiet', project.title),
            button('GitHub', safe(project.github_url), 'btn-quiet', project.title)))));
  }

  const timelineItem = (period, title, under, extra, score) => el('li', { class: 'timeline-item glass' },
    el('p', { class: 'meta' }, period),
    el('div', {}, el('h3', {}, title), under, extra),
    score);

  function experience(item) {
    const points = item.points.map(point => el('li', {}, point));
    const link = safe(item.link_url);
    if (link && points.length) {
      const own = /\.(webp|png|jpe?g)$/i.test(link);
      points[points.length - 1].append(' ', el('a', own ? { href: link, 'data-cert': 'auto', 'data-title': item.title } : { href: link }, item.link_label || 'Read more'));
    }
    return timelineItem(item.period, item.title, item.organization && el('p', { class: 'meta' }, item.organization), points.length > 0 && el('ul', {}, points));
  }

  const certificate = item => el('article', { class: item.badge_url ? 'cert has-badge glass' : 'cert glass' },
    safe(item.badge_url) && el('img', { class: 'cert-badge', src: safe(item.badge_url), alt: '', width: 64, height: 64, loading: 'lazy' }),
    el('h3', {}, item.title), el('p', { class: 'meta' }, item.meta), el('p', {}, item.description),
    safe(item.image_url) && el('p', {}, el('a', { 'data-cert': 'auto', 'data-second': safe(item.second_image_url), class: 'text-link', href: safe(item.image_url), 'aria-label': `View Certificate, ${item.title}` }, 'View Certificate', icon())));

  function eventRow(item) {
    const inside = [el('b', {}, item.title), el('span', {}, item.description)];
    const image = safe(item.image_url);
    return el('li', {}, image ? el('a', { class: 'glass', 'data-cert': 'auto', href: image }, inside, icon()) : el('div', { class: 'glass' }, inside));
  }

  /* An emptied list hides its section and the links to it. */
  function fill(id, container, items) {
    const section = document.getElementById(id);
    section.hidden = items.length === 0;
    document.querySelectorAll(`.nav-links a[href="#${id}"], .section-index a[href="#${id}"]`).forEach(link => { (link.closest('li') || link).hidden = section.hidden; });
    section.querySelector(container).replaceChildren(...items);
  }

  function showHome(data) {
    const me = data.profile, count = data.projects.length;
    $('.hero-tagline').replaceChildren(me.tagline, ' ', el('span', {}, me.tagline_more));
    text('.subtitle', me.hero_text);
    const copy = $('.about-copy'), hello = copy.querySelector('.text-link');
    if (me.about.length) copy.replaceChildren(...paragraphs(me.about), hello);
    const facts = document.querySelectorAll('.about-facts strong');
    [two(count), me.cgpa, me.graduation].forEach((value, i) => { if (value && facts[i]) facts[i].textContent = value; });
    text('#projects .section-intro', me.projects_intro);
    text('.contact-email', me.email);
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => { link.href = `mailto:${me.email}`; });
    const [github, linkedin] = document.querySelectorAll('.contact-socials a');
    if (safe(me.github_url)) github.href = safe(me.github_url);
    if (safe(me.linkedin_url)) linkedin.href = safe(me.linkedin_url);
    /* An uploaded resume opens as a PDF. Without one, the popup in the page is used. */
    if (safe(me.resume_url)) document.querySelectorAll('[data-sheet]').forEach(link => {
      link.href = safe(me.resume_url); link.target = '_blank'; link.rel = 'noopener';
      delete link.dataset.cert; delete link.dataset.sheet;
    });

    fill('projects', '.project-grid', data.projects.map((project, i) => projectCard(project, i === 0)));
    if (count) $('#projects h2').firstChild.textContent = `${NUMBERS[count] || count} ${count === 1 ? 'build' : 'builds'},`;
    text('[data-filter="all"] span', two(count));
    fill('skills', '.skills', data.skill_groups.map(group => el('div', { class: 'skill-row glass' }, el('h3', {}, group.title), el('ul', { class: 'chips' }, group.items.map(item => el('li', {}, item))))));
    fill('internships', '.timeline', data.experiences.map(experience));
    fill('education', '.timeline', data.education.map(item => timelineItem(item.period, item.title, item.course && el('p', {}, item.course), null,
      item.score && el('p', { class: 'score' }, el('strong', {}, item.score), el('span', {}, item.score_label)))));
    fill('certificates', '.cert-grid', data.certificates.map(certificate));
    fill('hackathons', '.link-list', data.events.map(eventRow));
    document.dispatchEvent(new Event('contentchange'));
  }

  /* ---------- Project page: project.html?p=name ---------- */
  function section(title, id, content, wide) {
    return content && el('section', { class: wide ? 'case-section case-wide' : 'case-section', 'aria-labelledby': id }, el('h2', { id }, title), content);
  }
  function showProject(data, target) {
    const slug = new URLSearchParams(location.search).get('p');
    const project = data.projects.find(item => item.slug === slug);
    if (!project) return false;
    const live = safe(project.live_url), github = safe(project.github_url), cover = safe(project.cover_url);
    const link = (label, url, style) => url && el('a', { class: `btn ${style}`, href: url, target: '_blank', rel: 'noreferrer' }, label, icon());
    const picture = (url, caption) => el('a', { href: url, 'data-shot': '' }, el('img', { src: url, alt: caption, loading: 'lazy' }));
    document.title = `${project.title} | Navaroj Reddy`;
    text('#shotTitle', project.title);
    target.replaceChildren(
      el('header', { class: 'case-hero' },
        safe(project.logo_url) && el('img', { class: 'proj-logo', src: safe(project.logo_url), alt: '', width: 64, height: 64 }),
        el('h1', {}, project.title),
        el('p', { class: 'section-intro' }, project.subtitle || project.meta),
        (live || github) && el('div', { class: 'hero-actions' }, link('Live demo', live, 'btn-primary'), link('GitHub repository', github, live ? 'btn-quiet' : 'btn-primary')),
        cover && el('a', { class: 'case-cover', href: cover, 'data-shot': '' }, el('img', { src: cover, alt: `${project.title} preview` }))),
      ...[
        section('Overview', 'overview', project.overview.length > 0 && el('div', { class: 'case-copy' }, paragraphs(project.overview))),
        section('Workflow', 'workflow', project.workflow.length > 0 && el('ol', { class: 'steps' }, project.workflow.map(line => { const [title, more] = split(line); return el('li', {}, el('h3', {}, title), more && el('p', {}, more)); }))),
        section('Key details', 'details', project.details.length > 0 && el('ul', { class: 'case-feats' }, project.details.map(line => { const [title, more] = split(line); return el('li', {}, el('h3', {}, title), more && el('p', {}, more)); }))),
        section('Tech stack', 'stack', project.stack.length > 0 && el('ul', { class: 'chips' }, project.stack.map(item => el('li', {}, item)))),
        section('Screens', 'screens', project.gallery.length > 0 && el('div', { class: 'case-shots' }, project.gallery.map((url, i) => safe(url) && el('figure', {}, picture(safe(url), `${project.title}, screen ${i + 1}`)))), true)
      ].filter(Boolean));
    return true;
  }

  /* ---------- Loading: the last copy at once, then the current one ---------- */
  const page = document.getElementById('projectPage');
  let shown = '';
  function show(raw) {
    if (raw === shown) return;
    const data = JSON.parse(raw);
    if (!data || !data.profile) return;
    if (page) { if (!showProject(data, page)) return; } else showHome(data);
    shown = raw;
  }
  const failed = () => { if (page && !shown) page.querySelector('[role="status"]').textContent = 'This project could not be loaded. Go back to all projects.'; };
  try { const saved = localStorage.getItem(CACHE); if (saved) show(saved); } catch { try { localStorage.removeItem(CACHE); } catch { /* storage is blocked */ } }
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 8000);
  fetch(`${db.url}/rest/v1/rpc/get_portfolio`, { headers: { apikey: db.key }, signal: stop.signal })
    .then(response => { if (!response.ok) throw new Error(response.status); return response.text(); })
    .then(raw => { show(raw); if (shown === raw) try { localStorage.setItem(CACHE, raw); } catch { /* storage is blocked */ } failed(); })
    .catch(failed)
    .finally(() => clearTimeout(timer));
})();
