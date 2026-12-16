// The curl carousel on the Playground (RSP-26): /<lang>/sandbox/curl/?code=<preset>.
// Step 1: a pretend page sends a request, a pretend Chrome DevTools Network panel lists it. Step 2: right-click (or ⋮,
// or Shift+F10) → Copy → Copy as cURL (bash) puts the command on the real clipboard and folds the browser away. Step 3:
// the learner pastes it into a pretend terminal, changes it and runs it; js/curl-emu.js answers. No request leaves
// the page. Texts come from the page (#sbx-texts, written by the build from the locale file), so no language file loads.
import './site.js';
import { PRESETS, CODES, HOST, copyAsCurl, run, printed, answer, parseCurl, WINDOW } from './curl-emu.js';
import { esc, myBrowser } from './util.js';

const T = JSON.parse(document.getElementById('sbx-texts').textContent);
const CARDS = JSON.parse(document.getElementById('sbx-cards').textContent); // code → { name, url } (review 6)
const fmt = (s, ...a) => s.replace(/\{(\d)\}/g, (_, i) => a[i]);
const q = (id) => document.querySelector(`[data-testid="${id}"]`);
const app = q('sbx-app');

const fromAddress = () => {
  const asked = new URLSearchParams(location.search).get('code');
  return CODES.includes(asked) ? asked : '400';
};
// The preset being ridden: set at the start and again when another seat is chosen (review 11: in place, no reload)
let code, P, PT, PG;
const state = { now: 0, tries: new Map() }; // the pretend clock and login counters (429)
let sent = null; // { req, body, res } of the request the pretend page sent
let copied = ''; // the command "Copy as cURL" gave
let typed = []; // commands run, for ↑
let paneTab = 'Headers';
let opener = null; // the element that opened the menu, to give focus back

// The creature card of this code, under the task (and again in the Done message)
const creature = q('sbx-creature-link');

// The presets as a carousel (review 1, 7a): seats in a ring, the current one in the middle, ‹ › go round to the previous and
// next preset, a counter "4 / 11". Swipe scrolls the row. The seats and arrows are real links (every preset keeps its
// address, and without the script the presets stay a wrapped list of links); with the script a click swaps the preset
// in place and the page stays where it is (review 11), the address changes and Back goes to the previous preset.
const nav = q('sbx-presets');
const row = nav.querySelector('ul');
const n = CODES.length;
function turnRing(smooth) {
  const i = CODES.indexOf(code);
  q('sbx-prev').href = `?code=${CODES[(i - 1 + n) % n]}`;
  q('sbx-next').href = `?code=${CODES[(i + 1) % n]}`;
  q('sbx-count').textContent = fmt(T.count, i + 1, n);
  let was = null; // where the new current seat stood on screen before the ring turned
  for (const a of row.querySelectorAll('.sbx-chip')) {
    const on = a.dataset.code === code;
    if (on) was = a.getBoundingClientRect().left;
    a.toggleAttribute('aria-current', on);
    if (on) a.setAttribute('aria-current', 'page');
  }
  // the ring: seats in round order with the current one in the middle, so the row has no empty ends (review 7a)
  const lis = [...row.children].sort(
    (a, b) => CODES.indexOf(a.querySelector('a').dataset.code) - CODES.indexOf(b.querySelector('a').dataset.code),
  );
  const from = (i - Math.floor(n / 2) + n) % n;
  row.append(...lis.slice(from), ...lis.slice(0, from));
  const seat = row.querySelector('[aria-current=page]');
  const r = row.getBoundingClientRect();
  const centre = () => {
    const st = seat.getBoundingClientRect();
    return row.scrollLeft + st.left - r.left - (r.width - st.width) / 2;
  };
  if (smooth && was !== null) {
    // keep the seat where it was for a moment, then ride it to the middle
    row.scrollTo({ left: row.scrollLeft + seat.getBoundingClientRect().left - was, behavior: 'instant' });
    row.scrollTo({ left: centre() });
  } else row.scrollTo({ left: centre(), behavior: 'instant' });
}
q('sbx-prev').hidden = q('sbx-next').hidden = q('sbx-count').hidden = false;
nav.classList.add('sbx-carousel');
// ← → move along the seats (Enter rides the focused one)
row.addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const seats = [...row.querySelectorAll('a')];
  const at = seats.indexOf(document.activeElement);
  seats[(at + step + n) % n].focus();
});
nav.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // a new tab stays a new tab
  const next = new URL(a.href, location.href).searchParams.get('code');
  if (!CODES.includes(next)) return;
  e.preventDefault();
  if (next === code) return;
  history.pushState(null, '', `?code=${next}`);
  ride(next, true);
});
addEventListener('popstate', () => ride(fromAddress(), false));
// ── steps and task ──────────────────────────────────────────────────────────────────────────────────────────────
function setStep(n) {
  for (let i = 1; i <= 3; i++) {
    const li = q(`sbx-step-${i}`);
    li.className = i < n ? 'done' : i === n ? 'now' : '';
    li.toggleAttribute('aria-current', i === n);
    if (i === n) li.setAttribute('aria-current', 'step');
  }
  q('sbx-terminal').classList.toggle('sbx-locked', n < 3);
  q('sbx-terminal').inert = n < 3; // not only faded: no focus, no clicks before step 3 (Copilot C9)
}
function task(title, text) {
  q('sbx-task-title').textContent = title;
  q('sbx-task-text').textContent = text;
}
function fold(shut) {
  const f = q('sbx-fold');
  f.hidden = false;
  q('sbx-window').hidden = shut;
  f.setAttribute('aria-expanded', String(!shut));
  q('sbx-fold-text').textContent = shut ? T.folded : T.unfolded;
  f.querySelector('b').textContent = `${shut ? T.show : T.hide} ${shut ? '▾' : '▴'}`;
}
q('sbx-fold').addEventListener('click', () => fold(!q('sbx-window').hidden));

