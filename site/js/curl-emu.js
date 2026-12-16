// The emulated server and curl of the curl carousel on the Playground (RSP-26): /<lang>/sandbox/curl/.
// Nothing here goes to the network. parseCurl() reads the command a learner pasted and changed; answer() is a tiny
// pretend API at https://zoo.example that answers the way a well-behaved back end should (4xx for a broken request,
// never 500). run() puts the two together, follows a redirect for -L, and keeps the rate-limit counters (429).
// Pure functions and plain data: the page script (sandbox-curl.js) draws them, the UI tests drive the page.

export const HOST = 'https://zoo.example';
/** Tokens the pretend API knows: Anna is a normal user, the admin may delete. Shown on the pages that need them. */
export const TOKENS = { 'anna-7f3c': 'anna', 'admin-91d2': 'admin' };
export const ETAG = '"v7"';
/** Login attempts per user and minute (429 preset). */
export const LIMIT = 5;
export const WINDOW = 60;
const DATE = 'Sat, 12 Dec 2026 14:00:00 GMT';
const CREATURES = [
  { id: 41, name: 'Rabbit', code: 201 },
  { id: 42, name: 'Teapot', code: 418 },
  { id: 43, name: 'Owl', code: 404 },
];
const TAKEN = ['anna@zoo.example'];

/**
 * The presets: what the learner's page does (`page`), the request it sends, and what the changed command must get
 * (`goal`, checked on the last response). Texts live in the locale files under sandbox.curl.presets.<code>.
 */
export const PRESETS = {
  301: {
    page: 'old',
    req: { method: 'GET', path: '/zoo/teapot.html', doc: true },
    goal: (r, all) => all.length > 1 && all[0].status === 301 && r.status === 200,
  },
  304: { page: 'list', req: { method: 'GET', path: '/api/creatures' }, goal: (r) => r.status === 304 },
  400: { page: 'add', req: { method: 'POST', path: '/api/creatures', json: true }, goal: (r) => r.status === 400 },
  401: { page: 'me', req: { method: 'GET', path: '/api/me', token: 'anna-7f3c' }, goal: (r) => r.status === 401 },
  403: {
    page: 'admin',
    req: { method: 'DELETE', path: '/api/creatures/43', token: 'admin-91d2' },
    goal: (r) => r.status === 403,
  },
  404: { page: 'one', req: { method: 'GET', path: '/api/creatures/42' }, goal: (r) => r.status === 404 },
  405: { page: 'list', req: { method: 'GET', path: '/api/creatures' }, goal: (r) => r.status === 405 },
  409: { page: 'register', req: { method: 'POST', path: '/api/register', json: true }, goal: (r) => r.status === 409 },
  415: { page: 'add', req: { method: 'POST', path: '/api/creatures', json: true }, goal: (r) => r.status === 415 },
  422: {
    page: 'add',
    check: true,
    req: { method: 'POST', path: '/api/creatures', json: true },
    goal: (r) => r.status === 422,
  },
  429: {
    page: 'login',
    req: { method: 'POST', path: '/api/login', json: true },
    goal: (r) => r.status === 429 && !!r.headers['retry-after'],
  },
};
export const CODES = Object.keys(PRESETS);

/**
 * One shell word the way Chrome's "Copy as cURL (bash)" quotes it: in single quotes; a value with an apostrophe, a "!"
 * or a control character goes into $'…' with backslash escapes instead, so a form value can't end the quote (Copilot
 * review C1: a name like O'Neil broke the copied command).
 */
