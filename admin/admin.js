/* Private admin page. What a signed-in person may do is decided by the database
   rules in supabase/setup.sql, not by this file. */
(() => {
  const app = document.getElementById('app');
  const config = window.SITE_DB || {};

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
      else if (name === 'class') node.className = value;
      else if (name in node && typeof value !== 'string') node[name] = value;
      else node.setAttribute(name, value);
    }
    node.append(...children.flat().filter(child => child !== null && child !== undefined && child !== false));
    return node;
  }
  let toastTimer;
  function toast(text) {
    const box = document.getElementById('toast');
    box.textContent = text; box.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => box.classList.remove('on'), 4000);
  }

  if (!config.url || !config.key) {
    app.replaceChildren(el('div', { class: 'sign-in glass' }, el('h1', {}, 'Database not connected'), el('p', { class: 'hint' }, 'Add your Supabase project address and publishable key to site-config.js. The steps are in supabase/README.md.')));
    return;
  }
  const db = window.supabase.createClient(config.url, config.key);

  /* Every Supabase answer goes through here, so no failure is silent. */
  async function ask(query) {
    const { data, error } = await query;
    if (error) throw new Error(error.message || 'Something went wrong.');
    return data;
  }
  /* A blocked change returns no rows instead of an error. */
  async function change(query) {
    const rows = await ask(query.select('*'));
    if (!rows.length) throw new Error('Nothing was changed. Sign in again and retry.');
    return rows;
  }

  /* ---------- What can be edited ---------- */
  const published = { name: 'published', label: 'Show on the website', type: 'yes' };
  const LISTS = {
    projects: { title: 'Projects', one: 'project', about: row => row.meta, fields: [
      { name: 'title', label: 'Title', need: true },
      { name: 'slug', label: 'Address name', need: true, hint: 'Small letters, numbers and hyphens, for example travel-planner.', pattern: '[a-z0-9]+(-[a-z0-9]+)*' },
      { name: 'meta', label: 'Short details', hint: 'For example: Full-stack · Feb 2026' },
      { name: 'categories', label: 'Filters', type: 'checks', options: { ai: 'AI & machine learning', fullstack: 'Full-stack' } },
      { name: 'cover_url', label: 'Cover image', type: 'image', hint: 'A wide screenshot works best, about 1280 × 800.' },
      { name: 'logo_url', label: 'Logo', type: 'image' },
      { name: 'live_url', label: 'Live demo link' },
      { name: 'github_url', label: 'GitHub link' },
      { name: 'page_url', label: 'Project overview address', hint: 'Leave this empty for new projects. The first eight have their own address, such as projects/shopdesk.html.' },
      { name: 'card_text', label: 'Home page card: description', hint: 'Leave empty to use the one-line summary below.' },
      { name: 'card_tech', label: 'Home page card: tech stack', hint: 'Leave empty to use the first six from the tech stack below.' },
      { name: 'cover_alt', label: 'Cover image description', hint: 'What the image shows, for people who cannot see it.' },
      { name: 'subtitle', label: 'Project overview: one-line summary' },
      { name: 'facts', label: 'Project overview: quick facts', type: 'lines', hint: 'One per line, written as Name: text. For example, Date: Apr 2026' },
      { name: 'overview', label: 'Project overview: main text', type: 'lines', hint: 'One paragraph per line. Put ** on both sides of words to make them bold.' },
      { name: 'architecture_intro', label: 'Project overview: architecture introduction', type: 'long' },
      { name: 'architecture', label: 'Project overview: architecture diagram', type: 'lines', hint: 'One layer per line, from top to bottom, written as Layer: Part = what it does | Part = what it does. A line starting with # begins a second diagram with that heading.' },
      { name: 'workflow', label: 'Project overview: workflow', type: 'lines', hint: 'One step per line, written as Title: description.' },
      { name: 'details', label: 'Project overview: key details', type: 'lines', hint: 'One per line, written as Title: description.' },
      { name: 'stack', label: 'Project overview: tech stack', type: 'lines', hint: 'One group per line, written as Frontend: React, TypeScript. Or one technology per line.' },
      { name: 'gallery', label: 'Project overview: screenshots', type: 'images', hint: 'One per line. To add a caption, type | and the caption after the address. A line starting with # replaces the heading Screens.' }, published] },
    skill_groups: { title: 'Skills', one: 'skill group', about: row => row.items.join(', '), fields: [
      { name: 'title', label: 'Group name', need: true }, { name: 'items', label: 'Skills', type: 'lines', hint: 'One per line.' }, published] },
    experiences: { title: 'Experience', one: 'experience', about: row => row.period, fields: [
      { name: 'title', label: 'Role', need: true }, { name: 'organization', label: 'Company or type of work' }, { name: 'period', label: 'Dates' },
      { name: 'points', label: 'What you did', type: 'lines', hint: 'One point per line.' },
      { name: 'link_url', label: 'Link after the last point' }, { name: 'link_label', label: 'Link text' }, published] },
    education: { title: 'Education', one: 'education entry', about: row => row.period, fields: [
      { name: 'title', label: 'School or college', need: true }, { name: 'course', label: 'Course' }, { name: 'period', label: 'Years' },
      { name: 'score', label: 'Score' }, { name: 'score_label', label: 'Score type', hint: 'For example: CGPA' }, published] },
    certificates: { title: 'Certificates', one: 'certificate', about: row => row.meta, fields: [
      { name: 'title', label: 'Title', need: true }, { name: 'meta', label: 'Date and issuer' }, { name: 'description', label: 'Description', type: 'long' },
      { name: 'image_url', label: 'Certificate image', type: 'image' }, { name: 'second_image_url', label: 'Second page', type: 'image' }, { name: 'badge_url', label: 'Badge', type: 'image' }, published] },
    events: { title: 'Hackathons', one: 'hackathon or workshop', about: row => row.description, fields: [
      { name: 'title', label: 'Title', need: true }, { name: 'description', label: 'Description' }, { name: 'image_url', label: 'Certificate image', type: 'image' }, published] }
  };
  const PROFILE = [
    { name: 'tagline', label: 'Headline', need: true }, { name: 'tagline_more', label: 'Headline, second sentence' },
    { name: 'hero_text', label: 'Introduction', type: 'long', need: true }, { name: 'about', label: 'About me', type: 'lines', hint: 'One paragraph per line.' },
    { name: 'projects_intro', label: 'Text above the projects', type: 'long' }, { name: 'cgpa', label: 'Current CGPA' }, { name: 'graduation', label: 'Graduation year' },
    { name: 'email', label: 'Public email', need: true }, { name: 'github_url', label: 'GitHub link' }, { name: 'linkedin_url', label: 'LinkedIn link' },
    { name: 'resume_url', label: 'Resume PDF', type: 'pdf', hint: 'Leave empty to keep the resume popup with both versions. An uploaded PDF replaces that popup and opens in a new tab.' }
  ];

  /* ---------- Forms ---------- */
  let dirty = false;
  addEventListener('beforeunload', event => { if (dirty) event.preventDefault(); });
  const mayLeave = () => !dirty || confirm('Leave without saving your changes?');

  /* Large screenshots are made smaller and saved as WebP before uploading. */
  async function shrink(file) {
    if (!/^image\/(png|jpeg)$/.test(file.type)) return file;
    const picture = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height));
    const canvas = el('canvas', { width: Math.round(picture.width * scale), height: Math.round(picture.height * scale) });
    canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(done => canvas.toBlob(done, 'image/webp', .86));
    return blob && blob.type === 'image/webp' && blob.size < file.size ? new File([blob], file.name.replace(/\.\w+$/, '.webp'), { type: 'image/webp' }) : file;
  }
  async function upload(original) {
    const file = await shrink(original);
    if (file.size > 8 * 1024 * 1024) throw new Error('That file is over 8 MB. Choose a smaller one.');
    const clean = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+/, '').slice(-60);
    const path = `${crypto.randomUUID().slice(0, 8)}-${clean}`;
    await ask(db.storage.from('media').upload(path, file, { contentType: file.type, cacheControl: '31536000' }));
    return db.storage.from('media').getPublicUrl(path).data.publicUrl;
  }
  const preview = url => /^https?:/i.test(url) ? url : '../' + url;

  /* Each field returns its row on the page and a function that reads its value. */
  function field(spec, value) {
    const id = 'f-' + spec.name, hint = spec.hint && el('p', { class: 'hint', id: id + '-hint' }, spec.hint);
    const common = { id, name: spec.name, required: Boolean(spec.need), 'aria-describedby': hint ? id + '-hint' : undefined };
    const label = el('label', { for: id }, spec.label);
    const wrap = (...inside) => el('div', { class: 'field' }, ...inside, hint);

    if (spec.type === 'yes') {
      const box = el('input', { type: 'checkbox', id, checked: Boolean(value) });
      return { node: el('div', { class: 'field checks' }, el('label', {}, box, spec.label)), read: () => box.checked };
    }
    if (spec.type === 'checks') {
      const boxes = Object.entries(spec.options).map(([key, name]) => [key, el('input', { type: 'checkbox', checked: (value || []).includes(key) }), name]);
      return { node: wrap(el('span', { class: 'label' }, spec.label), el('div', { class: 'checks' }, boxes.map(([, box, name]) => el('label', {}, box, name)))), read: () => boxes.filter(([, box]) => box.checked).map(([key]) => key) };
    }
    const many = spec.type === 'images', files = many || spec.type === 'image' || spec.type === 'pdf';
    const long = many || spec.type === 'lines' || spec.type === 'long';
    const text = Array.isArray(value) ? value.join('\n') : value || '';
    const input = long ? el('textarea', { ...common, rows: spec.type === 'long' ? 4 : Math.min(14, Math.max(5, text.split('\n').length + 2)) }) : el('input', { ...common, type: 'text', pattern: spec.pattern });
    input.value = text;
    const lines = () => input.value.split('\n').map(line => line.trim()).filter(Boolean);
    const read = () => many || spec.type === 'lines' ? lines() : input.value.trim();
    if (!files) return { node: wrap(label, input), read };

    const image = spec.type === 'image' && el('img', { alt: '' });
    const paint = () => { if (image) { image.hidden = !input.value.trim(); if (!image.hidden) image.src = preview(input.value.trim()); } };
    const picker = el('input', { type: 'file', 'aria-label': `Upload: ${spec.label}`, accept: spec.type === 'pdf' ? 'application/pdf' : 'image/png,image/jpeg,image/webp', multiple: many });
    picker.addEventListener('change', async () => {
      picker.disabled = true; toast('Uploading...');
      try {
        for (const file of picker.files) { const url = await upload(file); input.value = many ? [...lines(), url].join('\n') : url; }
        dirty = true; paint(); toast('Uploaded. Save to use it.');
      } catch (error) { toast(error.message); }
      picker.value = ''; picker.disabled = false;
    });
    input.addEventListener('change', paint); paint();
    return { node: wrap(label, input, el('div', { class: 'upload' }, image, picker)), read };
  }

  function form(specs, row, save, cancel) {
    const fields = specs.map(spec => [spec.name, field(spec, row[spec.name])]);
    const problem = el('p', { class: 'error', role: 'alert' });
    const submit = el('button', { class: 'btn btn-primary', type: 'submit' }, 'Save');
    dirty = false;
    return el('form', {
      oninput: () => { dirty = true; },
      onsubmit: async event => {
        event.preventDefault();
        submit.disabled = true; problem.textContent = '';
        try {
          await save(Object.fromEntries(fields.map(([name, item]) => [name, item.read()])));
          dirty = false; toast('Saved. The website shows it on the next visit.');
          if (cancel) await cancel();
        } catch (error) { problem.textContent = /duplicate key/.test(error.message) ? 'Another project already uses that address name.' : error.message; }
        submit.disabled = false;
      }
    }, fields.map(([, item]) => item.node), problem, el('div', { class: 'form-actions' }, submit, cancel && el('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { if (mayLeave()) { dirty = false; cancel(); } } }, 'Cancel')));
  }

  /* ---------- Screens ---------- */
  let pane, tabs, badge;
  const head = (title, ...tools) => el('div', { class: 'pane-head' }, el('h2', { tabIndex: -1 }, title), ...tools);
  function draw(...nodes) { pane.replaceChildren(...nodes); pane.querySelector('h2')?.focus({ preventScroll: true }); }
  /* Runs an action from a button and reports what went wrong, if anything. */
  const act = work => async event => {
    const button = event.currentTarget; button.disabled = true;
    try { await work(); } catch (error) { toast(error.message); }
    button.disabled = false;
  };

  async function showProfile() {
    const row = await ask(db.from('profile').select('*').eq('id', 1).maybeSingle()) || {};
    draw(head('Profile'), form(PROFILE, row, values => change(db.from('profile').upsert({ id: 1, ...values }))));
  }

  async function showList(table) {
    const list = LISTS[table];
    const rows = await ask(db.from(table).select('*').order('position').order('id'));
    const again = () => showList(table);
    const edit = row => {
      draw(head(row.id ? `Edit ${row.title}` : `New ${list.one}`), form(list.fields, row, values => row.id
        ? change(db.from(table).update(values).eq('id', row.id))
        : change(db.from(table).insert({ ...values, position: Math.max(0, ...rows.map(other => other.position)) + 1 })), again));
      scrollTo({ top: 0 });
    };
    const move = async (index, step) => {
      const order = [...rows]; order.splice(index + step, 0, ...order.splice(index, 1));
      for (const [position, row] of order.entries()) if (row.position !== position + 1) await change(db.from(table).update({ position: position + 1 }).eq('id', row.id));
      await again();
    };
    draw(head(list.title, el('button', { class: 'btn btn-primary btn-small', onclick: () => edit({ published: true }) }, `Add ${list.one}`)),
      el('ul', { class: 'rows' }, rows.map((row, i) => el('li', {},
        el('div', {}, el('b', {}, row.title), !row.published && el('span', { class: 'tag' }, 'Hidden'), el('span', { class: 'hint' }, list.about(row))),
        el('div', { class: 'tools' },
          el('button', { class: 'icon-btn', 'aria-label': `Move ${row.title} up`, disabled: i === 0, onclick: act(() => move(i, -1)) }, '↑'),
          el('button', { class: 'icon-btn', 'aria-label': `Move ${row.title} down`, disabled: i === rows.length - 1, onclick: act(() => move(i, 1)) }, '↓'),
          el('button', { class: 'btn btn-quiet btn-small', 'aria-label': `Edit ${row.title}`, onclick: () => edit(row) }, 'Edit'),
          el('button', { class: 'btn btn-quiet btn-small', 'aria-label': `${row.published ? 'Hide' : 'Show'} ${row.title}`, onclick: act(async () => { await change(db.from(table).update({ published: !row.published }).eq('id', row.id)); await again(); }) }, row.published ? 'Hide' : 'Show'),
          el('button', { class: 'btn btn-danger btn-small', 'aria-label': `Delete ${row.title}`, onclick: act(async () => {
            if (!confirm(`Delete "${row.title}"? This cannot be undone. Use Hide to keep it off the website instead.`)) return;
            await change(db.from(table).delete().eq('id', row.id)); toast('Deleted.'); await again();
          }) }, 'Delete')))),
      rows.length === 0 && el('li', {}, el('span', { class: 'hint' }, 'Nothing here yet. This section is hidden on the website.'))));
  }

  async function countUnread() {
    const { count, error } = await db.from('messages').select('id', { count: 'exact', head: true }).eq('is_read', false);
    badge.textContent = count || ''; badge.hidden = Boolean(error) || !count;
  }
  async function showMessages() {
    const rows = await ask(db.from('messages').select('*').order('created_at', { ascending: false }).limit(200));
    draw(head('Messages'), el('ul', { class: 'rows' }, rows.map(row => el('li', { class: row.is_read ? '' : 'unread' },
      el('div', {}, el('b', {}, row.subject), el('span', { class: 'hint' }, `${row.name}, ${row.email}, ${new Date(row.created_at).toLocaleString()}`)),
      el('div', { class: 'tools' },
        el('a', { class: 'btn btn-quiet btn-small', href: `mailto:${encodeURIComponent(row.email)}?subject=${encodeURIComponent('Re: ' + row.subject)}` }, 'Reply'),
        el('button', { class: 'btn btn-quiet btn-small', onclick: act(async () => { await change(db.from('messages').update({ is_read: !row.is_read }).eq('id', row.id)); await showMessages(); }) }, row.is_read ? 'Mark unread' : 'Mark read'),
        el('button', { class: 'btn btn-danger btn-small', 'aria-label': `Delete message: ${row.subject}`, onclick: act(async () => {
          if (!confirm('Delete this message? This cannot be undone.')) return;
          await change(db.from('messages').delete().eq('id', row.id)); toast('Deleted.'); await showMessages();
        }) }, 'Delete')),
      el('p', { class: 'message-text' }, row.message))),
    rows.length === 0 && el('li', {}, el('span', { class: 'hint' }, 'No messages yet.'))));
    await countUnread();
  }

  /* The current password is checked first, so an admin page left open is not enough to change it. */
  async function showPassword() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) return showSignIn('You were signed out. Sign in again.');
    const email = session.user.email;
    const secret = (id, name, use) => {
      const input = el('input', { id, type: 'password', autocomplete: use, required: true, 'aria-describedby': id === 'pw-new' ? 'pw-hint' : undefined });
      return [input, el('div', { class: 'field' }, el('label', { for: id }, name), input, id === 'pw-new' && el('p', { class: 'hint', id: 'pw-hint' }, 'At least 8 characters. Use one that you have not used anywhere else.'))];
    };
    const [now, nowRow] = secret('pw-now', 'Current password', 'current-password');
    const [next, nextRow] = secret('pw-new', 'New password', 'new-password');
    const [again, againRow] = secret('pw-again', 'New password again', 'new-password');
    const all = [now, next, again];
    const see = el('input', { type: 'checkbox', onchange: () => all.forEach(input => { input.type = see.checked ? 'text' : 'password'; }) });
    const problem = el('p', { class: 'error', role: 'alert' });
    const submit = el('button', { class: 'btn btn-primary', type: 'submit' }, 'Change password');
    const offline = error => !error.status || error.status >= 500;
    const unsure = 'The database stopped answering, so the password may or may not have changed. Sign out, then see which one works.';
    const stop = (text, input) => { problem.textContent = text; input.focus(); };
    draw(head('Password'), el('form', { class: 'password-form', onsubmit: async event => {
      event.preventDefault(); problem.textContent = '';
      if (next.value.length < 8) return stop('The new password needs at least 8 characters.', next);
      if (next.value !== again.value) return stop('The two new passwords are not the same.', again);
      if (next.value === now.value) return stop('The new password is the same as the current one.', next);
      submit.disabled = true;
      try {
        const check = await db.auth.signInWithPassword({ email, password: now.value });
        if (check.error) return stop(offline(check.error) ? 'The database could not be reached. Your password has not changed.' : /invalid/i.test(check.error.message) ? 'The current password is not right.' : check.error.message, now);
        const { error } = await db.auth.updateUser({ password: next.value, current_password: now.value });
        if (error) return stop(offline(error) ? unsure : error.message, next);
        const others = await db.auth.signOut({ scope: 'others' });
        event.target.reset(); all.forEach(input => { input.type = 'password'; });
        toast(others.error ? 'Password changed. Other devices may still be signed in.' : 'Password changed. Other devices are signed out.');
      } catch { problem.textContent = unsure; }
      finally { submit.disabled = false; }
    } },
      el('p', { class: 'hint' }, `For ${email}. You stay signed in here.`),
      el('input', { type: 'text', autocomplete: 'username', value: email, readOnly: true, hidden: true }),
      nowRow, nextRow, againRow,
      el('div', { class: 'checks' }, el('label', {}, see, 'Show passwords')), submit, problem));
  }

  async function backup() {
    const copy = { saved_at: new Date().toISOString() };
    for (const table of ['profile', ...Object.keys(LISTS)]) copy[table] = await ask(db.from(table).select('*'));
    const link = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json' })), download: `portfolio-backup-${copy.saved_at.slice(0, 10)}.json` });
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    toast('Backup downloaded. It does not include messages or uploaded files.');
  }

  function showAdmin() {
    badge = el('span', { class: 'count', hidden: true });
    pane = el('section', { class: 'pane glass' });
    const screens = [['Profile', showProfile], ...Object.entries(LISTS).map(([table, list]) => [list.title, () => showList(table)]), ['Messages', showMessages], ['Password', showPassword]];
    const open = async i => {
      if (!mayLeave()) return;
      dirty = false;
      [...tabs.children].forEach((tab, n) => n === i ? tab.setAttribute('aria-current', 'page') : tab.removeAttribute('aria-current'));
      try { await screens[i][1](); } catch (error) { draw(head(screens[i][0]), el('p', { class: 'error', role: 'alert' }, error.message)); }
    };
    tabs = el('nav', { class: 'tabs', 'aria-label': 'Sections' }, screens.map(([title], i) => el('button', { type: 'button', onclick: () => open(i) }, title, title === 'Messages' && badge)));
    app.replaceChildren(
      el('header', { class: 'admin-top' }, el('h1', {}, 'Portfolio admin'),
        el('a', { class: 'btn btn-quiet btn-small', href: '../index.html', target: '_blank', rel: 'noopener' }, 'View website'),
        el('button', { class: 'btn btn-quiet btn-small', onclick: act(backup) }, 'Download backup'),
        el('button', { class: 'btn btn-quiet btn-small', onclick: act(async () => { if (mayLeave()) { dirty = false; await db.auth.signOut({ scope: 'local' }); showSignIn(); } }) }, 'Sign out')),
      el('div', { class: 'admin-body' }, tabs, pane));
    open(0); countUnread();
  }

  function showSignIn(note = '') {
    const email = el('input', { id: 'email', type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', required: true });
    const password = el('input', { id: 'password', type: 'password', autocomplete: 'current-password', required: true });
    const problem = el('p', { class: 'error', role: 'alert' }, note);
    const submit = el('button', { class: 'btn btn-primary', type: 'submit' }, 'Sign in');
    app.replaceChildren(el('form', { class: 'sign-in glass', onsubmit: async event => {
      event.preventDefault(); submit.disabled = true; problem.textContent = '';
      /* Accounts are kept by email, so a username from site-config.js is swapped for its email first. */
      const typed = email.value.trim();
      const names = new Map(Object.entries(window.SITE_DB.usernames || {}));
      const { error } = await db.auth.signInWithPassword({ email: names.get(typed.toLowerCase()) || typed, password: password.value });
      password.value = '';
      if (error) problem.textContent = /invalid|validate/i.test(error.message) ? 'That username or email and password do not match.' : error.message;
      else await start();
      submit.disabled = false;
    } }, el('h1', {}, 'Portfolio admin'),
      el('div', { class: 'field' }, el('label', { for: 'email' }, 'Username or email'), email),
      el('div', { class: 'field' }, el('label', { for: 'password' }, 'Password'), password), submit, problem));
  }

  async function start() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) return showSignIn();
    const { data: allowed, error } = await db.rpc('am_i_admin');
    if (error) return showSignIn('The database could not be reached. Check that the project is running, then try again.');
    if (!allowed) { await db.auth.signOut({ scope: 'local' }); return showSignIn('This account is not an admin.'); }
    showAdmin();
  }
  start();
})();