// ── the pretend page (step 1) ───────────────────────────────────────────────────────────────────────────────────
const field = (id, label, value, type = 'text') =>
  `<label>${esc(label)}<input id="${id}" data-testid="${id}" type="${type}" value="${esc(value)}" autocomplete="off" /></label>`;
const FORMS = {
  add: () => `${field('sbx-f-name', PG.name, 'Teapot')}${field('sbx-f-code', PG.code, '418')}`,
  register: () =>
    `<p>${esc(PG.taken)}</p>${field('sbx-f-email', PG.email, 'kit@zoo.example', 'email')}${field('sbx-f-password', PG.password, 'meow-meow-2026', 'password')}`,
  login: () =>
    `${field('sbx-f-user', PG.user, 'anna')}${field('sbx-f-password', PG.password, 'teapot418', 'password')}`,
  admin: () => `<p>${esc(PG.token)}</p>`,
};
const ADDRESS = {
  add: '/creatures/new',
  list: '/creatures',
  one: '/creatures',
  me: '/me',
  admin: '/admin',
  register: '/signup',
  login: '/login',
  old: '/bookmarks',
};

function drawWindow() {
  const isForm = ['add', 'register', 'login'].includes(P.page);
  const action =
    P.page === 'old'
      ? `<a href="#" class="sbx-go" data-testid="sbx-send">${esc(PG.link)}</a>`
      : `<button class="sbx-go" data-testid="sbx-send" ${isForm ? '' : 'type="button"'}>${esc(PG.send)}</button>`;
  const inner = `${(FORMS[P.page] || (() => ''))()}${action}<p class="sbx-msg" data-testid="sbx-demo-msg" aria-live="polite"></p>`;
  q('sbx-window').innerHTML =
    `<div class="sbx-bar"><span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sbx-url">zoo.example${ADDRESS[P.page]}</span></div>
    <div class="sbx-demo" data-testid="sbx-demo"><h2>${esc(PG.h)}</h2>${isForm ? `<form novalidate>${inner}</form>` : inner}</div>
    ${devtools()}`;
  q('sbx-send').addEventListener('click', (e) => {
    e.preventDefault();
    send();
  });
}