export function shellQuote(str) {
  // eslint-disable-next-line no-control-regex -- control characters are exactly what needs $'…' quoting
  if (!/[\0-\x1F\x7F-\x9F!']/.test(str)) return `'${str}'`;
  // eslint-disable-next-line no-control-regex -- escaped as \n, \r, \t or \xHH, the way Chrome writes them
  const esc = str.replace(/[\\']/g, '\\$&').replace(/[\0-\x1F\x7F-\x9F]/g, (c) => {
    const named = { '\n': '\\n', '\r': '\\r', '\t': '\\t' }[c];
    return named ?? `\\x${c.charCodeAt(0).toString(16).padStart(2, '0')}`;
  });
  return `$'${esc}'`;
}

/** The command Chrome's "Copy as cURL (bash)" gives for a request: one option per line, quoted by shellQuote. */
export function copyAsCurl(req, body) {
  const lines = [`curl ${shellQuote(HOST + req.path)}`];
  lines.push(req.doc ? "-H 'accept: text/html'" : "-H 'accept: */*'");
  if (req.token) lines.push(`-H ${shellQuote(`authorization: Bearer ${req.token}`)}`);
  if (body != null) lines.push("-H 'content-type: application/json'");
  if (req.method !== 'GET' && body == null) lines.push(`-X '${req.method}'`);
  if (body != null) lines.push(`--data-raw ${shellQuote(body)}`);
  return lines.join(' \\\n  ');
}

/**
 * The flags the carousel knows, in the order of its cheat sheet (RSP-26, Maryna 2026-12-12: "flags" suit a carousel).
 * Their meanings are in the locale files, sandbox.curl.flags.items, same order.
 */
export const FLAGS = [
  '-i',
  '-L',
  '-X DELETE',
  "-H 'name: value'",
  "-d '{…}'",
  '-I',
  '-v',
  "-s -o /dev/null -w '%{http_code}\\n'",
];

// Options that browsers put into Copy as cURL, or that change nothing here: accepted and ignored (Copilot C8), so a
// command pasted from a real browser still runs. Not the whole curl: whatever lies outside this list gets one answer,
// "this is an emulator, carry on in your own terminal" (Maryna 2026-12-16, Copilot C25-C27), not an imitation of curl.
const SKIP = new Set(['--compressed', '--insecure', '--globoff', '-g', '--http1.1', '--http2', '--http3']);
const SKIP_VALUE = new Set(['-b', '--cookie', '-A', '--user-agent', '-e', '--referer', '-m', '--max-time']);
const VALUE = new Set([
  '-o',
  '--output',
  '-w',
  '--write-out',
  '-X',
  '--request',
  '-H',
  '--header',
  '-d',
  '--data',
  '--data-raw',
  '--data-binary',
]);

/**
 * Read a curl command: quotes, backslash line ends, -i, -L, -X, -H, --data-raw / -d, -I, -v, -s, -S, -o, -w, and
 * short flags together (-iL, -sS). Returns { error } for what a
 * shell or curl would refuse (an open quote, a command that isn't curl, no URL), and { error: 'emulator' } for a
 * command the emulator doesn't know (an unknown option, an option without its value, -f with -i/-I/-v/-w).
 */
export function parseCurl(src) {
  const s = String(src)
    .replace(/\\\r?\n/g, ' ')
    .trim();
  if (!s) return { error: 'empty' };
  const words = [];
  let i = 0;
  while (i < s.length) {
    if (/\s/.test(s[i])) {
      i++;
      continue;
    }
    let w = '';
    while (i < s.length && !/\s/.test(s[i])) {
      if (s[i] === '$' && s[i + 1] === "'") {
        // $'…': backslash escapes inside (\\ \' \" \n \r \t \xHH), as Copy as cURL (bash) writes them
        let j = i + 2;
        let v = '';
        while (j < s.length && s[j] !== "'") {
          if (s[j] === '\\' && j + 1 < s.length) {
            const c = s[j + 1];
            if (c === 'x' && /^[0-9a-fA-F]{2}$/.test(s.slice(j + 2, j + 4))) {
              v += String.fromCharCode(parseInt(s.slice(j + 2, j + 4), 16));
              j += 4;
              continue;
            }
            v += { n: '\n', r: '\r', t: '\t' }[c] ?? c;
            j += 2;
          } else v += s[j++];
        }
        if (j >= s.length) return { error: 'quote' };
        w += v;
        i = j + 1;
      } else if (s[i] === '\\' && i + 1 < s.length) {
        w += s[i + 1]; // a backslash outside quotes keeps the next character as it is ('it'\''s' style)
        i += 2;
      } else if (s[i] === "'") {
        const j = s.indexOf("'", i + 1);
        if (j < 0) return { error: 'quote' };
        w += s.slice(i + 1, j);
        i = j + 1;
      } else if (s[i] === '"') {
        let j = i + 1;
        while (j < s.length && s[j] !== '"') j += s[j] === '\\' ? 2 : 1;
        if (j >= s.length) return { error: 'quote' };
        w += s.slice(i + 1, j).replace(/\\([\\"$`])/g, '$1'); // bash keeps any other backslash in "…" (Copilot C27)
        i = j + 1;
      } else w += s[i++];
    }
    words.push(w);
  }
  if (words[0] !== 'curl') return { error: 'command', word: words[0] };
  const q = {
    method: null,
    headers: {},
    data: null,
    url: null,
    include: false,
    follow: false,
    head: false,
    verbose: false,
    silent: false,
    showError: false,
    output: null,
    writeOut: null,
  };
  const SHORT = {
    i: 'include',
    L: 'follow',
    I: 'head',
    v: 'verbose',
    s: 'silent',
    S: 'showError',
    k: 'insecure',
    f: 'fail',
  };
  const LONG = {
    '--include': 'include',
    '--location': 'follow',
    '--head': 'head',
    '--verbose': 'verbose',
    '--silent': 'silent',
    '--show-error': 'showError',
    '--fail': 'fail',
  };
  for (let k = 1; k < words.length; k++) {
    const a = words[k];
    if ((SKIP_VALUE.has(a) || VALUE.has(a)) && k + 1 >= words.length) return { error: 'emulator' }; // C26: -X at the end
    if (LONG[a]) q[LONG[a]] = true;
    else if (/^-[iLIvsSkf]+$/.test(a)) for (const f of a.slice(1)) q[SHORT[f]] = true;
    else if (SKIP.has(a)) continue;
    else if (SKIP_VALUE.has(a)) k++;
    else if (a === '-o' || a === '--output') q.output = words[++k] ?? '';
    else if (a === '-w' || a === '--write-out') q.writeOut = words[++k] ?? '';
    else if (a === '-X' || a === '--request') q.method = (words[++k] || '').toUpperCase();
    else if (a === '-H' || a === '--header') {
      const h = words[++k] || '';
      const c = h.indexOf(':');
      if (c > 0) q.headers[h.slice(0, c).trim().toLowerCase()] = h.slice(c + 1).trim();
    } else if (/^(--data-raw|--data|--data-binary|-d)$/.test(a)) q.data = words[++k] ?? '';
    else if (a.startsWith('-'))
      return { error: 'emulator' }; // --retry is real curl, just not ours
    else if (!q.url) q.url = a;
  }
  if (!q.url) return { error: 'url' };
  if (q.fail && (q.include || q.head || q.verbose || q.writeOut != null)) return { error: 'emulator' }; // Copilot C25
  q.method ||= q.head ? 'HEAD' : q.data != null ? 'POST' : 'GET';
  return q;
}

const STATUS = {
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  301: 'Moved Permanently',
  304: 'Not Modified',
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  409: 'Conflict',
  415: 'Unsupported Media Type',
  422: 'Unprocessable Content',
  429: 'Too Many Requests',
};
const json = (status, body, extra = {}) => ({
  status,
  text: STATUS[status],
  headers: { date: DATE, server: 'zoo-api', 'content-type': 'application/json', ...extra },
  body: body === undefined ? '' : JSON.stringify(body),
});
const empty = (status, extra = {}) => ({
  status,
  text: STATUS[status],
  headers: { date: DATE, server: 'zoo-api', ...extra },
  body: '',
});

/** The signed-in user from `authorization: Bearer <token>`, null without a header, false for an unknown token. */
function userOf(h) {
  const a = h.authorization;
  if (!a) return null;
  const m = /^Bearer\s+(\S+)$/i.exec(a);
  return (m && Object.hasOwn(TOKENS, m[1]) && TOKENS[m[1]]) || false; // own keys only: not `constructor` (Copilot C14)
}

/** Read a JSON body the way the API does: { ok, value } or { ok: false } for anything that isn't a JSON object. */
function body(q) {
  const ct = (q.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (ct !== 'application/json') return { media: ct || 'none' };
  try {
    const v = JSON.parse(q.data ?? '');
    return v && typeof v === 'object' && !Array.isArray(v) ? { ok: true, value: v } : { bad: 'Expected a JSON object' };
  } catch {
    return { bad: 'Invalid JSON' };
  }
}

/**
 * One response of the pretend API. `state` keeps the login counters: { now: seconds, tries: Map user → [times] }.
 * Unknown hosts get a curl error, as curl prints it.
 */
export function answer(q, state) {
  let u;
  try {
    u = new URL(q.url);
  } catch {
    return { error: 'curl: (3) URL rejected: Malformed input to a URL function' };
  }
  if (u.origin !== HOST) return { error: `curl: (6) Could not resolve host: ${u.host}` };
  const p = u.pathname.replace(/\/+$/, '') || '/';
  const m = q.method === 'HEAD' ? 'GET' : q.method; // HEAD: the GET answer without its body (run() drops it)
  const h = q.headers;

  if (p === '/zoo/teapot.html') {
    if (m !== 'GET' && m !== 'HEAD') return empty(405, { allow: 'GET, HEAD' });
    return { ...empty(301, { location: '/creatures/42' }), body: '' };
  }
  if (p === '/creatures/42') {
    return {
      status: 200,
      text: 'OK',
      headers: { date: DATE, server: 'zoo-api', 'content-type': 'text/html; charset=utf-8' },
      body: '<!doctype html><title>Teapot · Zoo</title><h1>Teapot</h1>',
    };
  }
  if (p === '/api/creatures') {
    if (m === 'GET') {
      const tag = h['if-none-match'];
      if (
        tag &&
        tag
          .split(',')
          .map((t) => t.trim())
          .includes(ETAG)
      )
        return empty(304, { etag: ETAG, 'cache-control': 'no-cache' });
      return json(200, CREATURES, { etag: ETAG, 'cache-control': 'no-cache' });
    }
    if (m !== 'POST') return json(405, { error: `Method ${m} is not allowed here` }, { allow: 'GET, POST' });
    const b = body(q);
    if (b.media) return json(415, { error: `Send JSON with content-type: application/json, got ${b.media}` });
    if (b.bad) return json(400, { error: b.bad });
    for (const f of ['name', 'code']) if (!(f in b.value)) return json(400, { error: `${f} is required` });
    const c = b.value.code;
    if (!Number.isInteger(c) || c < 100 || c > 599)
      return json(422, { error: 'Validation failed', fields: { code: 'a whole number from 100 to 599' } });
    return json(201, { id: 44, name: String(b.value.name), code: c }, { location: '/api/creatures/44' });
  }
  const one = /^\/api\/creatures\/([^/]+)$/.exec(p);
  if (one) {
    const c = CREATURES.find((x) => String(x.id) === one[1]);
    if (m === 'DELETE') {
      const who = userOf(h);
      if (!who) return json(401, { error: 'Sign in first' }, { 'www-authenticate': 'Bearer' });
      if (who !== 'admin') return json(403, { error: 'Only an admin may delete creatures' });
      return c ? empty(204) : json(404, { error: 'No such creature' });
    }
    if (m !== 'GET') return json(405, { error: `Method ${m} is not allowed here` }, { allow: 'GET, DELETE' });
    return c ? json(200, c) : json(404, { error: 'No such creature' });
  }
  if (p === '/api/me') {
    if (m !== 'GET') return json(405, { error: `Method ${m} is not allowed here` }, { allow: 'GET' });
    const who = userOf(h);
    if (!who) return json(401, { error: 'Sign in first' }, { 'www-authenticate': 'Bearer' });
    return json(200, { user: who, role: who === 'admin' ? 'admin' : 'visitor' });
  }
  if (p === '/api/register') {
    if (m !== 'POST') return json(405, { error: `Method ${m} is not allowed here` }, { allow: 'POST' });
    const b = body(q);
    if (b.media) return json(415, { error: `Send JSON with content-type: application/json, got ${b.media}` });
    if (b.bad) return json(400, { error: b.bad });
    const email = String(b.value.email || '')
      .trim()
      .toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return json(422, { error: 'Validation failed', fields: { email: 'a valid email address' } });
    if (TAKEN.includes(email)) return json(409, { error: 'This email already has an account' });
    return json(201, { email }, { location: '/api/me' });
  }
  if (p === '/api/login') {
    if (m !== 'POST') return json(405, { error: `Method ${m} is not allowed here` }, { allow: 'POST' });
    const b = body(q);
    if (b.media) return json(415, { error: `Send JSON with content-type: application/json, got ${b.media}` });
    if (b.bad) return json(400, { error: b.bad });
    const user = String(b.value.user || '');
    const now = state?.now ?? 0;
    // a Map, so a user named __proto__ or constructor is just a name (Copilot C12)
    const tries = (state?.tries.get(user) ?? []).filter((t) => now - t < WINDOW);
    state?.tries.set(user, tries);
    if (tries.length >= LIMIT) {
      const wait = WINDOW - (now - tries[0]);
      return json(
        429,
        { error: 'Too many attempts, try again later' },
        {
          'retry-after': String(wait),
          'ratelimit-limit': String(LIMIT),
          'ratelimit-remaining': '0',
          'ratelimit-reset': String(wait),
        },
      );
    }
    tries.push(now);
    const left = String(LIMIT - tries.length);
    const rate = {
      'ratelimit-limit': String(LIMIT),
      'ratelimit-remaining': left,
      'ratelimit-reset': String(WINDOW - (now - tries[0])),
    };
    if (user === 'anna' && b.value.password === 'teapot418') return json(200, { user, token: 'anna-7f3c' }, rate);
    return json(401, { error: 'Wrong user name or password' }, rate);
  }
  return json(404, { error: 'No such endpoint' });
}

/**
 * Run a pasted command: parse, answer, follow redirects with -L (at most 5). Returns { error } or { responses,
 * requests, … }: every response with -L, else one, with the request that got it. After a redirect curl sends a GET
 * (a HEAD with -I) without the body and keeps the headers. `shown`: the terminal shows a status (-i, -I, -v or
 * -w '%{http_code}'), so the learner can see the answer.
 */
export function run(src, state) {
  const q = parseCurl(src);
  if (q.error) return q;
  const responses = [];
  const requests = [];
  let cur = q;
  for (let hop = 0; hop < 6; hop++) {
    const r = answer(cur, state);
    if (r.error) return { error: 'curl', message: q.silent && !q.showError ? '' : r.error, responses };
    requests.push(cur);
    responses.push(q.head ? { ...r, body: '' } : r);
    if (!(q.follow && r.status >= 300 && r.status < 400 && r.headers.location)) break;
    cur = { ...cur, url: new URL(r.headers.location, cur.url).href, method: q.head ? 'HEAD' : 'GET', data: null };
  }
  // -f / --fail (Copilot C11): an HTTP error prints no body, only curl's error 22 (nothing with -s, again with -sS)
  const last = responses[responses.length - 1];
  if (q.fail && last.status >= 400) {
    const message = q.silent && !q.showError ? '' : `curl: (22) The requested URL returned error: ${last.status}`;
    return { error: 'curl', message, responses };
  }
  const shown = q.include || q.head || q.verbose || /%\{http_code\}/.test(q.writeOut ?? '');
  return {
    responses,
    requests,
    include: q.include || q.head,
    verbose: q.verbose,
    output: q.output,
    writeOut: q.writeOut,
    shown,
  };
}

/**
 * What a terminal shows for one run: with -i or -I the status line and headers of each response; with -v also what was
 * sent (> lines) and the answer as < lines; then the last body (not with -I, or -o); then the -w text.
 */
export function printed(result) {
  if (result.error) return [];
  const out = [];
  const last = result.responses.length - 1;
  result.responses.forEach((r, i) => {
    if (result.verbose) {
      const q = result.requests[i];
      const u = new URL(q.url);
      out.push({ kind: 'sent', text: `> ${q.method} ${u.pathname}${u.search} HTTP/1.1` });
      out.push({ kind: 'sent', text: `> host: ${u.host}` });
      out.push({ kind: 'sent', text: '> user-agent: curl/8.7.1' });
      if (!q.headers.accept) out.push({ kind: 'sent', text: '> accept: */*' });
      for (const [k, v] of Object.entries(q.headers)) out.push({ kind: 'sent', text: `> ${k}: ${v}` });
      if (q.data != null)
        out.push({ kind: 'sent', text: `> content-length: ${new TextEncoder().encode(q.data).length}` });
      out.push({ kind: 'sent', text: '>' });
      out.push({ kind: 'status', text: `< HTTP/1.1 ${r.status} ${r.text}` });
      for (const [k, v] of Object.entries(r.headers)) out.push({ kind: 'header', text: `< ${k}: ${v}` });
      out.push({ kind: 'header', text: '<' });
    } else if (result.include) {
      out.push({ kind: 'status', text: `HTTP/1.1 ${r.status} ${r.text}` });
      for (const [k, v] of Object.entries(r.headers)) out.push({ kind: 'header', text: `${k}: ${v}` });
      out.push({ kind: 'blank', text: '' });
    }
    if (i === last && r.body && result.output == null) out.push({ kind: 'body', text: r.body });
  });
  if (result.writeOut != null) {
    const r = result.responses[last];
    const text = result.writeOut.replace(/%\{http_code\}/g, String(r.status)).replace(/\\n/g, '\n');
    out.push({ kind: 'write', text: text.replace(/\n$/, '') });
  }
  return out;
}