/** What the pretend page sends: the request of the preset with the body from its form. */
function body() {
  const v = (id) => document.getElementById(id)?.value ?? '';
  if (P.page === 'add') {
    const c = v('sbx-f-code').trim();
    return JSON.stringify({ name: v('sbx-f-name').trim(), code: /^\d+$/.test(c) ? Number(c) : c });
  }
  if (P.page === 'register') return JSON.stringify({ email: v('sbx-f-email').trim(), password: v('sbx-f-password') });
  if (P.page === 'login') return JSON.stringify({ user: v('sbx-f-user').trim(), password: v('sbx-f-password') });
  return null;
}

function send() {
  const msg = q('sbx-demo-msg');
  if (P.check) {
    const c = Number(document.getElementById('sbx-f-code').value);
    if (!Number.isInteger(c) || c < 100 || c > 599) {
      msg.className = 'sbx-msg bad';
      msg.textContent = PG.check;
      return;
    }
  }
  const b = body();
  const req = P.req;
  const headers = { accept: req.doc ? 'text/html' : '*/*' };
  if (req.token) headers.authorization = `Bearer ${req.token}`;
  if (b != null) headers['content-type'] = 'application/json';
  const res = answer({ method: req.method, url: HOST + req.path, headers, data: b }, { now: 0, tries: new Map() });
  const hops = req.doc ? [res, answer({ method: 'GET', url: HOST + res.headers.location, headers }, null)] : [res];
  sent = { req, body: b, res, hops, headers };
  msg.className = 'sbx-msg good';
  msg.textContent = PG.sent;
  drawRows();
  setStep(2);
  task(T.step2Title, T.step2);
}

// ── pretend Chrome DevTools ─────────────────────────────────────────────────────────────────────────────────────
const ICON = {
  inspect:
    '<path d="M2 2h9v3M2 2v9h3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 7l7 3-3 1-1 3z"/>',
  device:
    '<rect x="1.5" y="3" width="8" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="6" width="3.5" height="7" rx=".8" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  gear: '<circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" stroke-width="1.4"/>',
  dots: '<circle cx="8" cy="3" r="1.3"/><circle cx="8" cy="8" r="1.3"/><circle cx="8" cy="13" r="1.3"/>',
  close: '<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.4"/>',
  clear:
    '<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.2 11.8l7.6-7.6" stroke="currentColor" stroke-width="1.4"/>',
  filter: '<path d="M2 3h12l-4.5 5.5V13l-3-1.5V8.5z" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  search:
    '<circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 10.5l4 4" stroke="currentColor" stroke-width="1.4"/>',
};
const svg = (k) => `<svg viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>`;
const TYPES = ['All', 'Fetch/XHR', 'Doc', 'CSS', 'JS', 'Font', 'Img', 'Media', 'Manifest', 'WS', 'Wasm', 'Other'];

function devtools() {
  const filterOn = P.req.doc ? 'Doc' : 'Fetch/XHR';
  const tabs = ['Elements', 'Console', 'Sources', 'Network', 'Performance', 'Memory', 'Application']
    .map(
      (t, i) =>
        `<span class="sbx-tab${t === 'Network' ? ' on' : ''}${i > 4 ? ' sbx-wide' : i > 3 ? ' sbx-mid' : ''}">${t}</span>`,
    )
    .join('');
  return `<div class="sbx-dt" data-testid="sbx-devtools">
      <div class="sbx-dt-top" aria-hidden="true">${svg('inspect')}${svg('device')}<span class="sbx-sep"></span>${tabs}<span class="sbx-grow"></span>${svg('gear')}${svg('dots')}${svg('close')}</div>
      <div class="sbx-dt-tools" aria-hidden="true"><span class="sbx-rec"></span>${svg('clear')}<span class="sbx-sep"></span>${svg('filter')}${svg('search')}<span class="sbx-sep"></span><span class="sbx-ck"><i></i>Preserve log</span><span class="sbx-ck sbx-mid"><i></i>Disable cache</span><span class="sbx-mid">No throttling ▾</span></div>
      <div class="sbx-dt-filter" aria-hidden="true"><span class="sbx-fbox">Filter</span><span class="sbx-sep"></span>${TYPES.map((t, i) => `<span class="${t === filterOn ? 'on' : ''}${i > 6 ? ' sbx-wide' : ''}">${t}</span>`).join('')}</div>
      <div class="sbx-dt-body">
        <div class="sbx-dt-table">
          <table class="sbx-reqs">
            <thead><tr><th>Name</th><th>Status</th><th class="sbx-mid">Type</th><th class="sbx-wide">Initiator</th><th class="sbx-mid">Size</th><th class="sbx-mid">Time</th><th class="sbx-wide sbx-wf">Waterfall</th><th><span class="sr-only">${esc(T.more)}</span></th></tr></thead>
            <tbody data-testid="sbx-requests"></tbody>
          </table>
          <p class="sbx-empty" data-testid="sbx-empty">${esc(T.empty)}</p>
        </div>
        <div class="sbx-pane" data-testid="sbx-pane" hidden></div>
      </div>
      <div class="sbx-dt-status" data-testid="sbx-dt-status" aria-hidden="true">0 / 3 requests | 0 B / 41.2 kB transferred | 0 B / 118 kB resources</div>
    </div>`;
}

const sizeOf = (r) => (r.body || '').length + 180;
function rowHtml(r, path, i, kind) {
  const name = path.split('/').filter(Boolean).pop();
  const bad = r.status >= 400 ? ' bad' : '';
  return `<tr class="sbx-req" tabindex="0" data-testid="sbx-request" data-i="${i}" aria-label="${esc(fmt(T.row, name, r.status))}">
      <td><span class="sbx-nm"><span class="sbx-ic"></span>${esc(name)}</span></td><td class="sbx-st${bad}" data-testid="sbx-request-status">${r.status}</td><td class="sbx-mid">${kind}</td><td class="sbx-wide">${i ? `${esc(path)}` : 'app.js:12'}</td><td class="sbx-mid">${sizeOf(r)} B</td><td class="sbx-mid">${58 + i * 7} ms</td>
      <td class="sbx-wide sbx-wf"><span class="sbx-bar2" style="margin-left:${18 + i * 30}%"><i class="w"></i><i class="t"></i><i class="c"></i></span></td>
      <td><button class="sbx-more" type="button" aria-haspopup="menu" aria-label="${esc(T.more)}" data-testid="sbx-request-more">⋮</button></td></tr>`;
}
function drawRows() {
  const tb = q('sbx-requests');
  const paths = [P.req.path, sent.res.headers.location].filter(Boolean);
  tb.innerHTML = sent.hops.map((r, i) => rowHtml(r, paths[i], i, P.req.doc ? 'document' : 'fetch')).join('');
  q('sbx-empty').hidden = true;
  const total = sent.hops.reduce((n, r) => n + sizeOf(r), 0);
  q('sbx-dt-status').textContent =
    `${sent.hops.length} / ${sent.hops.length + 3} requests | ${total} B / 41.4 kB transferred | Finish: ${72 + sent.hops.length * 9} ms`;
  for (const row of tb.querySelectorAll('tr')) {
    row.addEventListener('click', (e) => {
      if (!e.target.closest('.sbx-more')) showPane(row);
    });
    row.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      openMenu(row, e.clientX, e.clientY);
    });
    row.addEventListener('keydown', (e) => {
      if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
        e.preventDefault();
        const b = row.getBoundingClientRect();
        openMenu(row, b.left + 40, b.bottom);
      } else if (e.key === 'Enter' && e.target === row) showPane(row); // not Enter on its ⋮ (Copilot C10)
    });
    row.querySelector('.sbx-more').addEventListener('click', (e) => {
      const b = e.currentTarget.getBoundingClientRect();
      openMenu(row, b.left - 160, b.bottom);
    });
  }
}

/** The request pane: Headers (General, Response, Request), Payload, Preview, Response, Initiator, Timing. */
function showPane(row) {
  const i = Number(row.dataset.i);
  const r = sent.hops[i];
  const path = i ? sent.res.headers.location : P.req.path;
  for (const tr of q('sbx-requests').querySelectorAll('tr')) tr.classList.toggle('sel', tr === row);
  const pane = q('sbx-pane');
  pane.hidden = false;
  const tabs = ['Headers', ...(sent.body && !i ? ['Payload'] : []), 'Preview', 'Response', 'Initiator', 'Timing'];
  if (!tabs.includes(paneTab)) paneTab = 'Headers';
  const kv = (pairs) => `<dl class="sbx-kv">${pairs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const dot = `<span class="sbx-dot${r.status >= 400 ? ' bad' : ''}"></span>`;
  const reqHeaders = [
    [':authority', 'zoo.example'],
    [':method', i ? 'GET' : P.req.method],
    [':path', path],
    ...Object.entries(sent.headers),
  ];
  let inner = '';
  if (paneTab === 'Headers')
    inner = `<div class="sbx-sec"><h3>▾ General</h3>${kv([
      ['Request URL', esc(HOST + path)],
      ['Request Method', i ? 'GET' : P.req.method],
      ['Status Code', `${dot}${r.status} ${esc(r.text)}`],
      ['Remote Address', '203.0.113.7:443'],
      ['Referrer Policy', 'strict-origin-when-cross-origin'],
    ])}</div><div class="sbx-sec"><h3>▾ Response Headers</h3>${kv(Object.entries(r.headers).map(([k, v]) => [k, esc(v)]))}</div><div class="sbx-sec"><h3>▾ Request Headers</h3>${kv(reqHeaders.map(([k, v]) => [k, esc(v)]))}</div>`;
  if (paneTab === 'Payload') {
    let o = {};
    try {
      o = JSON.parse(sent.body);
    } catch {
      /* the form always sends JSON */
    }
    inner = `<div class="sbx-sec"><h3>▾ Request Payload <span class="sbx-soft">view source</span></h3>${kv(Object.entries(o).map(([k, v]) => [`${k}:`, esc(JSON.stringify(v))]))}</div>`;
  }
  if (paneTab === 'Preview' || paneTab === 'Response') {
    let text = r.body;
    if (paneTab === 'Preview' && r.headers['content-type']?.includes('json'))
      text = JSON.stringify(JSON.parse(r.body), null, 2);
    inner = `<pre>${esc(text || 'This request has no response data available.')}</pre>`;
  }
  if (paneTab === 'Initiator')
    inner = '<pre>Request call stack\n  send          @ app.js:12\n  (anonymous)   @ app.js:31</pre>';
  if (paneTab === 'Timing')
    inner =
      '<pre>Queueing                      0.4 ms\nWaiting for server response  58.0 ms\nContent Download              1.2 ms</pre>';
  pane.innerHTML = `<p class="sbx-next">${esc(T.next)}</p>
    <div class="sbx-pane-tabs"><button type="button" class="sbx-x" aria-label="${esc(T.closePane)}">${svg('close')}</button><div class="sbx-pane-tablist" role="tablist">${tabs
      .map(
        (t) =>
          `<button type="button" role="tab" id="sbx-pane-tab-${t}" aria-controls="sbx-pane-body" data-testid="sbx-pane-tab" aria-selected="${t === paneTab}" tabindex="${t === paneTab ? 0 : -1}">${t}</button>`,
      )
      .join(
        '',
      )}</div></div><div class="sbx-pane-body" id="sbx-pane-body" data-testid="sbx-pane-body" role="tabpanel" aria-labelledby="sbx-pane-tab-${paneTab}">${inner}</div>`;
  // the close button stands outside the tablist; the tabs move with ← → Home End like the browser tabs (Copilot C2)
  const paneTabs = [...pane.querySelectorAll('[role=tab]')];
  const pick = (b) => {
    paneTab = b.textContent;
    showPane(row);
    pane.querySelector('[aria-selected=true]').focus();
  };
  paneTabs.forEach((b, k) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', (e) => {
      const next = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: paneTabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      pick(paneTabs[(next + paneTabs.length) % paneTabs.length]);
    });
  });
  pane.querySelector('.sbx-x').addEventListener('click', () => {
    pane.hidden = true;
    row.focus();
  });
}

// ── the right-click menu, as in Chrome ──────────────────────────────────────────────────────────────────────────
const MAIN = [
  'Open in Sources panel',
  'Open in new tab',
  '-',
  'Clear browser cache',
  'Clear browser cookies',
  '-',
  ['Copy', 'copy'],
  '-',
  'Block request URL',
  'Block request domain',
  '-',
  ['Sort By', 'x'],
  ['Header Options', 'x'],
  '-',
  'Save all as HAR with content',
];
const COPY = [
  ['Copy URL', 'url'],
  ['Copy as cURL (cmd)', 'cmd'],
  ['Copy as cURL (bash)', 'bash'],
  'Copy all URLs',
  'Copy all as cURL (cmd)',
  'Copy all as cURL (bash)',
  '-',
  'Copy as PowerShell',
  'Copy as fetch',
  'Copy as fetch (Node.js)',
  '-',
  'Copy response',
  'Copy all as HAR',
];
const menu = document.createElement('ul');
const sub = document.createElement('ul');
for (const [m, id] of [
  [menu, 'sbx-menu'],
  [sub, 'sbx-submenu'],
]) {
  m.className = 'sbx-menu';
  m.setAttribute('role', 'menu');
  m.dataset.testid = id;
  m.hidden = true;
  document.body.append(m);
}
menu.setAttribute('aria-label', T.more);
sub.setAttribute('aria-label', 'Copy');
let menuRow = null;

function fillMenu(m, items) {
  m.innerHTML = items
    .map((it) => {
      if (it === '-') return '<li role="separator"><hr /></li>';
      const [label, act] = Array.isArray(it) ? it : [it, ''];
      const subOpen = act === 'copy' || act === 'x';
      const off = !act || act === 'x';
      return `<li role="none"><button type="button" role="menuitem" data-act="${act}" data-testid="sbx-menu-${act || 'off'}"${act === 'copy' ? ' aria-haspopup="menu" aria-expanded="false"' : ''}${off ? ' aria-disabled="true"' : ''}><span>${label}</span>${subOpen ? '<span class="sbx-arr">▸</span>' : ''}</button></li>`;
    })
    .join('');
}
function place(m, x, y) {
  m.hidden = false;
  const w = m.offsetWidth;
  const h = m.offsetHeight;
  m.style.left = `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`;
  m.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`;
}
function keys(m, back) {
  const items = [...m.querySelectorAll('button')];
  m.onkeydown = (e) => {
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') items[(i + 1) % items.length].focus();
    else if (e.key === 'ArrowUp') items[(i - 1 + items.length) % items.length].focus();
    else if (e.key === 'ArrowRight' && document.activeElement.dataset.act === 'copy') openSub(true);
    else if ((e.key === 'ArrowLeft' || e.key === 'Escape') && back) back();
    else if (e.key === 'Escape') closeMenu();
    else return;
    e.preventDefault();
  };
  return items;
}
function openMenu(row, x, y) {
  opener = document.activeElement;
  menuRow = row;
  for (const tr of q('sbx-requests').querySelectorAll('tr')) tr.classList.toggle('sel', tr === row);
  fillMenu(menu, MAIN);
  sub.hidden = true;
  place(menu, x, y);
  keys(menu)
    .find((b) => b.dataset.act === 'copy')
    .focus();
  menu.onclick = (e) => {
    if (e.target.closest('[data-act=copy]')) openSub(true);
  };
  menu.onmouseover = (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.act === 'copy') openSub(false);
    else if (b && !sub.hidden) {
      sub.hidden = true; // Copilot C21: the closed submenu no longer says it is expanded
      menu.querySelector('[data-act=copy]').setAttribute('aria-expanded', 'false');
    }
  };
}
function openSub(focus) {
  const cb = menu.querySelector('[data-act=copy]');
  const r = cb.getBoundingClientRect();
  cb.setAttribute('aria-expanded', 'true');
  fillMenu(sub, COPY);
  sub.hidden = false;
  let x = r.right - 2;
  if (x + sub.offsetWidth > innerWidth - 8) x = r.left - sub.offsetWidth + 2;
  place(sub, x, r.top - 4);
  const items = keys(sub, () => {
    sub.hidden = true;
    cb.setAttribute('aria-expanded', 'false');
    cb.focus();
  });
  if (focus) items.find((b) => b.dataset.act === 'bash').focus();
  sub.onclick = (e) => {
    const b = e.target.closest('button');
    if (b && b.getAttribute('aria-disabled') !== 'true') pick(b.dataset.act);
  };
}
/** Close the menu; the focus goes back to the request only on Escape or the keyboard, not on a click elsewhere (C3). */
function closeMenu(giveBack = true) {
  menu.hidden = sub.hidden = true;
  if (giveBack) opener?.focus();
}
document.addEventListener('click', (e) => {
  if (!menu.hidden && !e.target.closest('.sbx-menu') && !e.target.closest('.sbx-more')) closeMenu(false);
});

async function toClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function pick(act) {
  const i = Number(menuRow?.dataset.i || 0);
  const path = i ? sent.res.headers.location : P.req.path;
  menu.hidden = sub.hidden = true;
  if (act === 'url') {
    // the hint says what really happened: copied, or the clipboard was refused (Copilot C4)
    toClipboard(HOST + path).then((ok) => task(T.step2Title, ok ? T.urlOnly : T.urlFail));
    opener?.focus();
    return;
  }
  if (act === 'cmd') {
    task(T.step2Title, T.cmd);
    opener?.focus();
    return;
  }
  const command = copyAsCurl(i ? { ...P.req, path, method: 'GET' } : P.req, i ? null : sent.body);
  if (i) {
    // review 15: the new page after a 301 already answers 200; the task needs the old link, so stay on step 2
    toClipboard(command);
    task(T.step2Title, T.newPage);
    opener?.focus();
    return;
  }
  copied = command;
  toClipboard(copied).then((ok) => {
    setStep(3);
    fold(true);
    q('sbx-command').value = '';
    q('sbx-output').textContent = '';
    q('sbx-result').hidden = true;
    task(T.step3Title, ok ? T.pasteOk : T.pasteFail);
    q('sbx-command').focus();
  });
}

// ── the terminal (step 3) ───────────────────────────────────────────────────────────────────────────────────────
const cmd = q('sbx-command');
function pasted() {
  if (/^\s*curl\b/.test(cmd.value)) task(T.changeTitle, PT.now);
}
cmd.addEventListener('paste', () => setTimeout(pasted, 0));
q('sbx-paste').addEventListener('click', () => {
  if (!copied) {
    task(T.step2Title, T.noClip);
    return;
  }
  cmd.value = copied;
  q('sbx-output').textContent = '';
  q('sbx-result').hidden = true;
  cmd.focus();
  pasted();
});
q('sbx-wait').addEventListener('click', () => {
  state.now += WINDOW;
  q('sbx-output').textContent = T.waited;
});

function runCommand() {
  const src = cmd.value.trim();
  const out = q('sbx-output');
  const result = q('sbx-result');
  if (!src) {
    out.textContent = T.errors.empty;
    result.hidden = true; // no old green "Done" next to an empty run (Copilot C5)
    return;
  }
  typed.push(src);
  const r = run(src, state);
  const shown = src.split('\n')[0].slice(0, 60);
  let html = `<span class="sbx-prompt">$ ${esc(shown)}${src.includes('\n') || src.length > 60 ? ' …' : ''}</span>\n`;
  if (r.error) {
    const word = parseCurl(src).word;
    const message =
      r.error === 'curl' ? r.message : r.error === 'command' ? fmt(T.errors.command, word) : T.errors[r.error];
    out.innerHTML = `${html}<span class="sbx-err" data-testid="sbx-error">${esc(message)}</span>`;
    result.hidden = true;
    return;
  }
  for (const line of printed(r)) {
    const cls =
      {
        status: ' class="sbx-sl" data-testid="sbx-status-line"',
        write: ' class="sbx-sl" data-testid="sbx-write-out"',
        sent: ' class="sbx-sent"',
      }[line.kind] ?? '';
    html += `<span${cls}>${esc(line.text)}</span>\n`;
  }
  if (!r.shown) html += `\n<span class="sbx-err">${esc(T.noStatus)}</span>`;
  out.innerHTML = html;
  const last = r.responses[r.responses.length - 1];
  result.hidden = false;
  result.className = 'sbx-result';
  if (!r.shown) result.textContent = T.blind;
  else if (P.goal(last, r.responses)) {
    result.className = 'sbx-result good';
    result.textContent = `${fmt(T.done, code === '301' ? '301 → 200' : last.status)} `;
    const again = creature.cloneNode(true);
    again.dataset.testid = 'sbx-done-creature-link';
    result.append(again);
    for (let i = 1; i <= 3; i++) q(`sbx-step-${i}`).className = 'done';
  } else if (last.status < 300) result.textContent = fmt(T.still, last.status);
  else result.textContent = fmt(T.other, last.status);
}
q('sbx-run').addEventListener('click', runCommand);
cmd.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    runCommand();
  } else if (e.key === 'ArrowUp' && typed.length && cmd.selectionStart === 0) {
    e.preventDefault();
    cmd.value = typed[typed.length - 1];
  }
});

// ── "Now on a real site": a tab per browser (review 2). Without the script every browser shows, one after another. ──
const tabs = [...document.querySelectorAll('.sbx-tabs [role=tab]')];
function pickTab(tab, focus) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  if (focus) tab.focus();
}
if (tabs.length) {
  q('sbx-browser-tabs').hidden = false;
  document.querySelector('.sbx-real').classList.add('sbx-tabbed');
  const mine = myBrowser(); // the visitor's own browser first (iOS browsers recognised too, Copilot C6)
  pickTab(tabs.find((t) => t.id === `sbx-tab-${mine}`) || tabs[0], false);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pickTab(t, false));
    t.addEventListener('keydown', (e) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      pickTab(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
}

// ── start, and every new seat: the preset from scratch (pretend page, DevTools, clipboard, terminal, clock) ──────
/** The language menu keeps the seat: /pl/sandbox/curl/?code=422 (Copilot C13); the page is built without ?code=. */
function keepSeatInLanguageLinks() {
  for (const a of document.querySelectorAll(
    'a[data-testid^="lang-"][hreflang], a[data-testid^="lang-"][aria-current]',
  )) {
    const u = new URL(a.href, location.href);
    u.search = `?code=${code}`;
    a.href = u.pathname + u.search;
  }
}
function ride(next, smooth) {
  code = next;
  keepSeatInLanguageLinks();
  P = PRESETS[code];
  PT = T.presets[code];
  PG = T.pages[P.page];
  Object.assign(state, { now: 0, tries: new Map() });
  sent = null;
  copied = '';
  typed = [];
  paneTab = 'Headers';
  closeMenu(false); // the old preset's menu closes without taking the focus back to it
  creature.href = CARDS[code].url;
  creature.textContent = fmt(T.creature, CARDS[code].name);
  turnRing(smooth);
  q('sbx-fold').hidden = true;
  q('sbx-window').hidden = false;
  cmd.value = '';
  q('sbx-output').textContent = '';
  q('sbx-result').hidden = true;
  q('sbx-wait').hidden = code !== '429';
  drawWindow();
  setStep(1);
  task(PT.title, PT.now);
}
ride(fromAddress(), false);
app.hidden = false;
