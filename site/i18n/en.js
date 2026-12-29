// English: every text on the site in one file (RSP-85). Keys must match i18n/en.js; check with: node scripts/check-locales.mjs
// Codes, status names, creature names, moves, colours, links and trap answers live in data/ and are shared by all languages.
// A key missing here falls back to English and logs a warning in the console.
export default {
  // Interface. Functions build texts that contain numbers or names.
  ui: {
    tag: 'Original creatures for memorizing HTTP status codes. Every code has its own Responster, and every move explains what the code means.',
    // Title of the app page /<lang>/http/ (RSP-138): browser tab and search results.
    appTitle: 'Memorize, understand and test HTTP status codes · Mnemozoo',
    tabs: ['Collection', 'Practice', 'Traps'],
    all: 'All',
    mastered: (a, b) => `${a} of ${b} learned`,
    known: 'known',
    modeArt: 'Picture → code',
    modeCode: 'Code → creature',
    modeArtHint: 'See the creature, pick the code',
    modeCodeHint: 'See the code, find the creature',
    modeNerd: 'Nerd mode',
    modeNerdHint: 'Text only: read what it means, pick the code',
    modeHard: 'Hardcore',
    modeHardHint: 'Only the code: pick the status name',
    modes: 'Practice mode',
    qArt: 'Which code is this?',
    qCode: 'Which one is it?',
    qHard: 'What is this status called?',
    // Easter egg in the console (Maryna 2026-12-15): the picture's file name gives the answer away in DevTools.
    peek: 'Peeking in DevTools? Yes, the picture’s file name is the answer. That’s not cheating, that’s exploratory testing 😉',
    hint: 'Hint',
    hintIs: (n) => `The creature is ${n}`,
    hintUsed: 'With a hint: counts in the score, not toward the ✓.',
    score: (r, t, s) => `${r}/${t} · streak ${s}`,
    ok: 'Yes!',
    no: 'Not this one.',
    next: 'Next',
    mean: 'What it means',
    when: 'Where you meet it',
    conf: 'Often confused with',
    qa: 'What to test',
    tryIt: 'Try it', // RSP-176: after a "What to test" item that the curl carousel practises
    tryItLabel: (code) => `Try it in the curl carousel: ${code}`,
    links: 'Tools and Read more',
    traps: 'Pairs of codes people mix up most. Read the rule, then sort the situations.',
    lang: 'Language',
    close: 'Close',
    back: 'Back to collection',
    top: 'Back to top',
    howto: 'How to use',
    howtoSteps: [
      '<b>Collection.</b> Tap a card to meet the creature: what the code means, where you meet it and what to test.',
      '<b>Practice.</b> “Picture → code”, “Code → creature”, “Nerd mode” (text only) or “Hardcore” (only the code). Two correct answers in a row give a code its ✓.',
      '<b>Traps.</b> Pairs of codes people mix up: a rule and situations to sort.',
    ],
    howtoNote: 'Progress is saved in this browser only.',
    howtoClose: 'Got it',
  },
  // Status classes 1xx–5xx: name and one-line rule.
  classes: {
    1: { name: 'Eggs', rule: 'Still hatching: the server got the request and is working on it.' },
    2: { name: 'Friends', rule: 'It worked.' },
    3: { name: 'Wanderers', rule: 'What you want is somewhere else.' },
    4: { name: 'Gatekeepers', rule: 'Client error: fix the request.' },
    5: { name: 'Server beasts', rule: 'Server error: not your fault.' },
  },
  // Cards: what it means, where you meet it, the card line in the creature's voice (max ~55 characters)
  // and art: what the picture shows (alt text, without the name or the code).
  cards: {
    102: {
      mean: 'The server accepted the request and is still working on it. No response yet.',
      when: "Once used for long WebDAV operations. Dropped from the spec in 2007 (RFC 4918), but still in the IANA registry. The Network tab usually doesn't show it, only the final response.",
      line: "I'm on it! No result yet.",
      // art: what the picture shows, one sentence, without the name or the code (RSP-138: alt text on card pages; RSP-19: Practice).
      art: 'A tiny round critter peeks over the rim of a cracked egg; the shell is painted like a loading spinner and spins.',
    },
    200: {
      mean: 'The request succeeded and the response carries the result.',
      when: 'GET of a page or list, a POST that did not create a resource.',
      line: 'What can I say? All good!',
      art: 'A calm, shaggy little yak with small horns stands on the grass and nods with a contented smile.',
    },
    201: {
      mean: 'A new resource was created. Its address is in the Location header.',
      when: 'POST /orders created an order.',
      line: 'Brand new! Built it myself!',
      art: 'A beaver in a yellow hard hat stands proudly by a sparkling brand-new log cabin, next to a signpost that says “NEW”.',
    },
    204: {
      mean: 'Success, but there is no response body.',
      when: 'DELETE or PUT with nothing to return.',
      line: 'Did it! Just nothing to show.',
      art: 'A pale, fluffy moth with glassy wings sits full and happy on a board next to an empty coat hanger and a few crumbs of wool; a green tick floats above.',
    },
    301: {
      mean: 'The resource moved for good. Clients and search engines should update the URL.',
      when: 'Moving to a new domain, or http to https.',
      line: 'Migrated for good. Use the new address.',
      art: 'A hermit crab sits in a shiny new shell; behind it the old, empty shell has a wooden sign with an arrow pointing away.',
    },
    302: {
      mean: 'The resource is temporarily elsewhere. The original URL stays correct.',
      when: 'Redirect after login, a temporary promo page.',
      line: 'Away for now. Back soon.',
      art: 'A round bat hangs upside down and winks next to a sign that says “BRB”; a curved arrow points to a tiny cave marked “HOME”.',
    },
    304: {
      mean: 'Nothing changed since you cached it. Use your copy.',
      when: 'The browser sent If-None-Match or If-Modified-Since.',
      line: "Haven't changed. Check your cache.",
      art: 'A green chameleon on a branch holds up an instant photo of itself in the same pose, with an equals sign between them.',
    },
    400: {
      mean: 'The request is malformed: syntax, format or invalid data.',
      when: 'Broken JSON, a missing required field, invalid query parameters, a request body cut off halfway.',
      line: "What nonsense! I can't understand a word.",
      art: 'A goblin in round glasses squints in confusion at a crumpled note full of scribbles, with question marks above his head.',
    },
    401: {
      mean: 'Authentication is required: credentials are missing or invalid.',
      when: 'No Authorization header, an expired token.',
      line: 'Who are you? Do I know you?',
      art: 'A round, fluffy owl stands behind a small gate, one wing raised like a guard, and asks “Who?”.',
    },
    403: {
      mean: 'Your identity is known, but you lack permission.',
      when: 'A regular user opens the admin panel.',
      line: "Oh, it's you? Not letting you in!",
      art: 'A plump pelican with crossed wings stands firmly in front of a brick wall and a door locked with a chain and a padlock.',
    },
    404: {
      mean: 'Nothing exists at this address.',
      when: 'A typo in the URL, a deleted product.',
      line: 'Nobody here. Look elsewhere yourself.',
      art: 'A ferret drawn only as a faint dotted outline stands beside an empty burrow; only its curious eyes are clear.',
    },
    405: {
      mean: 'The server knows this address but doesn’t accept this method.',
      when: 'A DELETE sent to an endpoint that only accepts GET.',
      line: 'Not like that! Change your methods.',
      art: "A badger in a doorman's cap stands at a door with a sign “GET POST” and raises a paw to stop an envelope marked “DELETE”, crossed out in red.",
    },
    408: {
      mean: 'The client took too long to send the request, so the server stopped waiting.',
      when: 'A slow connection, a stalled upload.',
      line: 'Overslept. The server gave up waiting.',
      art: 'A sloth hangs asleep from a branch, mid-yawn; below it lie an unfinished letter and a pen, next to an hourglass.',
    },
    409: {
      mean: 'The request conflicts with the current state of the resource.',
      when: 'An email that’s already taken at sign-up, a version conflict while editing.',
      line: 'I was here first! Back off!',
      art: 'Two stubborn goats on a narrow plank lock horns with a big spark between them, frowning; neither can pass.',
    },
    413: {
      mean: 'The request body is larger than the allowed limit.',
      when: 'Uploading a file that’s too big.',
      line: "Too much! It won't fit!",
      art: 'A small mouse pushes a huge wheel of cheese into its mouse hole; the cheese is stuck and the wall cracks under a sign “MAX 10 MB”.',
    },
    415: {
      mean: 'The server doesn’t support this data format.',
      when: 'XML instead of JSON, a wrong Content-Type.',
      line: 'Ew! Not eating that! Check what I like.',
      art: 'A koala in a bib turns away and pushes a plate with an “XML” box off the table, hugging a eucalyptus leaf marked “JSON”.',
    },
    418: {
      mean: 'A joke code from RFC 2324: a teapot refuses to brew coffee.',
      when: 'Easter eggs in APIs. A nice bonus in an interview.',
      line: "I'm a teapot. No coffee.",
      art: 'A round hippo shaped like a porcelain teapot lets off steam; next to it a coffee cup and coffee beans stand by a “no coffee” sign.',
    },
    422: {
      mean: 'The request was read, but the data fails validation.',
      when: 'A string instead of a number, a negative age, “email: banana”.',
      line: 'Read it. But age -5? Seriously?',
      art: 'A woodpecker in round glasses sits on a neat form: “name: Ann” has a green tick, “age: -5” and “email: banana” have red crosses.',
    },
    429: {
      mean: 'Too many requests in a short time; a rate limit kicked in.',
      when: 'A script without pauses, a Retry-After header in the response.',
      line: 'Stop! Too many. Let me breathe.',
      art: 'A sweating hamster sprints in a wheel while a stream of envelopes flies out; a clamp under the wheel brakes it.',
    },
    500: {
      mean: 'Something unexpected broke on the server.',
      when: 'An unhandled exception in backend code.',
      line: "It's not you, it's me.",
      art: 'A small unicorn panics, mane frazzled and sweat flying, trailing a long tail of tangled code.',
    },
    502: {
      mean: 'A gateway or proxy passed the request on, but got an invalid response from the server.',
      when: 'Nginx in front of a backend that crashed.',
      line: 'It came broken. I just pass it on!',
      art: 'A parrot on a cable between two servers squawks a garbled speech bubble; the server behind it smokes under a red warning light.',
    },
    503: {
      mean: 'The server is temporarily unavailable: overload or maintenance.',
      when: 'Planned maintenance, an overloaded server.',
      line: 'Closed for repairs. Come back later.',
      art: 'A big bear in a nightcap sleeps in a cosy cave beside a “Closed for maintenance” sign and a wrench.',
    },
    504: {
      mean: 'A gateway or proxy passed the request on, but never got a response from the server.',
      when: 'A slow backend behind nginx or a CDN.',
      line: 'I waited and waited. No reply from the server.',
      art: 'An alligator leans on an open garden gate with a stopwatch, waiting; a long empty path leads to a tiny server far away.',
    },
  },
  // "What to test": short test cases, steps → expected result (RSP-11).
  qa: {
    102: [
      'Start a long operation (e.g., import a big file or copy a large folder) and wait without touching the page → the page keeps waiting and shows the result, no timeout error.',
      'If the server is meant to send 102, repeat the long request in the terminal with curl -v → you see 102 Processing first, then the final status, e.g., 200.',
    ],
    200: [
      "Save a record with known values, then open it (or the list it's in) → every field shows exactly what was saved, nothing missing or extra.",
      'Open a list that has no items yet (e.g., orders of a new account) → a friendly "Nothing here yet" and status 200, not an error page.',
      'Submit a form with invalid data and check the Network tab → the status is 4xx, not 200 with an error message hidden inside.',
    ],
    201: [
      'Create a new item (e.g., a comment or an order) and open the list → the new item is there with exactly the values you entered.',
      'Fill in a create form and quickly double-click Submit → only one item is created.',
      'Create an item, copy its link and open it in a new tab → the item opens.',
    ],
    204: [
      'Delete an item from a list → it disappears right away with no error message, and it stays gone after a page refresh.',
      'Copy the link to an item, delete the item, then open the copied link → a "not found" page (404), not the old item.',
      'Open a record in two browser tabs. Delete it in the first tab, then try deleting it in the second tab → the system handles it gracefully (e.g., "Item not found") without a server error.',
    ],
    301: [
      'Open an old URL that has moved (e.g., an old product link) → you land on the new page, and the Network tab shows one 301 hop, not a chain.',
      'Open the old URL with parameters added (e.g., ?page=2&sort=price) → the new page opens with the same parameters.',
      "Open the http:// version of any page → you're moved to https:// with status 301, not 302 or a 200 copy of the page.",
    ],
    302: [
      'Log out, open a page that needs login by its direct link, then log in → you land where the requirements say (back on that page or, e.g., the account dashboard), not on an error or blank page.',
      'Find the redirect parameter in the login URL (e.g., ?next=/orders), replace it with an external site (?next=https://example.com) and log in → you stay on our site.',
      'Submit a form (e.g., checkout), then press F5 on the confirmation page → no "resend form" warning and no second order.',
    ],
    304: [
      "Open a page, then reload it with the Network tab open → images, scripts and styles that didn't change come back as 304.",
      'Change something visible (e.g., a product title in the admin), then reload the page normally → the new value shows, not the cached old one.',
      'After a deploy, open the site in a browser that visited it before, without clearing the cache → the site works with no errors (no mix of old and new files), and the new version shows right away or within the stated cache time.',
    ],
    400: [
      'Send broken JSON or leave out a required field → status 400, not 500.',
      'Send the same broken request and read the error message → it names what exactly is wrong (which field, what format).',
      'Look at the full error response → no stack trace, file paths or SQL inside.',
    ],
    401: [
      'Log out and open a private page (or call its API) by direct link → you get the login page or status 401, not the content.',
      "Log in, wait until the session expires (or delete the session cookie), then click something → you're asked to log in again, and after login you can continue.",
      "Log out, press Back in the browser and try an action on the old page → no access, you're asked to log in.",
    ],
    403: [
      "Log in as a regular user and open an admin URL by direct link (e.g., /admin) → the admin page doesn't open (no access, a login page or a 404, as the requirements say).",
      "Log in as user A, open one of your orders and change the id in the URL to user B's order → B's order is not shown.",
      'As an admin, copy the request of an admin-only action from DevTools; as a regular user, send the same request → status 403, nothing changes.',
    ],
    404: [
      'Open a URL with a typo (e.g., /prodcts) → a friendly 404 page with a way back (menu, search or a home link).',
      "Open an item and change its id in the URL to one that doesn't exist (e.g., 999999) → a 404 page, not a server error.",
      'Open a missing page with the Network tab open → the status is really 404, not 200 (a "soft 404").',
    ],
    405: [
      'Send DELETE to an endpoint that only reads data (e.g., a public list) → status 405, nothing is deleted.',
      'Look at the headers of that 405 response → there is an Allow header listing the methods you can use.',
      'Try each unsupported method on the endpoint → always 405, never 404 or 500.',
    ],
    408: [
      'In DevTools, set the network to Slow 3G and submit a big form or upload a large file → after a while a clear timeout message appears, not an endless spinner.',
      'After the timeout message, switch the network back to normal and retry → it works, and the data you typed is still in the form.',
    ],
    409: [
      'Sign up with an email that already has an account → no new account is created, and the message is what the requirements say (a direct "This email is already in use" or a neutral "Check your inbox").',
      'Open the same record in two tabs. Change and save it in the first tab, then change and save it in the second → the second save warns about the conflict instead of silently overwriting the first change.',
      'Read the conflict message → it says what exactly conflicts (which field or which version).',
    ],
    413: [
      'Find the upload limit (e.g., 10 MB) and upload files just under, exactly at and just over it → behaviour at the limit matches the requirements (≤ or <), and anything bigger is rejected.',
      'Compare the limit in the hint next to the upload field with the size that actually gets rejected → they match.',
      "Upload a file that's clearly too big → a clear message with the allowed size, not a dropped connection or an endless upload.",
    ],
    415: [
      'Send valid JSON with Content-Type: text/plain → status 415, not 500.',
      'Send the same data as XML or form-data to an endpoint that only takes JSON → status 415 with a message saying which format is expected.',
    ],
    418: [
      'If the product has an easter egg (e.g., /teapot), call it, then call a few real endpoints → the real ones still work normally.',
      'Check monitoring and alerts after calling the easter egg → no alarm about an unknown error.',
    ],
    422: [
      'Enter -5 in the age field (or an invalid email: "banana", "anna@", "@mail.com", "anna@@mail.com", "anna k@mail.com") and submit → an error message right under that field, and the form isn\'t sent.',
      'Fill several fields with invalid values and the rest with valid ones, then submit → all errors are shown at once, and the valid values stay filled in.',
      'Try boundary values one by one: an empty required field, max length + 1 character, a birth date in the future, 29 February in a non-leap year → each is rejected with a clear reason.',
    ],
    429: [
      'Find the stated limit (docs, response header, or ask a developer), e.g., 5 login attempts per minute; make exactly that many attempts, then one more → only the extra one is blocked.',
      'Once the block time is over, try again → it works again.',
      'Reach the limit as user A, then right away try as user B in another browser → user B should not be blocked.',
    ],
    500: [
      "In DevTools (Elements tab), remove maxlength, required or pattern from the field and submit the form with unexpected data: emoji, a string one character over the backend or database limit, <script>, ' OR 1=1 → no 500: either a normal result or a validation error.",
      'If the form checks the data with JavaScript, send the same data past the form, straight to the server → again no 500.',
      'If a 500 does happen, look at the page → a message for the user with no technical information (e.g., "Something went wrong, please try again").',
      'After a 500, check the logs or monitoring → the error is there with the time, URL and request details.',
    ],
    502: [
      'On a test environment, stop the backend service and open the site → a friendly error page, not a raw nginx or proxy page.',
      'Read that error page and its response → no internal IP addresses, host names or server versions.',
      'Start the backend again and reload the site → it works without any additional steps.',
    ],
    503: [
      'Turn on planned maintenance mode (or open the site during a deploy) → a maintenance page with an expected return time, not a broken layout.',
      'Open the maintenance page with the Network tab open → status 503, not 200.',
      "During a load test, watch the responses as load grows → when overloaded, some requests get 503, but the site doesn't go down completely and recovers when load drops.",
    ],
    504: [
      'Start the slowest operation you can find (e.g., a yearly report or a full export) → after the timeout a clear message appears, not an endless spinner.',
      "Start a very long operation and leave the page → it continues in the background, and you get a notification (or a ready file) when it's done.",
      'After the timeout message, press Retry → the operation starts again without re-entering filters or data.',
    ],
  },
  // Traps: title, rule and the situations to sort, in the order of data/http/traps.js (the answers live there).
  traps: {
    '401-403': {
      title: 'Whoowl or Nopelican?',
      rule: '401: show who you are and you get in. 403: we know who you are, and still no.',
      s: [
        'The token has expired.',
        'A logged-in user deletes someone else’s order.',
        'The request has no Authorization header.',
        'A regular user opens /admin.',
      ],
    },
    '301-302': {
      title: 'Relocrab or Brbat?',
      rule: '301: moved for good. 302: temporarily elsewhere, the old address is still right.',
      s: [
        'The site moved to a new domain for good.',
        'After login you are sent back to the page you came from.',
        'All http URLs now point to https for good.',
        'During a sale the home page redirects to the promo page.',
      ],
    },
    '200-201-204': {
      title: 'Okayak, Buildbeaver or Nullwing?',
      rule: '200: here is the result. 201: something new exists. 204: done, nothing to show.',
      s: [
        'GET /orders returned the list of orders.',
        'POST /orders created a new order.',
        'DELETE /orders/42 succeeded with no body.',
      ],
    },
    '408-503': {
      title: 'Slowth or Hibearnate?',
      rule: '408: you, the client, are too slow. 503: the server is asleep.',
      s: ['The client started uploading a big file and stalled.', 'The server is under planned maintenance.'],
    },
    '500-502': {
      title: 'Panicorn or Parroxy?',
      rule: '500: the server itself broke. 502: the proxy passed the request on and got garbage back from the server.',
      s: ['An unhandled exception in the backend code.', 'Nginx got no valid response from the backend.'],
    },
    '429-503': {
      title: 'Spamster or Hibearnate?',
      rule: '429: too many requests from you. 503: the server is down for everyone.',
      s: ['Your script sends a thousand requests per second.', 'The server is overloaded and answers nobody.'],
    },
    '400-404': {
      title: 'Garblin or Nowherret?',
      rule: '400: can’t read the request. 404: read it, but nothing is there.',
      s: ['The JSON is missing a closing brace.', 'GET /users/99999, and that user doesn’t exist.'],
    },
    '404-405': {
      title: 'Nowherret or Verbadger?',
      rule: '404: nobody lives at this address. 405: the address exists, but this method isn’t accepted here.',
      s: [
        'DELETE /products, though the product list is read-only.',
        'GET /prodcts with a typo in the address.',
        'PUT to /login, which only accepts POST.',
        'GET /orders/777 for an order that was deleted.',
      ],
    },
    '409-422': {
      title: 'Clashgoat or Nitpecker?',
      rule: '409: the data is fine but clashes with what already exists. 422: the data itself makes no sense.',
      s: [
        'Signing up with an email that’s already taken.',
        'Signing up with the email “banana”.',
        'Two people edit the same record, and the second change is based on a stale version.',
        'The age field says −5.',
      ],
    },
    '400-422': {
      title: 'Garblin or Nitpecker?',
      rule: '400: the request can’t even be read. 422: it was read, but the values make no sense. 400 is the generic client error: when a more specific code fits, the server uses that one.',
      s: [
        'The JSON has an unclosed quote and the parser fails.',
        'The JSON is valid, but the birth date is in the future.',
        'The request body is cut off halfway.',
        'An order for −3 items.',
      ],
    },
    '400-415': {
      title: 'Garblin or Pickoala?',
      rule: '400: the right format, but a broken request. 415: the server doesn’t accept this format at all. 400 is the generic client error: when a more specific code fits, the server uses that one.',
      s: [
        'Content-Type: application/xml to an endpoint that only accepts JSON.',
        'Content-Type: application/json, but the body is broken JSON.',
        'An avatar is uploaded as .exe instead of .png.',
        'The JSON has a trailing comma after the last field.',
      ],
    },
    '502-504': {
      title: 'Parroxy or Waitgator?',
      rule: '502: the proxy passed the request on and got garbage back from the server. 504: it never got an answer from the server.',
      s: [
        'Nginx got an invalid response from the backend.',
        'The backend takes 2 minutes to build a report, but the proxy waits only 60 seconds.',
        'The backend restarts and drops the connection mid-response.',
        'The database hung, so the backend never answered the gateway.',
      ],
    },
    '408-504': {
      title: 'Slowth or Waitgator?',
      rule: '408: a slow client; the server stopped waiting for the request. 504: a slow server behind the gateway; the gateway stopped waiting for the answer.',
      s: [
        'A phone on weak mobile data starts sending a form, and the request stalls halfway.',
        'The CDN didn’t get an answer from your server in time.',
        'The client opened a connection and sends nothing.',
        'The proxy waited for the payment microservice, which stays silent.',
      ],
    },
  },
  // Site header and footer (RSP-156, RSP-155): the same on every page of the zoo.
  site: {
    home: 'Home', // breadcrumbs, first level (RSP-234)
    crumbs: 'Breadcrumbs', // breadcrumbs landmark name
    git: 'Git', // breadcrumbs, the git rubric
    nav: 'Site menu',
    // the hint on the language-less pages (RSP-216), shown in the visitor's language; en is never shown
    langHint: {
      label: 'Site language',
      text: 'Mnemozoo is also in English.',
      open: 'Open',
      close: 'Close',
    },
    map: 'Map',
    about: 'About the project',
    foot: 'Original characters and copy; status names from the IANA registry.',
    news: "What's new", // footer and "How to use" link to the What's new page (RSP-145)
    contact: 'Bug? Feedback?', // footer mail link (RSP-139, RSP-147)
    mail: 'email', // screen-reader note after the footer mail link
    page: 'Page', // first line of the feedback mail: "Page: <address>"
    ext: 'external site', // screen-reader note after LinkedIn and GitHub in the footer
  },
  // "What's new" page /<lang>/news/ (RSP-145): page texts; entries in the order of data/news.js, items in the
  // order of its kinds. Plain language, what the visitor gets, no ticket numbers.
  news: {
    title: "What's new · Mnemozoo",
    h1: "What's new",
    lead: 'What changed on Mnemozoo, newest first.',
    kinds: { new: 'New', improved: 'Improved', fixed: 'Fixed' },
    bug: 'Spotted a bug? Tell the zookeeper', // link under every entry: mail about a mistake in it (RSP-230, Maryna 2026-11-29)
    bugSubject: (t) => `Bug in the release "${t}"`, // subject of that mail; t = the entry's title
    reported: 'Thanks for the tip!', // mark on a news item reported by a visitor (RSP-238)
    entries: {
      'small-fixes': {
        title: 'Small fixes',
        items: [
          'Situations in Traps come in a new order every time, so a pattern no longer gives the answers away.',
          'In Practice, the symbol of the code group is now in the bottom-left corner of the picture.',
        ],
      },
      'git-open': {
        title: 'All git cards are open',
        line: 'The advent is over: 25 git commands are now on one page.',
        items: [
          'Sort the cards by process, alphabetically or by group.',
          'The groups are explained, e.g. "Attic: commits, branches and tags".',
        ],
      },
      'test-algebra': {
        title: 'Test algebra',
        line: 'A new rubric in the Lab. The first problem: "The bus that never was".',
        items: ['Four test levels on one real trip. Work out which is which.'],
      },
      pebbles: {
        title: 'Pebbles and fixes',
        items: [
          'The look of the guest mnemonics.',
          'The "Try it" link is on every card you can practise on the curl carousel.',
          'Screen readers announce a mode change in Practice.',
        ],
      },
      guests: {
        title: 'The guest exhibition',
        line: 'Mnemonics and heuristics by other authors that I love now live in the zoo.',
        items: [
          'SPIES, SFDIPOT and SPIFFy, each with its decoding, its author and a link to the original source.',
          'Each comes with a tested prompt or a ready-made skill for an AI assistant, tried on Mnemozoo itself.',
        ],
      },
      playground: {
        title: 'The Playground',
        line: 'A new play area of the zoo, our "sandbox". We start with curl.',
        items: [
          'The curl carousel: copy a request from the browser, change it in the terminal and get 11 different server answers, from 301 to 429.',
          'On card pages, the "What to test" items you can practise now have a "Try it" link to the carousel.',
          'The DevTools link on card pages leads to the docs for your own browser.',
        ],
      },
      breadcrumbs: {
        title: 'Breadcrumbs',
        line: 'You always see where you are on the site, and can go one step back.',
        items: [
          'Breadcrumbs on every page: Home › Git › git status.',
          'The git status card explains the short marks M, A, ?? and U; "etc." leads to the full list in the docs.',
        ],
      },
      'git-fixes': {
        title: 'Git card fixes',
        line: 'Two small things that got in the way of reading the git cards.',
        items: [
          'On wide screens, "Documentation" no longer slides over the git card as you scroll.',
          '"Often confused with" no longer opens commands whose advent day hasn\'t come yet.',
        ],
      },
      lab: {
        title: 'The Lab',
        line: 'Hand-made mnemonics.',
        items: [
          '"Testing in circles": BVT, smoke, sanity, regression and retest on one product circle.',
          '"Documentation" on the git cards now has the same size and font everywhere, Mac included.',
          'The Lab and the guest exhibition are now on the zoo map on the home page.',
        ],
      },
      'git-launch': {
        title: 'Git opens its doors',
        line: 'The advent has begun: from 1 to 25 December, a new git command opens every day, explained through a household scene.',
        items: [
          'The advent wall: a door opens on its day, missed days open too, and the wall remembers the ones you opened.',
          'Every command has an associative illustration: a household scene, often with a little animal as a hint.',
          'A page for every command: what it does, useful options as full commands, each with a household explanation.',
          'Dangerous commands carry a "!" mark and a "Careful" box: how not to lose what you’ve done.',
          '"Documentation" on every card: the git help command and a link to the manual on git-scm.com.',
          'Circles for the neighbouring days under each card: no need to go back to the wall.',
        ],
      },
      'site-look': {
        title: 'A new look for the site',
        line: 'The site is easier to read, and you can report a bug from any news entry.',
        items: [
          'Larger type, even spacing and warm colours across the site.',
          'Under every news entry, a link to report a bug. Tips from native speakers are very welcome.',
        ],
      },
      'advent-preview': {
        title: 'Git moves in',
        line: 'Git at Mnemozoo: from 1 December, a new command every day, explained with a household scene.',
        items: [
          'An advent wall: 25 doors, the first one opens on 1 December.',
          'Groups of git commands are marked with icons, not only colour.',
          'Addresses without a language open the English page right away, with an offer to switch to yours.',
        ],
      },
      'footer-news': {
        title: 'Footer and news',
        line: "It's now easy to reach us and to see what has changed on the site.",
        items: [
          'You can now leave feedback or report a bug with the link in the footer.',
          'All changes to the site are now collected on one page — this one.',
          'Links to LinkedIn and GitHub are now at the bottom of every page.',
        ],
      },
      visitors: {
        title: 'Visitors',
        line: 'The site remembers your language and opens faster on a phone.',
        items: [
          'The site opens in the language you picked last time.',
          'Pages show up faster on a phone.',
          'We count visits without cookies and don’t track you.',
        ],
      },
    },
  },
  // Lab /<lang>/lab/ (RSP-209) and "In circles" /<lang>/lab/geometry/circles/ (RSP-211): my own mnemonics and schemes.
  // Panel texts: name, a short caption, one sentence that reads the picture (it is the figcaption), and the picture
  // description (the svg's name for screen readers).
  lab: {
    title: 'Lab · Mnemozoo',
    description: 'My own mnemonics and schemes for testers: test types on one product circle and more.',
    sign: 'Own methods',
    h1: 'Lab',
    name: 'Lab',
    toGuests: 'Mnemonics by other authors are in the guest exhibition.',
    toGuestsGo: 'To the guest exhibition →',
    geometry: {
      title: 'Test geometry · Lab · Mnemozoo',
      name: 'Test geometry',
      short: 'Geometry', // the rubric's heading on the Lab page (review 10); its own page keeps the full name
      description: 'Test types as shapes: which part of the product we check, and how deep.',
    },
    circles: {
      title: 'Testing in circles · Lab · Mnemozoo',
      description: 'BVT, smoke, sanity, regression, retest and a usual Tuesday on one product circle.',
      name: 'Testing in circles',
      crumb: 'In circles',
      card: 'BVT, smoke, sanity, regression, retest and a usual Tuesday on one product circle.',
      go: 'See the circle →',
      lead: "Let's try to show the difference between test types on circles. The diagram is simplified: it shows six types, not all of them. But check whether it matches your own experience.",
      howTitle: 'How to read the circle',
      legend: {
        core: 'critical functionality',
        build: 'build (deploy)',
        new: 'new functionality',
        bug: 'fixed bug',
        shallow: 'shallow',
        deep: 'deep',
        either: 'the depth depends on how important the functionality is',
      },
      panelsLabel: 'Six test types',
      panels: {
        bvt: {
          name: 'BVT',
          caption: 'the build is alive',
          line: 'Only the centre is hatched: we check that the build is deployed and starts. The functionality is not touched yet.',
          alt: 'Only the purple centre is hatched.',
        },
        smoke: {
          name: 'Smoke',
          caption: 'critical, shallow',
          line: 'The critical functionality is hatched: we go through all the main scenarios, but not deep. Can this build be tested at all?',
          alt: 'The inner circle is hatched, the centre is not.',
        },
        sanity: {
          name: 'Sanity',
          caption: 'a slice down to the critical part',
          line: 'A thin solid wedge: one path through the new functionality, all the way down to the critical functionality. Is the change worth testing further?',
          alt: 'A thin solid wedge from the new sector through the critical functionality to the centre.',
        },
        regression: {
          name: 'Regression',
          caption: 'the old stays intact',
          line: 'Everything old is striped: we check that the change broke nothing. Shallow or deep, depending on the risk.',
          alt: 'The whole circle is striped except the new sector and the centre.',
        },
        retest: {
          name: 'Retest',
          aka: '(confirmation testing)',
          caption: 'only this bug',
          line: 'Only the ring around the bug is filled: we check that exactly this bug is fixed, and nothing around it.',
          alt: 'Only a solid ring around the bug.',
        },
        tuesday: {
          name: 'A usual Tuesday',
          caption: 'all together',
          line: 'The build is hatched, the new part solid down to the critical functionality, the old part striped, plus the retest ring: this is what testing a release with new functionality and a fixed bug looks like.',
          alt: 'A hatched centre, the new sector solid down to the centre, the rest striped, a solid ring around the bug.',
        },
      },
      istqbTitle: 'What ISTQB calls it',
      istqb:
        'In the ISTQB glossary, sanity test is a synonym of smoke test. In practice the two are often told apart: smoke is wide and shallow, sanity narrow and deep. This page shows the practical meaning. ISTQB calls a retest confirmation testing.',
    },
    // Lab › Test algebra (RSP-251): the classic school word problem "from point A to point B"; the test levels are the
    // unknowns A–D to solve. Its first page: "The bus that never was" /<lang>/lab/algebra/bus/.
    algebra: {
      title: 'Test algebra · Lab · Mnemozoo',
      name: 'Test algebra',
      short: 'Algebra', // the rubric's heading on the Lab page; its own page keeps the full name
      description: 'Testing as word problems: from point A to point B, with unknowns to solve.',
    },
    bus: {
      title: 'The bus that never was: levels of testing · Lab · Mnemozoo',
      description:
        'Levels of testing on one real journey: what unit, integration, system and acceptance testing check, and which level to use for what.',
      name: 'The bus that never was',
      crumb: 'The bus that never was',
      card: 'Unit, integration, system and acceptance testing on one real journey: solve the levels A–D.',
      go: 'Solve the levels →',
      lead: "Saturday, Høje Taastrup. The app promises: the train arrives at 12:25, a 5-minute walk, the bus departs at 12:28, 27 minutes in total. Sounds great, as long as you don't do the maths.\nThere are four unknown test levels on the screen: A, B, C and D.\nSolve which is which.",
      art: {
        screenAlt:
          "The app's route screen: train RE to Høje Taastrup at 12:25, a 5-minute walk, bus 115 at 12:28, scheduled, also at 13:28; 27 minutes, arriving 12:35. A circles the whole screen, C circles the single times, D joins the train's arrival and the bus's departure.",
        stopAlt: 'B circles the bus stop: a person waits under the 115 sign, and the real bus comes at 12:44.',
        train: 'train RE, 2 stops',
        min: 'min',
        walk: 'walk, 300 m',
        scheduled: 'Scheduled',
        also: 'Also at 13:28',
        arrival: 'arriving 12:35',
      },
      quizLabel: 'The unknown levels A–D',
      question: (letter) => `Level ${letter} = ?`,
      options: (letter) => `Level ${letter}`,
      answers: 'Answers',
      right: (name) => `Yes: ${name}.`,
      wrong: (name) => `No, not ${name}. Try again.`,
      showAll: 'Show all answers',
      hideAll: 'Hide the answers',
      more: 'The breakdown: levels of testing, what each one sees and how to choose',
      levels: {
        unit: 'Unit',
        integration: 'Integration',
        system: 'System',
        acceptance: 'Acceptance',
      },
      why: {
        A: 'The whole route from request to answer: 27 minutes, arriving 12:35, the "Scheduled" mark. The product as a whole is checked against the requirements.',
        B: 'A person at the stop, and the bus comes at 12:44. Did they get there on time? No: the bus came 16 minutes late.',
        C: 'Each number on its own: 12:25, 5 min, 12:28. And each one is right.',
        D: 'The seam between the train and the bus: 12:25 + 5 min = 12:30, but the bus leaves at 12:28. A transfer of minus two minutes.',
      },
      misses: "Doesn't see:",
      sections: {
        unit: {
          h: 'Unit testing: each number on its own',
          p: 'We check one function in isolation.',
          items: [
            ['walkTime(300 m)', '5 min ✓'],
            ['getDeparture(115, Høje Taastrup St.)', '12:28 ✓'],
            ['getArrival(RE, Høje Taastrup)', '12:25 ✓'],
          ],
          after: [],
          misses: ['what happens when these functions meet.'],
        },
        integration: {
          h: 'Integration testing: the numbers together',
          p: 'We check how the parts hand their results to each other.',
          items: ['arrival 12:25 + 5 min walk = 12:30', 'bus at 12:28'],
          after: [
            'A transfer of minus two minutes. A test that would catch it: "no route is offered if arrival + transfer + buffer > departure".',
          ],
          misses: ['whether the whole route is shown right: travel time, arrival, marks.'],
        },
        system: {
          h: 'System testing: the whole route',
          p: 'We check the whole app, from request to answer, against the requirements.',
          items: [
            'the route is shown in full: 27 min, arriving 12:35',
            'the bus says "Scheduled": there is no live data, and the app says so',
          ],
          after: ['Test: "without live data, times are marked as scheduled".'],
          misses: ['whether the requirements allow for a late bus.'],
        },
        acceptance: {
          h: 'Acceptance testing: a person at the stop',
          p: "We check whether the product solves the person's problem, not just whether it meets the spec.",
          items: [],
          after: [
            'The acceptance criterion "a passenger who follows the route arrives on time" is not met: the bus came 16 minutes late. The delay doesn\'t depend on the app, so only monitoring that compares planned departures with actual ones shows it.',
          ],
          misses: [],
        },
      },
      decideTitle: 'Levels of testing: where to look and which one for what',
      decideRows: {
        question: 'What I want to check',
        object: 'Under test',
        real: 'Real / Stage set (stubs, mocks)',
        basis: 'Checked against',
        who: 'Who',
        when: 'When: SDLC phase',
        trip: 'In our trip',
      },
      decide: {
        unit: {
          question: 'Does *one* rule or calculation work on its own? (For example: how long is a 300 m walk.)',
          object: 'one function or class, everything else replaced by stubs',
          real: 'Real: one function. Stage set: everything else, including the timetable.',
          basis: "the code and the developer's intent: what the function returns for a given input",
          who: 'developers, while writing the code',
          when: 'Development. The developer writes the test along with the code and runs it locally and in CI on every push. Results in seconds.',
          trip: '12:25, 5 min and 12:28 one by one: each number is right, the tests are green',
        },
        integration: {
          question: 'Do the *parts hand each other* the right data: format, units, time?',
          object: 'a seam: how one part hands its result to another, an outside provider included',
          real: 'Real: train and bus together. Stage set: the timetable provider (a recorded response).',
          basis: 'the agreement (contract) between the parts: format, units, time, rules',
          who: 'developers with QA',
          when: 'Development and build, then testing. Joins between modules are checked in CI on the pull request, before the merge. On the test environment (internal test), integration tests run next to the system tests: they check the joins you can only see on the built product, between your own services and with other systems, like the timetable feed.',
          trip: '12:25 + 5 min = 12:30, and the bus leaves at 12:28: a transfer of minus two minutes',
        },
        system: {
          question: 'Does the whole app, from request to answer, do what the *requirements* say?',
          object: 'the whole app from request to answer, as the user sees it',
          real: 'Real: the whole app. Stage set: only the live data.',
          basis: "the product's requirements and specification",
          who: 'QA (testers)',
          when: "Testing phase. A new feature is deployed to a test environment (internal test, staging) together with the whole product. The tester checks the feature against the requirements, and that it hasn't broken anything around it. Before the release, the whole product is run through again (regression).",
          trip: 'the route is shown in full: 27 min, arriving 12:35, and a "Scheduled" mark',
        },
        acceptance: {
          question: 'Does the person actually *reach their goal in the real world*?',
          object: "whether the product solves a person's problem in the real world",
          real: 'Real: everything, including the bus on the road. No stage set.',
          basis: 'the acceptance criterion: "whoever follows the route arrives on time"',
          who: 'product and users; after the release, monitoring',
          when: 'Acceptance before the release (UAT, a beta with real people), then maintenance: monitoring and feedback in production.',
          trip: 'a person at the stop, and the bus comes at 12:44',
        },
      },
      moral:
        'Green unit tests don\'t yet mean "the product works", and "it works" doesn\'t yet mean "it works the way it should".',
      debugTitle: 'Shall we debug?',
      debugIntro: 'Same trip, four new bugs. At which level would each be found?',
      debugLabel: 'Four new bugs',
      debugNext: '4 of 4. Shall we debug? ↓',
      debug: {
        walk: [
          'On foot',
          '`walkTime(300 m)` returns 50 minutes.',
          'A mistake inside one function: it divides by 6 instead of 60.',
        ],
        tz: [
          'Time zones',
          'The train arrival comes in UTC, the bus departure in local time. The app computes 11:25 + 5 = 11:30 and offers the 12:28 bus as an easy transfer.',
          'Each part is right, and the seam mixes units of time.',
        ],
        label: [
          'The label',
          'All times are right, but there is no "Scheduled" label, although there is no live data either.',
          'A gap against a requirement, visible only in the whole product.',
        ],
        live: [
          'Live',
          'The app shows the bus live at 12:31, and it comes at 12:44.',
          "The code is right about the data it got, and the person still isn't on time. The contract is worth a check too: how fresh the live data is.",
        ],
      },
      seriousTitle: 'And now, a bit more seriously',
      serious: [
        [
          'A rule nobody wrote down',
          "The minimum transfer time is a business rule. Our app has it written nowhere. So every unit test is green, and so are the tests an AI would generate for this code: they check the code against itself, not against the rule. No level catches a rule that exists only in someone's head. Write it down first: *arrival + transfer + buffer ≤ departure*. How many minutes of buffer is a product decision, not a test decision.",
        ],
        [
          'An invariant instead of an example',
          "An example test checks one transfer: 12:25 + 5 > 12:28. An invariant checks every one. A property-based test generates thousands of routes, and for each route offered, *arrival + transfer + buffer ≤ departure* must hold. If it doesn't, the generator shows the smallest route that breaks the rule.",
        ],
        [
          'One bug, two levels: keep the cheaper one',
          "The minus two minutes also shows up in a system test of the whole route. But there the test is slower, depends on data and, when it fails, doesn't say where the mistake is. One integration rule catches the same thing in milliseconds. Keep the higher level only if it guards a known seam, such as the real timetable format. And the other way round: if a bug was found high up, check which test is missing lower down.",
        ],
        [
          'Stage sets age: the contract with the provider',
          'In integration tests the timetable is a recorded response. The provider changes the format, the recording stays old, and the tests stay green. A contract test checks the agreement itself: format, freshness, how long the data is valid. The timetable and the live data are two different contracts. The "Scheduled" label shows where the time comes from: the timetable, not live data.',
        ],
        [
          '12:44: there is no pre-release level',
          "The bus being late doesn't depend on the code, so no test before release can catch it. Acceptance continues in production: monitoring counts what share of departures from this stop were more than 5 minutes off the timetable. If the share grows, the provider's timetable has drifted from reality, and the provider needs to be told.",
        ],
        [
          "The tool doesn't decide the level",
          'The level depends on two questions: what is real in the test, and what you compare the result with. The minus two minutes is an integration bug whether Vitest or Playwright caught it. A browser test with a stubbed timetable is not an acceptance test. E2E is a form of system testing, not a separate level. Acceptance doesn\'t mean "no bugs". It means the person reaches their goal, so a product with known minor bugs can still be accepted.',
        ],
      ],
      bonusTitle: 'A bonus for philologists',
      bonus: {
        unit: ['Spell-checker', 'each word on its own is spelled right.'],
        integration: ['Proofreading', 'the words together: agreement, punctuation, the joins between sentences.'],
        system: ['Editing', "the whole text against the author's intent."],
        acceptance: [
          'Reading',
          'does the reader understand the text and use it for its stated purpose: relaxing, learning and so on.',
        ],
      },
      istqbTitle: 'What ISTQB calls it',
      istqbLink: 'ISTQB Foundation Level syllabus v4.0, section 2.2.1 Test levels (PDF)',
      istqb:
        'ISTQB (Foundation Level v4) names five test levels: component, component integration, system, system integration and acceptance. Here both integrations share one letter: the seam with the timetable provider is system integration. "Unit" is the common name for component testing.',
    },
  },
  // The Playground /<lang>/sandbox/ (RSP-26): hands-on practice, safe to break; its first attraction is the curl
  // carousel /<lang>/sandbox/curl/. The Chrome DevTools labels on the carousel stay in English, as Chrome shows them.
  sandbox: {
    title: 'Playground · Mnemozoo',
    description: 'Practice for testers: a safe place to make mistakes and learn.',
    sign: 'Fun experiments',
    h1: 'Playground',
    name: 'Playground',
    curl: {
      title: 'The curl carousel · Playground · Mnemozoo',
      description:
        'Copy a request from Chrome DevTools as cURL, change it in the terminal and see how the server answers: 301 to 429.',
      name: 'The curl carousel',
      crumb: 'curl carousel',
      card: 'Copy a request from the browser, change it in the terminal and see how the server answers: from 301 to 429.',
      go: 'Ride the carousel →',
      art: 'A round carousel. Its riders are curl flags: i, L, v and a pair of curly braces, each waving a little flag.',
      lead: 'The form on the page checks the data in the browser, but the server must check it too. Here we go around the form: copy a request from DevTools, change it in the terminal and see what the server answers.',
      note: 'A practice ride. Copying is real: the command lands on your clipboard and works in a real terminal too. The browser, DevTools, the terminal and the server here are pretend: no request leaves the page.',
      presetsLabel: 'What we check',
      // review 1: the presets as a carousel, with ‹ › and a counter
      prevPreset: 'Previous preset',
      nextPreset: 'Next preset',
      count: (n, total) => `${n} / ${total}`,
      steps: ['Send the form', 'Copy as cURL', 'Change and run'],
      browser: 'Browser window with DevTools',
      folded: 'Browser and DevTools folded. The request is on your clipboard.',
      unfolded: 'Browser and DevTools',
      show: 'Show the browser',
      hide: 'Fold the browser',
      empty: 'No requests yet. Use the page above and the request appears here.',
      row: (name, status) =>
        `Request ${name}, status ${status}. Right-click, Shift+F10 or the ⋮ button opens its menu.`,
      more: 'Request menu',
      next: 'Next: right-click the request → Copy → Copy as cURL (bash)',
      closePane: 'Close the request pane',
      step2Title: 'Step 2: find the request in Network',
      step2:
        'Click the request to see Headers and Payload. Then right-click it (or ⋮, or Shift+F10) → Copy → Copy as cURL (bash).',
      step3Title: 'Step 3: paste the command into the terminal',
      pasteOk:
        'The command is on your clipboard. Click into the terminal and paste it: Cmd+V on a Mac, Ctrl+V on Windows and Linux. Or press Paste.',
      pasteFail:
        'The browser didn’t let the page use the clipboard. Press Paste and the command appears in the terminal.',
      changeTitle: 'Step 3: change the command and run it',
      noClip: 'Nothing copied yet: first copy the request in Network (Copy → Copy as cURL (bash)).',
      urlOnly: 'That copied only the address. The terminal needs the whole request: Copy → Copy as cURL (bash).',
      urlFail:
        'The browser didn’t let the page use the clipboard, so nothing was copied. The terminal needs the whole request anyway: Copy → Copy as cURL (bash).',
      cmd: 'Copy as cURL (cmd) is for the Windows Command Prompt. This terminal works like the one on a Mac: choose Copy as cURL (bash).',
      // review 15: the second row of 301 (the new page) was copied; the task needs the old link
      newPage:
        'That is already the new address, it answers 200 straight away. For this task copy the first request, the old link with status 301.',
      terminal: 'Terminal',
      command: 'curl command',
      placeholder: 'Paste the copied command here: Cmd+V or Ctrl+V',
      run: 'Run (Enter)',
      newline: 'Shift+Enter: new line, ↑: the last command',
      paste: 'Paste',
      wait: '60 seconds passed',
      waited: 'The pretend clock moved 60 seconds on.',
      noStatus: '# No status shown. Add -i right after curl.',
      errors: {
        empty: 'Type or paste a command first.',
        quote: 'The command has a quote that never closes. Check the end of --data-raw.',
        command: (w) => `zsh: command not found: ${w}`,
        url: 'curl: no URL specified',
        emulator: 'This is an emulator, and it can’t do that. Carry on in your own terminal 🙂',
      },
      // RSP-26 review 6: the creature card of the preset's code, under the task and in the Done message
      creature: (name) => `Creature card: ${name} →`,
      done: (code) => `Done: the server answered ${code}, not 500. That’s how it should be.`,
      still: (code) => `The server answered ${code}: the request is still correct. Change it the way the task asks.`,
      other: (code) =>
        `The server answered ${code}. Not a 500, good, but the task was about something else. Try again.`,
      blind: 'The answer came, but without -i you can’t see the status. Add -i right after curl.',
      // "Now on a real site" (review 2, 2026-12-13): where to copy (a tab per browser) and where to paste (terminals).
      real: {
        title: 'Now on a real site',
        lead: 'Where you copy depends on the browser, where you paste depends on the terminal.',
        tabs: 'Browser',
        steps: 'Steps',
        docs: 'Documentation',
        browsers: {
          chrome: {
            name: 'Chrome and Edge',
            steps: [
              'Open DevTools: F12 or Ctrl+Shift+I (on a Mac Cmd+Option+I), then the Network tab.',
              'Do the action on the page. The request appears in the list; the Fetch/XHR filter leaves only API calls.',
              'Right-click the request → Copy → Copy as cURL. On Windows there are two: Copy as cURL (bash) and Copy as cURL (cmd).',
            ],
          },
          firefox: {
            name: 'Firefox',
            steps: [
              'Open the Network Monitor: Ctrl+Shift+E (on a Mac Cmd+Option+E), or F12 and then Network.',
              'Do the action on the page. The request appears in the list; the XHR filter leaves only API calls.',
              'Right-click the request → Copy Value → Copy as cURL. On Windows there are two: Copy as cURL (POSIX) and Copy as cURL (Windows).',
            ],
          },
          safari: {
            name: 'Safari',
            steps: [
              'Once: Safari → Settings → Advanced → tick “Show features for web developers”.',
              'Open Web Inspector: Cmd+Option+I, then the Network tab, and do the action on the page.',
              'Right-click the request → Copy as cURL. Safari has no Copy submenu.',
            ],
          },
        },
        pasteTitle: 'Where to paste',
        terminals: [
          'macOS and Linux: Terminal. On a Mac the browser gives one variant, on Linux take bash (Chrome, Edge) or POSIX (Firefox).',
          'Windows, Command Prompt: take cmd (Chrome, Edge) or Windows (Firefox).',
          'Windows, Git Bash or WSL: take bash (Chrome, Edge) or POSIX (Firefox).',
          'Windows PowerShell: the copied command doesn’t paste as it is, and the word curl may be a different command there (Invoke-WebRequest). Use Command Prompt or Git Bash.',
        ],
      },
      // The carousel's flags (Maryna 2026-12-12): what each flag in js/curl-emu.js FLAGS does, same order.
      flags: {
        title: 'The carousel’s flags',
        lead: 'curl’s options are called flags. The carousel knows these: try them with any preset.',
        items: [
          'show the status and the response headers',
          'follow a redirect (301, 302) to the new address',
          'send another method',
          'add or change a header',
          'send a body (the method becomes POST)',
          'only the headers: the HEAD method, no body',
          'the whole exchange: what went out (>) and what came back (<)',
          'only the status code: handy in scripts and quick checks',
        ],
      },
      // The pretend pages the learner uses in step 1. Names of creatures and people stay as they are.
      pages: {
        add: {
          h: 'New creature',
          name: 'Name',
          code: 'HTTP code',
          send: 'Add the creature',
          sent: 'Creature added. Now look down, at Network.',
          check: 'The form: the code must be from 100 to 599. (This is a JavaScript check in the browser.)',
        },
        list: {
          h: 'Creatures in the enclosures',
          send: 'Refresh the list',
          sent: 'List refreshed. Look down, at Network.',
        },
        one: { h: 'Creature card', send: 'Open Teapot', sent: 'Card opened. Look down, at Network.' },
        me: {
          h: 'My profile',
          send: 'Open my profile',
          sent: 'Profile opened (you are signed in as Anna). Look down, at Network.',
        },
        admin: {
          h: 'Admin page',
          token: 'Anna, a normal user, has the token anna-7f3c.',
          send: 'Delete Owl',
          sent: 'Owl deleted (you are the admin). Look down, at Network.',
        },
        register: {
          h: 'Sign up',
          email: 'Email',
          password: 'Password',
          send: 'Create an account',
          sent: 'Account created. Look down, at Network.',
          taken: 'anna@zoo.example already has an account.',
        },
        login: {
          h: 'Sign in',
          user: 'User name',
          password: 'Password',
          send: 'Sign in',
          sent: 'Signed in. Look down, at Network.',
        },
        old: {
          h: 'An old link',
          link: 'Teapot (an old bookmark)',
          sent: 'The old address took you to the new page. Look down, at Network: filter Doc.',
        },
      },
      presets: {
        301: {
          chip: '301 old link',
          title: 'Old address: 301, and -L follows it',
          now: 'In Network copy the request with status 301, not the new page. Add -i right after curl and run it: you see 301 and Location. Then add -L too and run again: curl follows to the new page.',
        },
        304: {
          chip: '304 not modified',
          title: 'Nothing changed: 304 instead of the whole list',
          now: 'Open the Headers tab and find etag under Response Headers. Right after curl add the whole piece -i -H \'if-none-match: "v7"\', and don’t forget the space before the address. After the run: 304 and an empty body.',
        },
        400: {
          chip: '400 broken JSON',
          title: 'Broken JSON: 400, not 500',
          now: 'In --data-raw delete the closing } (or remove "name"), add -i right after curl and press Enter.',
        },
        401: {
          chip: '401 not signed in',
          title: 'No sign-in: 401 and no data',
          now: 'Delete the line with authorization (the -H and its quotes), add -i after curl and press Enter.',
        },
        403: {
          chip: '403 not allowed',
          title: 'An admin action as a normal user: 403',
          now: 'The command carries the admin token. Swap admin-91d2 for Anna’s token anna-7f3c, add -i after curl and press Enter.',
        },
        404: {
          chip: '404 no such id',
          title: 'An id that doesn’t exist: 404, not 500',
          now: 'In the address change 42 to 999999, add -i after curl and press Enter.',
        },
        405: {
          chip: '405 wrong method',
          title: 'A read-only list: 405 for DELETE',
          now: 'Add -i -X DELETE right after curl and press Enter.',
        },
        409: {
          chip: '409 already exists',
          title: 'An email that already has an account: 409',
          now: 'In --data-raw change the email to anna@zoo.example, add -i after curl and press Enter.',
        },
        415: {
          chip: '415 wrong type',
          title: 'Wrong content type: 415, not 500',
          now: 'Change application/json to text/plain (or delete that -H line), add -i after curl and press Enter.',
        },
        422: {
          chip: '422 past the form',
          title: 'Go around the form’s check: 422, never 500',
          now: 'The form doesn’t let 999 through, curl does. In --data-raw change 418 to 999, add -i after curl and press Enter.',
        },
        429: {
          chip: '429 too many',
          title: 'Too many attempts: 429 and Retry-After',
          now: 'Add -i after curl and run the command 6 times (↑ brings it back). The sixth gets 429. Press "60 seconds passed" and it works again; "user":"bob" has his own limit.',
        },
      },
    },
  },
  // The guest exhibition /<lang>/guests/ (RSP-165): other people's mnemonics, credited and linked, in our own words.
  // Tiles on /<lang>/guests/, a page per mnemonic /<lang>/guests/<id>/ (review 2–4). cards.<id>.letters: one
  // [translation, explanation] per letter of data/guests.js (en: the translation is the term itself, so it isn't shown).
  guests: {
    title: 'Guest exhibition · Mnemozoo',
    description:
      'Mnemonics and heuristics for testers by other authors: SPIES, SFDIPOT and SPIFFy, decoded and linked to their sources.',
    sign: 'A collection of favourite finds',
    h1: 'Guest exhibition',
    name: 'Guest exhibition',
    lead: 'Adélie and gentoo penguins bring smooth pebbles to the one they build a nest with. That’s where the word [pebbling](#pebbling) comes from: in neurodivergent communities it means a small gift without many words, like a meme, an article or a nice stone, that says “this reminded me of you”. Look, these are my pebbles: the best mnemonics and heuristics. Each card has the decoding, when to use it and, now and then, a tested prompt.',
    kinds: { i18n: 'Internationalization', exploratory: 'Exploratory testing', automation: 'Automation' },
    back: 'To the guest exhibition',
    tileBy: 'by', // before the author on a tile
    tileByFull: 'by', // what a screen reader says for tileBy
    say: 'Say it as',
    // before the name on a mnemonic's page (review 7: not the author of the source text), named as the author names it
    // (data/guests.js term; Maryna 2026-12-15)
    by: { mnemonic: 'Author of the mnemonic', heuristic: 'Author of the heuristic' },
    prompt: 'Prompt for an AI assistant',
    promptNote: {
      mnemonic:
        'An attempt to automate the check with this mnemonic, tried on Mnemozoo itself. Fill in the angle brackets before you send it.',
      heuristic:
        'An attempt to automate the check with this heuristic, tried on Mnemozoo itself. Fill in the angle brackets before you send it.',
    },
    skill: 'Ready-made skill for an AI assistant',
    skillNote: {
      // the skill's author by name (Maryna 2026-12-15: not "someone else's")
      mnemonic: (a) =>
        `${a}’s skill that uses this mnemonic among others. We tried it on Mnemozoo itself and liked the result.`,
      heuristic: (a) =>
        `${a}’s skill that uses this heuristic among others. We tried it on Mnemozoo itself and liked the result.`,
    },
    skillCharter: 'Our charter for the run. Fill in the angle brackets before you send it.',
    when: 'When to use',
    author: 'Source',
    noAuthor: 'We couldn’t find the author yet.',
    noAuthorAsk: 'Know who it is? Tell us.', // a mail link
    newTab: '(opens in a new tab)',
    toLab: 'DIY mnemonics live in the Lab.',
    toLabGo: 'To the Lab →',
    cards: {
      spies: {
        alt: 'The word SPIES in big letters under a lamp; a spy in a hat hides behind the narrow I, and a second pair of eyes glints inside the P.',
        when: 'Before a product goes out in a new language or to a new market.',
        letters: [
          [
            'Special Characters',
            'Extended Latin (ä, ł, ė), Cyrillic, CJK, emoji, quotes: do they survive fields, search, sorting and links?',
          ],
          [
            'Pages & Content',
            'Is everything translated, does longer text fit, is any text stuck in the code or in pictures?',
          ],
          ['Integrations', 'Do emails, PDFs, payments and other services keep the language and the letters?'],
          ['Error & Warning Messages', 'Messages are translated too, make sense and use the right plural forms.'],
          [
            'Special Formats',
            'Dates, times, numbers, currencies, addresses, phone numbers and units follow the local rules.',
          ],
        ],
      },
      sfdipot: {
        alt: 'The letters SFDIPOT as cable cars climbing a hill out of the wide open gate of a big brick depot; a conductor’s cap peeks out of the O, the T rings its bell, a bridge stands in the fog far away.',
        when: 'At the start of an exploratory session, or when you plan tests for a product you don’t know yet: it shows what you’ve missed.',
        letters: [
          ['Structure', 'What the product is made of: code, files, services, documents.'],
          ['Function', 'What the product does, error handling included.'],
          ['Data', 'What goes in and out, what is stored, what can be wrong.'],
          ['Interfaces', 'Every way in and out: screens, APIs, import and export.'],
          ['Platform', 'What it depends on outside: the system, the browser, other services.'],
          ['Operations', 'Who uses it and how: the usual, the rare and the extreme.'],
          ['Time', 'Fast or slow, at once or in turn, across time zones.'],
        ],
      },
      spiffy: {
        alt: 'The word SPIFFy in elegant italics: a bow tie on the I, a pocket square in the F, the tail of the y ends in a golden cane handle, a sparkle by the S.',
        when: 'When you write or review unit tests: run each one past the five qualities.',
        letters: [
          ['Small', 'Checks one small thing and is easy to read.'],
          ['Precise', 'When it fails, you know exactly what broke.'],
          ['Isolated', 'Needs no other test, no network, no database and no run order.'],
          ['Fast', 'Runs in milliseconds, so running it costs nothing.'],
          ['Frequently run', 'Runs after every change, not once a week.'],
        ],
      },
    },
  },
  // Home page /<lang>/ (RSP-156). Numbers come from site/data, so they stay true when cards or pairs are added.
  // Page for a missing address (RSP-148): /<lang>/404.html, served by Netlify with status 404.
  notFound: {
    title: '404: nothing lives here · Mnemozoo',
    h1: 'Nothing lives at this address',
    text: 'The page may have moved, or the address has a typo.',
    back: 'Back to the zoo →',
  },
  home: {
    title: 'Mnemozoo: tech zoo for your memory',
    description:
      'Forgetting is normal. Here rules turn into images and stories, and they’re easier to remember. A cosy place where it’s fine to get things wrong.',
    kicker: 'IT memo zoo',
    h1: 'Don’t ask the chatbot a third time.',
    h1Line2: 'Let your memory do the work.', // RSP-239: second line, in the brand mark colour
    lead: 'Forgetting is normal. Here rules turn into images and stories, and they’re easier to remember. A cosy place where it’s fine to get things wrong.',
    mapTitle: 'Zoo map',
    httpSign: 'Wild animals · open', // zone sign with its status (RSP-170)
    httpName: 'HTTP status codes',
    httpText: (n, first, last) =>
      `${n} creatures from ${first} to ${last}. A card for every code, practice in four modes, traps with codes people mix up.`,
    enter: 'Meet the residents →',
    // announcement sign (RSP-195): the date is the advent start (ADVENT_START), in the page language
    gitSign: (date) => `Pets · opening ${date}`,
    // from the advent start: the Git enclosure is open and links to the advent wall
    gitOpenSign: 'Pets · open',
    gitEnter: 'Open the advent calendar →',
    gitText: 'Git commands as everyday scenes. Open a new card every day.',
    pavilionSign: 'Themed pavilion', // singular: the sign hangs on the pavilion itself
    pairsName: 'Look-alike species',
    pairsText: 'Pairs people mix up: 401 and 403, 502 and 504. A rule and situations to sort them.',
    pairsLink: (n) => `${n} pairs in the HTTP enclosure →`,
    // the Lab and the guest exhibition on the zoo map (RSP-233); the guest exhibition is open since RSP-165
    labSign: 'The Lab · open',
    labName: 'DIY mnemonics',
    labText: 'Plus visualisations and translations.',
    labEnter: 'Enter the Lab →',
    guestSign: 'Guest exhibition · open',
    guestName: 'A collection of favourite finds',
    guestText: 'Look, my pebbles: pebbling',
    guestEnter: 'Visit the exhibition →',
    // the Playground on the zoo map (RSP-26)
    sandboxSign: 'Playground · open',
    sandboxName: 'Fun experiments',
    sandboxText: 'Safe practice: change a request and see how the server answers.',
    sandboxEnter: 'To the playground →',
    howTitle: 'How it works',
    steps: [
      ['Meet it', 'The creature’s card: what the code means, where you meet it and what to test.'],
      ['Practise', 'From picture to code and back. Two right answers in a row and the code gets a ✓.'],
      ['Don’t mix them up', 'Traps with look-alike codes: one rule and a few situations to sort.'],
    ],
    whyTitle: 'Why train your memory when there is AI?',
    why: [
      'It answers questions. But you can only ask about what you know exists. If a 429 flashes by in the logs and you know why exactly this status appears, you save a few questions and tokens.',
      'Mnemozoo trains exactly that: recognition. This site was made with AI too, but spotting a 429 in the logs is still up to you.',
    ],
    aboutTitle: 'About the project',
    aboutText: 'An independent QA project by Maryna Bortnyk.',
    // credit the CC BY 3.0 licence asks for (the Git logomark next to the git-scm.com links on git card pages)
    gitLogo: 'Git logo:',
  },
  // "Tools and Read more": labels for data/http/links.js TOOLS, in the same order.
  tools: ['Chrome DevTools: the Network panel', 'curl Tutorial'],
  // Git rubric (RSP-199, RSP-200): labels of the git card page, the household names of the git groups (data/git/groups.js),
  // and the card texts git.cards.<id> (scene title, caption, "$" line, page sections), added card by card with RSP-200.
  git: {
    ui: {
      back: 'Back to the advent calendar',
      does: 'What it does',
      tip: 'Tip',
      opts: 'Options',
      file: 'Lines in the file',
      cmds: 'Commands',
      careful: 'Careful',
      conf: 'Often confused with',
      // c = the list where git help shows the command's section, already as HTML (<code>git help -a</code>)
      help: (c) => `Section in ${c}`,
      // before `git help <command>`, the command's own manual
      // the command's manual on git-scm.com (2026-11-20): in the page language where git-scm.com has it, else English
      manual: 'git-scm.com',
      danger: 'Dangerous command',
      // heading of the outside links on a git card page
      // the strip of git's own documentation (RSP-221, Maryna 2026-11-22): under the three columns on wide screens
      docs: 'Documentation',
      // the day row under the card (RSP-226): n = advent day, date = the day it opens ("14 December")
      nav: {
        label: 'Advent days',
        day: (n) => `Day ${n}`,
        from: (date) => `from ${date}`,
        prev: 'Previous:',
        next: 'Next:',
      },
    },
    // the advent wall /<lang>/git/ (RSP-195): door labels for screen readers, the flags on the paper
    wall: {
      title: 'Git advent calendar',
      // n = the number of advent days (25 since 2026-11-17)
      lead: (date, n) => `${n} git commands, one door a day from ${date}. Missed days can be opened later.`,
      // why the cards are household (RSP-219, Maryna's text 2026-11-21; the four examples suggested by Claude)
      intro:
        'The official Git™ documentation is full of household words: the everyday commands are called “porcelain”, and everything that works beneath them is “plumbing”; unfinished work goes into a stash (`git stash`), dead branches get pruned (`git prune`), garbage gets collected (`git gc`), and something important gets a tag (`git tag`). That became the basis for learning git commands by association: household scenes and pets you can find on every card.',
      today: 'today',
      // short, it has to fit a small door on a phone (Maryna, 2026-11-17: «забули?»)
      missed: 'forgot?',
      // phone: the big door of today above the wall (prototype AdventPhone, 2026-11-17)
      todayHint: "Open today's door",
      // the legend above the wall (RSP-208): its name for screen readers; the group names come from git.groups
      legend: 'Groups',
      locked: (n, date) => `Day ${n}, opens ${date}`,
      // door names (RSP-198): the visible number and flag in the same order, so the name holds what the door shows
      paperToday: (n) => `Day ${n}, today, open the door`,
      paperMissed: (n) => `Day ${n}, forgot? Open the door`,
      bigToday: (n) => `Day ${n}, today. Open today's door`,
      open: (n, cmd) => `Day ${n}: ${cmd}, open the card`,
      revealed: (n, cmd) => `Day ${n}: ${cmd}. Press again to open the card.`,
    },
    groups: { start: 'Moving in', home: 'At home', visit: 'Visit', archive: 'Attic', post: 'Post' },
    // from the last advent day (RSP-197): what replaces the advent texts on the git page, the card pages and the home page
    after: {
      title: 'Git',
      // n = the number of git cards
      lead: (n) => `${n} git commands in five groups. Boop!`,
      sort: { label: 'Card order', process: 'By process', alphabet: 'Alphabetically', groups: 'By group' },
      // the plain explanation after a household group name: "Attic: commits, branches and tags"
      groups: {
        start: 'new repository',
        home: 'changes before a commit',
        visit: 'state and history',
        archive: 'commits, branches and tags',
        post: 'sync with a remote',
      },
      back: 'Back to all git cards',
      homeText: 'Git commands as everyday scenes.',
      homeEnter: 'See the git cards →',
    },
    cards: {
      // Pictures ready (RSP-191, RSP-192): only their text for now; the other card texts come with RSP-200.
      init: {
        title: 'An empty flat',
        line: 'Let’s start with a clean sheet.',
        move: '$ git init',
        hint: 'a new repository in the current folder',
        does: {
          text: 'Creates a new, empty repository in the current folder: the hidden `.git` folder where git keeps the whole history. The files in the folder stay as they are; git doesn’t track them yet. There are no commits yet, so `git branch` shows nothing: the branch appears with the first commit.',
          meta: 'A new flat: walls but no furniture yet, and the cat goes in first.',
        },
        tip: 'The project is already on GitHub or elsewhere? Then not init but `git clone <url>`: it creates the folder itself and brings the whole history.',
        opts: [
          {
            cmd: 'git init <folder>',
            text: '— creates a folder with that name (if it doesn’t exist yet) and the repository in it.',
            meta: 'You build a new flat and put up the nameplate at once.',
          },
          {
            cmd: 'git init -b main',
            text: '— sets the name of the first branch; without it git 2.43 uses `master` and shows a hint on how to change it.',
            meta: 'You choose what to call the first room.',
          },
        ],
        art: 'A grey cat stands on the threshold of a wide-open door and is the first to step into the empty flat: no furniture, only an empty frame on the wall. Behind it, a person with suitcases, one with a light-bulb sticker. By the door, a single new nameplate.',
      },
      gitignore: {
        title: 'Ketchup under your nose',
        line: 'Mum, where’s the ketchup?',
        move: '$ git check-ignore -v <file>',
        hint: 'which rule hides this file',
        does: {
          text: 'Not a command but a file in the repository root: a list of patterns (`*.log`, `node_modules/`, `.env`) that git doesn’t show among untracked files and doesn’t add with `git add .`. It only works for files git doesn’t track yet; `.gitignore` itself is committed so everyone shares the rules.',
          meta: 'The list on the fridge door: what not to notice, even if it stands right in front of you.',
        },
        tip: 'Already committed? `.gitignore` won’t hide it: first `git rm --cached <file>` — git stops tracking it and the copy on disk stays.',
        file: [
          {
            line: '*.log',
            text: 'A pattern: every file with this ending in any folder; a trailing `/` (`build/`) means folders only.',
            meta: 'Don’t notice any empty bottle, wherever it stands.',
          },
          {
            line: '!keep.log',
            text: 'A leading `!` brings back a file that a rule above hid.',
            meta: 'Except this one — keep it.',
          },
        ],
        opts: [
          {
            cmd: 'git add -f <file>',
            text: '— adds a file despite `.gitignore`; from then on git tracks it.',
            meta: 'You knowingly put in the basket what you usually don’t notice.',
          },
        ],
        art: 'On the wall, a portrait of a cat sitting with its back to its bowl of fish. A person stands at the open fridge, scratching their head and wondering where the ketchup is, while the ketchup bottle stands right in front of them on the middle shelf. A list hangs on the fridge door under a magnet.',
      },
      restore: {
        title: 'As in the photo',
        line: 'Careful, Mum is tidying — no responsibility for the consequences',
        move: '$ git restore <file>',
        hint: 'throw away the changes in a file',
        does: {
          text: 'Brings a file in the working tree back to its state in the index, that is, throws away changes not yet added. `git restore --staged <file>` works the other way round: takes the file out of the index and leaves the working tree as it is. Doesn’t change the commit history.',
          meta: 'Mum tidies the room to match the photo: whatever was half done is gone.',
        },
        tip: 'A path is required: `git restore .` restores the whole folder. This used to be `git checkout -- <file>`.',
        opts: [
          {
            cmd: 'git restore --staged <file>',
            text: '— takes the file out of the index (unstage); the changes in the working tree stay.',
            meta: 'You take a thing out of the basket but don’t put it away.',
          },
          {
            cmd: 'git restore --source <commit> <file>',
            text: '— takes the file from the given commit, e.g. `HEAD~1`.',
            meta: 'Tidying to an older photo.',
          },
        ],
        careful: [
          'Thrown-away changes are gone for good: they are neither in the history nor in `git reflog`.',
          'Before `git restore`, look at `git diff`. If it’s a pity to throw away, `git stash` first.',
        ],
        art: 'On the wall, a portrait of a rabbit that has chewed a slipper. Mum holds up a photo of the tidy shelf, "as it was", and firmly sweeps a half-done puzzle off the floor into a dustpan, the pieces flying in. A child in the doorway screams with arms up. On the right, the shelf already looks like the photo: neat boxes, the puzzle box among them.',
      },
      stash: {
        title: 'Guests at the door',
        line: 'A quick tidy-up!',
        move: '$ git stash',
        hint: 'put uncommitted work away',
        does: {
          text: 'Puts uncommitted changes in tracked files (both in the index and in the working tree) into a separate store and brings the working tree back to the last commit. You can take them out later, even on another branch.',
          meta: 'The doorbell rings: you stuff the unfinished things into the cupboard so the room looks tidy.',
        },
        tip: 'There can be several stashes: `git stash list` shows them all, `stash@{0}` is the newest.',
        opts: [
          {
            cmd: 'git stash pop',
            text: '— brings the last stash back into the working tree and removes it from the list; `git stash apply` brings it back but keeps it in the list.',
            meta: 'The guests have left — you take the sweater out of the cupboard.',
          },
          {
            cmd: 'git stash -u',
            text: '— also stashes new files git doesn’t track yet. A plain `git stash` leaves them in the working tree; files from `.gitignore` only `git stash -a` stashes.',
            meta: 'Into the cupboard goes what has no place of its own yet, too.',
          },
          {
            cmd: 'git stash -m "…"',
            text: '— a stash with a description, so you can find it later in `git stash list`.',
            meta: 'A note on the ball of yarn: what it is and why.',
          },
        ],
        careful: [
          '`git stash drop` and `git stash clear` delete stashes for good: they are not in `git reflog`.',
          'Before deleting, look inside: `git stash show -p`. Just dropped one? `git stash drop` prints the stash’s hash, and `git stash apply <hash>` still brings it back.',
        ],
        art: 'On the wall, a portrait of a hamster with stuffed cheeks. While the doorbell rings, a person on tiptoe hastily stuffs a sweater and a ball of yarn into the top cupboard, its door open towards us; identical mugs stand on the middle shelf.',
      },
      branch: {
        title: 'A new nameplate',
        line: 'Oh, this will be my room.',
        move: '$ git branch',
        hint: 'the list of branches, the current one with *',
        does: {
          text: 'Without arguments it lists the local branches and marks the current one with `*`. With a name it creates a new branch at the current commit but doesn’t switch to it: that’s `git switch`.',
          meta: 'You put a nameplate on the door of a new room but stay where you were.',
        },
        tip: 'Created a branch, but your commits still go to the old one? `git branch` is just the nameplate. To move over you need `git switch <branch>`; to create and move at once, `git switch -c <branch>`.',
        opts: [
          {
            cmd: 'git branch -a',
            text: '— also lists the remote branches (`remotes/origin/…`).',
            meta: 'The nameplates on all doors, the neighbours’ too.',
          },
          {
            cmd: 'git branch -m <new name>',
            text: '— renames the current branch.',
            meta: 'You rewrite the nameplate.',
          },
          {
            cmd: 'git branch -d <branch>',
            text: '— deletes the branch if it’s already merged; an unmerged one only `git branch -D <branch>` deletes.',
            meta: 'You take the nameplate off a room that has been emptied.',
          },
        ],
        art: 'On the wall, a portrait of a parrot on a perch. Two open doors side by side lead into two identical rooms with the same armchair and window; a runner on the floor forks to both doors. By the left door, an old nameplate; a person is putting up a new yellow nameplate by the right door.',
      },
      switch: {
        title: 'A new room',
        line: 'Time to move to another room',
        move: '$ git switch <branch>',
        hint: 'go to another branch',
        does: {
          text: 'Switches to another branch: the working tree and the index become as in its last commit. Uncommitted changes come along; if they clash with files on that branch, git stops and asks you to commit or stash them (`git stash`).',
          meta: 'You walk along the runner into another room, and whatever is in your hands comes with you.',
        },
        tip: '`git switch` took over part of the old `git checkout`, which both switches branches and restores files.',
        opts: [
          {
            cmd: 'git switch -c <branch>',
            text: '— creates a new branch and switches to it at once.',
            meta: 'You put up the nameplate and walk in.',
          },
          {
            cmd: 'git switch -',
            text: '— goes back to the previous branch.',
            meta: 'Back to the room you just left.',
          },
          {
            cmd: 'git switch --detach <commit>',
            text: '— goes to a commit without a branch (detached HEAD) to have a look; new commits here are easy to lose.',
            meta: 'You peek into the room from an old photo, but it’s no place to live.',
          },
        ],
        careful: [
          '`git switch --discard-changes <branch>` and `git switch -f <branch>` throw away uncommitted changes for good: they are neither in the history nor in `git reflog`.',
          'Without these options git stops on its own when the changes are in the way. If it’s a pity to throw away, commit or `git stash` first.',
        ],
        art: 'On the wall, a portrait of a parrot: of two perches, it sits on the upper one, the lower one is empty. Two open doors side by side lead into two identical rooms; a runner on the floor forks to both doors; the right door is yellow. A person strides from the left door into the right room, footprints on the runner lead from the left branch to the right one.',
      },
      clone: {
        title: 'Furnished flat',
        art: "A person with suitcases, one with a light-bulb sticker, stands at a wide-open door. Inside, the previous tenants' armchair is already there with a binder of old bills on it, and a portrait of two identical kittens hangs on the wall. By the door, a new name plate; the old one is falling off.",
        line: "Someone lived here; now it's my turn.",
        move: '$ git clone <url>',
        hint: 'a copy of a repository with all its history',
        does: {
          text: 'Copies a remote repository into a new folder: all the history and branches (as `origin/…`), and switches to the main branch. git remembers the address as `origin`, so `git fetch`, `git pull` and `git push` work later.',
          meta: 'You move into a furnished rented flat: whatever the previous tenants left is still there, even the binder of old bills.',
        },
        tip: "No project anywhere yet? Then not clone but `git init`: it creates an empty repository in the current folder. And fork is not a git command but a button on GitHub: a copy of someone else's repository in your account, which you then clone.",
        opts: [
          {
            cmd: 'git clone <url> <folder>',
            text: "— copies into a folder with your name instead of the repository's name.",
            meta: 'You choose what to write on the door of the new flat.',
          },
          {
            cmd: 'git clone -b <branch> <url>',
            text: '— switches straight to that branch instead of the main one.',
            meta: 'You walk straight into the room you need.',
          },
          {
            cmd: 'git clone --depth 1 <url>',
            text: '— only the last commit and only one branch; fast, but no history.',
            meta: 'A furnished flat, but without the binder of old bills.',
          },
        ],
      },
      status: {
        title: 'Three piles',
        art: 'A portrait of a cat with a magnifying glass on the wall. A person calmly looks at three piles of clothes: a sock, a sleeve and a towel stick out of the basket on wheels, worn clothes lie on the floor, and next to them lies a folded new shirt with a big shop tag.',
        line: "What have we got here? Let's check.",
        move: '$ git status',
        hint: 'what has changed and what goes into the commit',
        does: {
          text: "Shows the state of the working folder and the index: which changes are already prepared for the commit (staged), which are changed but not prepared yet, and which files git doesn't track (untracked). Changes nothing.",
          meta: "You sort things into three piles and look at what's where.",
        },
        tip: 'Run it before every `git add` and `git commit`: that way nothing extra gets into the commit.',
        opts: [
          {
            cmd: 'git status -s',
            text: '— a short form: just the files with short status marks (`M` modified, `A` added, `??` untracked, `U` conflict — resolve it, [etc.](#output)).',
            meta: 'The same overview, one line per thing.',
          },
          {
            cmd: 'git status --ignored',
            text: '— also shows the files that `.gitignore` hides.',
            meta: "You look where you usually don't.",
          },
        ],
      },
      add: {
        title: 'Into the basket',
        art: 'A portrait of a cat asleep in a basket on the wall. A person puts a blue bundle of things into the basket on wheels, which already holds a sock, a sleeve and a towel; a sweater and a sock still lie on the floor, not added.',
        line: 'Tidy up your room, please.',
        move: '$ git add .',
        hint: 'index all changes in the folder',
        does: {
          text: 'Adds the current state of a file to the index (staged): exactly this goes into the next commit. After `git add`, git starts tracking a new file.',
          meta: 'You put things in the basket to pack them into a box later.',
        },
        tip: 'Changed the file after `git add`? Add it again: the index holds the state from the moment you added it. And after a merge conflict, `git add <file>` is what marks the file as resolved.',
        opts: [
          {
            cmd: 'git add <file>',
            text: '— adds one file (or folder).',
            meta: 'One thing into the basket.',
          },
          {
            cmd: 'git add -p',
            text: "— shows the changes in pieces (hunks) and asks about each one; doesn't offer new (untracked) files.",
            meta: 'You go through the pile and put only what you need in the basket.',
          },
        ],
      },
      commit: {
        title: 'Labelled box',
        art: 'An attic. A stack of boxes, each with a picture label: a fir tree at the bottom, a Christmas bauble above. A person sticks a label with a little house on the new yellow box on top. An empty basket on wheels stands nearby; an old portrait of a squirrel holding a pine cone leans against the stack.',
        line: "What's in the box?",
        move: '$ git commit -m "…"',
        hint: 'the message right away, no editor',
        does: {
          text: "Saves the contents of the index as a new commit in the history of the current branch, with author, date and message. The working folder doesn't change; the commit stays local until you `git push`.",
          meta: 'You pack things into a box, label it and carry it up to the attic.',
        },
        tip: 'One commit, one idea; in the message write “why”, not only “what”.',
        opts: [
          {
            cmd: 'git commit -a',
            text: '— first adds the changes in tracked files by itself (modified and deleted), but not new files. Usually written together with the message: `git commit -am "…"`.',
            meta: 'The familiar goes to the attic, the new stays.',
          },
          {
            cmd: 'git commit --amend',
            text: "— replaces the last commit with a new one (with the current index and/or a new message). Don't do it with a commit you've already sent with `git push`.",
            meta: "You relabel the box from the attic before it's sent.",
          },
        ],
      },
      log: {
        title: 'Family album',
        art: 'An open family album with a green cover. Four photos, oldest first: a little house with a tree, a turtle, two people side by side, the sea and the sun; under each an unreadable caption and a date, from 09.11.1996 to 15.07.2007.',
        line: 'Would you like to see the album?',
        move: '$ git log',
        hint: 'the commit history, newest first',
        does: {
          text: 'Shows the commit history of the current branch, newest first: hash, author, date, message.',
          meta: 'You leaf through the album from the last photo back.',
        },
        tip: 'A long list opens in a pager: `q` to quit, `/` to search.',
        opts: [
          {
            cmd: 'git log --oneline',
            text: '— short hash and the first line of the message.',
            meta: 'Only the captions under the photos.',
          },
          {
            cmd: 'git log --graph',
            text: '— draws branches and merges with lines.',
            meta: 'A family tree instead of a pile of photos.',
          },
          {
            cmd: 'git log -p',
            text: '— shows the changes of each commit.',
            meta: 'Under every photo: what exactly changed.',
          },
          {
            cmd: 'git log -- <file>',
            text: '— only the commits that changed this file.',
            meta: 'All the photos of one person.',
          },
        ],
      },
      diff: {
        title: 'All according to plan?',
        art: 'A person in a room holds the floor plan of the flat and compares it with what they see. The plan has a round table, but in the room only its outline is left on the floor; on the plan the floor lamp is next to the armchair, in the room it is at the other end; the old armchair is the same. On the wall, a portrait of a chameleon holding a photo of itself in another colour, with a not-equal sign between them.',
        line: 'Spot three differences',
        move: '$ git diff',
        hint: 'changed, but not indexed yet',
        does: {
          text: "Shows line by line what changed: `-` a removed line, `+` an added one. Without options it compares the working folder with the index, i.e. shows the changes not yet added with `git add`; it doesn't show new (untracked) files.",
          meta: 'You compare “before” and “after” down to the smallest detail.',
        },
        tip: "After `git add`, a plain `git diff` is empty, but the changes haven't gone anywhere: they're in the index now, and `git diff --staged` shows them.",
        opts: [
          {
            cmd: 'git diff --staged',
            text: '— the index against the last commit, i.e. what goes into the next commit.',
            meta: 'You look into the basket before carrying it up to the attic.',
          },
          {
            cmd: 'git diff HEAD',
            text: '— all changes against the last commit, added and not.',
            meta: 'You compare the whole room with the latest photo in the album.',
          },
          {
            cmd: 'git diff --stat',
            text: '— only which files changed and how many lines.',
            meta: 'A list of differences without the details.',
          },
        ],
      },
      merge: {
        title: 'A new neighbour',
        line: 'Let’s try living together',
        move: '$ git merge <branch>',
        hint: 'join a branch into the current one',
        does: {
          text: 'Joins another branch’s commits into the current branch. If the current branch has had no new commits since, git simply moves it forward (fast-forward); otherwise it creates a merge commit with two parents. If both branches changed the same lines, git stops at a conflict and waits until it is resolved.',
          meta: 'Someone moves in with their boxes; where two identical kettles claim the same spot, you decide.',
        },
        tip: 'A conflict? Fix the marked files, then `git add <file>` and `git commit`. Changed your mind? `git merge --abort` puts everything back as it was before the merge.',
        opts: [
          {
            cmd: 'git merge --no-ff <branch>',
            text: '— always a merge commit, even when a fast-forward would do: the history shows the branch was separate.',
            meta: 'You can see what your neighbour moved in with.',
          },
          {
            cmd: 'git merge --squash <branch>',
            text: '— brings all the branch’s changes into the index as one change, with no merge commit and no link to the branch; then `git commit`.',
            meta: 'You unpack all your neighbour’s boxes and put the things into one box of your own.',
          },
          {
            cmd: 'git merge --abort',
            text: '— during a conflict, goes back to the state before the merge.',
            meta: 'The neighbour moves out with their things.',
          },
        ],
        art: "On the left, a smiling person comes in through the open front door carrying a box with a yellow label; a few more boxes like it already stand in the room. On the right, the host, hand at the chin, looks at the counter, where two identical kettles stand side by side, the host's light one and the newcomer's yellow one, with a question mark between them. On the shelf above the counter, the host's own boxes without labels. On the wall, a portrait of two cats, a grey one and a light one, sniffing nose to nose.",
      },
      fetch: {
        title: 'What did we get?',
        line: 'Shall we have a quick look at the presents under the tree?',
        move: '$ git fetch',
        hint: 'what’s new on the server, nothing changes on your side',
        does: {
          text: 'Downloads new commits and branches from the remote repository and updates `origin/…`. Your own branches and working tree don’t change: you can look at what’s new with `git log origin/main` and bring it in with `git merge` or `git rebase`.',
          meta: 'The presents are already under the tree: you may shake them and read the gift tags, but it’s too early to unwrap them.',
        },
        tip: 'A safe command: run it any time to find out what has changed on the server.',
        opts: [
          {
            cmd: 'git fetch --prune',
            text: '— removes local `origin/…` branches that are gone from the server.',
            meta: 'You throw away the tags of presents already taken.',
          },
          {
            cmd: 'git fetch --all',
            text: '— from every remote repository, not only `origin`.',
            meta: 'You check every place where presents might be hidden.',
          },
          {
            cmd: 'git fetch origin <branch>',
            text: '— only one branch.',
            meta: 'You shake just one present.',
          },
        ],
        art: "On the right, a Christmas tree with a star and wrapped presents with orange ribbons under it. A person on one knee by the tree holds one present to their ear and shakes it to guess what's inside, without unwrapping it. On the wall, a portrait of a dog with a present in its mouth.",
      },
      pull: {
        title: 'Unwrapping a present',
        line: 'Oh, I’ve never had one like this',
        move: '$ git pull',
        hint: 'get what’s new from the server and merge it at once',
        does: {
          text: 'This is `git fetch` followed at once by merging what came in into the current branch. If the histories have diverged (new commits both on the server and on your side), git 2.43 stops and asks you to choose: a merge or `git pull --rebase` (the `pull.rebase` setting); if a simple fast-forward is possible, it goes through without questions.',
          meta: 'The present wasn’t just brought in: you unwrap it right away, and it takes its place in your home.',
        },
        tip: 'Before `git pull`, commit or stash your changes (`git stash`): that makes a conflict easier to sort out if one happens.',
        opts: [
          {
            cmd: 'git pull --rebase',
            text: '— after the fetch, puts your local commits on top of the ones that came in; the history stays straight.',
            meta: 'Other people’s presents go on the pile first, yours on top.',
          },
          {
            cmd: 'git pull --ff-only',
            text: '— updates only when a simple fast-forward is possible; otherwise stops and changes nothing.',
            meta: 'You unwrap only if you’re sure there is room.',
          },
          {
            cmd: 'git pull origin <branch>',
            text: '— from one particular remote branch.',
            meta: 'You unwrap only the present from someone close.',
          },
        ],
        art: "On the left, a stack of the household's own packed things: boxes without colour, each with a picture label (a little house, a book, a cup). Next to them stand presents with orange ribbons; a person on their knees holds up a jumper just taken out of an open box, a ribbon hanging over its edge and crumpled paper nearby. On the right, a Christmas tree. On the wall, a portrait of a kitten pulling the orange ribbon off a present.",
      },
      push: {
        title: 'A full shelf',
        line: 'Time to send the presents',
        move: '$ git push',
        hint: 'send your commits to the server',
        does: {
          text: 'Sends your commits to the remote branch. If it has commits you don’t have, git rejects the push: first `git pull`, then `git push` again.',
          meta: 'You take your parcel to the post office, where everyone will see it.',
        },
        tip: 'After a push everyone sees the commits: don’t rewrite them (`git commit --amend`, `git rebase`), or you’ll have to send them by force.',
        opts: [
          {
            cmd: 'git push -u origin <branch>',
            text: '— the first push of a new branch: remembers which remote branch yours goes with, so from then on `git push` is enough.',
            meta: 'The post office remembers your address.',
          },
          {
            cmd: 'git push --force-with-lease',
            text: '— overwrites the remote branch only if nobody else has added new commits there.',
            meta: 'You swap your parcel after checking that nobody has put theirs next to it.',
          },
          {
            cmd: 'git push origin --delete <branch>',
            text: '— deletes the branch on the server.',
            meta: 'You take your name off the letterbox.',
          },
        ],
        careful: [
          '`git push --force` overwrites the remote branch: other people’s commits that you don’t have disappear from the server.',
          'If you really must rewrite, use `git push --force-with-lease`, and never on a shared branch (`main`).',
        ],
        art: "A shared shelf at the post office, full of other people's parcels with addresses and stamps, a sign with an envelope above it. A person on the left shoves their own parcel with an orange ribbon onto the full shelf with all their strength, and at the other end someone else's parcel falls to the floor. On the wall, a portrait of a carrier pigeon with a letter.",
      },
      show: {
        title: 'One photo',
        line: 'That day when',
        move: '$ git show <commit>',
        hint: 'one commit in full',
        does: {
          text: 'Shows one object: for a commit, its author, date, message and changes (the diff); the first 7 characters of the hash are enough. Without arguments it shows the latest commit (`HEAD`). Changes nothing.',
          meta: 'You take one photo out of the family album and look at it closely, date and all.',
        },
        tip: '`git log` to find a commit, `git show <hash>` to look at it.',
        opts: [
          {
            cmd: 'git show <commit>:<file>',
            text: '— the file as it was in that commit.',
            meta: 'What the room looked like that day.',
          },
          {
            cmd: 'git show --stat <commit>',
            text: '— only the list of changed files and how many lines changed.',
            meta: 'Only the caption under the photo.',
          },
        ],
        art: "An open family album with a green cover on a table; in one place only the photo corners and the date 25.12.2026 are left, the photo is gone. A person stands next to it and looks at that photo up close: two people on either side of a Christmas tree, the same date below. On the wall, a portrait of a dog with a green winner's rosette, as at a dog show.",
      },
      revert: {
        title: 'The old wallpaper',
        line: 'The old ones were better. Let’s put them back.',
        move: '$ git revert <commit>',
        hint: 'a new commit that undoes an old one',
        does: {
          text: 'Creates a new commit that undoes the changes of the given commit; an editor opens for its message. The history isn’t rewritten, so this is the safe way to undo something already sent with `git push`.',
          meta: 'You don’t strip the new wallpaper: you paste the old pattern over it as a new layer.',
        },
        tip: 'A commit nobody has seen yet can also be removed with `git reset`; one that’s already on the server, only with `git revert`. A merge commit is undone with `git revert -m 1 <merge-commit>`, where 1 is the number of the branch you go back to (usually the main one).',
        opts: [
          {
            cmd: 'git revert --no-edit <commit>',
            text: '— the same, with the default message “Revert "…"”, without the editor.',
            meta: 'You paste straight away, no trying it on.',
          },
          {
            cmd: 'git revert HEAD',
            text: '— undoes the latest commit.',
            meta: 'You redo only the last strip.',
          },
          {
            cmd: 'git revert --no-commit <commit>',
            text: '— undoes the changes in the working tree and the index without a commit, so several undos can go into one commit.',
            meta: 'You take down several strips and repaper them in one go.',
          },
        ],
        art: 'On the left of the wall, the old wallpaper with wavy stripes; on the right, the new one with dots. A person on a stool pastes the old wavy pattern again over the new wallpaper: one yellow strip is already up, the lower end of the next one is still in their hand; its edge shows the new wallpaper stays underneath. On the floor, a bucket of paste with a brush. On the wall, a portrait of a yellow crab with an arrow pointing left.',
      },
      'cherry-pick': {
        title: 'Grandma’s recipe',
        line: 'Oh, my favourite pie. I must copy it for myself',
        move: '$ git cherry-pick <commit>',
        hint: 'a copy of one commit in the current branch',
        does: {
          text: 'Takes the changes of one commit from another branch and applies them to the current one as a new commit, with a new hash. The original stays on its branch.',
          meta: 'You copy one recipe from grandma’s notebook into yours; grandma still has it too.',
        },
        tip: 'A conflict? Fix it, `git add <file>`, then `git cherry-pick --continue`. Changed your mind? `git cherry-pick --abort`.',
        opts: [
          {
            cmd: 'git cherry-pick <from>..<to>',
            text: '— several commits in a row, without `<from>` itself.',
            meta: 'Several recipes in a row.',
          },
          {
            cmd: 'git cherry-pick -x <commit>',
            text: '— adds the line “(cherry picked from commit …)” to the message.',
            meta: 'You write under the recipe: “from grandma”.',
          },
          {
            cmd: 'git cherry-pick -n <commit>',
            text: '— brings the commit’s changes into the working tree and the index without a commit, so you can adjust them or collect several into one commit.',
            meta: 'You copy the recipe and add your own changes before writing it out neatly.',
          },
        ],
        art: "Two open recipe notebooks on a table. On the left, grandma's: big and old, with a worn cover and a ribbon bookmark; a pot on one page, a cherry pie on the other. On the right, a smaller spiral notebook with a yellow cover: a bowl with chopsticks on one page and the same pie, still half drawn, on the other. A person stands in front of the table, leaning over their own notebook, copying the pie with a pen. On the wall, a portrait of a thrush with two yellow cherries in its beak.",
      },
      reset: {
        title: 'Tree or bin',
        line: 'This one on the tree, this one in the bin. Just don’t mix them up',
        move: '$ git reset HEAD~1',
        hint: 'take off the last commit, the changes stay in the files',
        does: {
          text: 'Moves the current branch to another commit (for example, `HEAD~1` is one back). What happens to the changes of the removed commits depends on the mode: with `git reset --soft` they stay in the index, with the default `git reset` only in the working tree, with `git reset --hard` they are gone.',
          meta: 'You unpack a box from the attic: some things go on the tree, some into the bin.',
        },
        tip: 'With a file instead of a commit, `git reset <file>` just takes the file out of the index, like `git restore --staged <file>`.',
        opts: [
          {
            cmd: 'git reset --soft HEAD~1',
            text: '— takes off the last commit; the changes stay in the index, ready for a new commit.',
            meta: 'The bauble stays in the box, close at hand.',
          },
          {
            cmd: 'git reset --hard HEAD~1',
            text: '— takes off the commit and wipes the changes in the index and the working tree.',
            meta: 'The bauble goes into the bin.',
          },
        ],
        careful: [
          '`git reset --hard` wipes uncommitted changes for good.',
          'Removed commits can still be found in `git reflog` until git cleans them up. Don’t take commits that are already on the server off with `git reset`: for those there is `git revert`.',
        ],
        art: 'At home, a decorated Christmas tree, an open yellow box from the attic under it. A person stands between a bin and the tree: with one hand they hang a whole bauble on the tree, with the other they drop a broken one into the bin. On the wall, a portrait of a goldfish in a bowl.',
      },
      reflog: {
        title: 'The bauble list',
        line: 'Small baubles: there were 10, now there are 8',
        move: '$ git reflog',
        hint: 'where HEAD has been, step by step',
        does: {
          text: 'Shows the local log of every place `HEAD` has been, newest first: commits, branch switches, `git reset`, `git rebase`. That’s how you find a commit that has vanished from `git log`.',
          meta: 'The list records every change: there were 10 baubles, now there are 8, and you can see when two went missing.',
        },
        tip: 'The reflog is local and temporary: the server doesn’t have it, and git clears old entries over time (by default after 90 days, entries about unreachable commits after 30).',
        opts: [
          {
            cmd: 'git reflog show <branch>',
            text: '— the log of one branch.',
            meta: 'Only the line about the small baubles.',
          },
          {
            cmd: 'git branch <name> HEAD@{2}',
            text: '— brings a lost commit back as a new branch.',
            meta: 'The list shows you when everything was still in place.',
          },
        ],
        art: 'At home, a decorated Christmas tree, and in the corner a bin with a broken bauble in it. A person by the tree reads a list on a green clipboard: each line has a small bauble and tally marks, one line is circled; the person glances at the tree and counts. On the wall, a portrait of a rat on the rim of a bin.',
      },
      rebase: {
        title: 'A new base',
        line: 'Let’s stack them nicely so they don’t fall!',
        move: '$ git rebase main',
        hint: 'your commits on top of a fresh main',
        does: {
          text: 'Moves the commits of the current branch as if it had started from another place (for example, a newer `main`): each commit is applied again and gets a new hash. The history becomes straight, with no merge commits.',
          meta: 'A new box was slipped under yours, and you stack yours on top again, carefully, so they don’t fall.',
        },
        tip: 'A conflict? Fix it, `git add <file>`, then `git rebase --continue`. Changed your mind? `git rebase --abort`.',
        opts: [
          {
            cmd: 'git rebase -i HEAD~3',
            text: '— opens a list of the last three commits: squash, reword, drop, reorder.',
            meta: 'You restack the top three boxes.',
          },
          {
            cmd: 'git rebase --abort',
            text: '— cancels a rebase halfway.',
            meta: 'You put the boxes back the way they were.',
          },
        ],
        careful: [
          'A rebase rewrites commits: if they have already been sent (`git push`), your history will part from everyone else’s.',
          'Rebase only your own commits that haven’t been sent yet. If something goes wrong, the old state is in `git reflog`.',
        ],
        art: "An attic. A stack of boxes with picture labels: books at the bottom, above them a newer box with a Halloween pumpkin, and on top a person carefully sets two yellow boxes, one with a birthday cake and one with a teddy bear, steadying them so they don't fall. On the wall, a portrait of a grey cat sitting on boxes.",
      },
      blame: {
        title: 'The list on the fridge',
        line: 'Who’s bringing the grapes?',
        move: '$ git blame <file>',
        hint: 'who changed each line, and when',
        does: {
          text: 'For each line of a file, shows in which commit, when and by whom it was last changed. Changes nothing.',
          meta: 'Next to each line of the dinner list, the little face of whoever added it: you know whom to ask.',
        },
        tip: 'Found the commit? Look at it in full: `git show <hash>`. “Blame” here isn’t about fault, it’s about whom to ask about a line.',
        opts: [
          {
            cmd: 'git blame -L 10,20 <file>',
            text: '— only lines 10 to 20.',
            meta: 'You look only at the grapes line.',
          },
          {
            cmd: 'git blame -w <file>',
            text: '— ignores whitespace changes.',
            meta: 'A line where only the indent was fixed still belongs to its first author.',
          },
          {
            cmd: 'git blame <commit> -- <file>',
            text: '— the file as it was at the given commit.',
            meta: 'The list as it was yesterday.',
          },
        ],
        art: 'A list of who brings what to the dinner hangs on the fridge under a green magnet: each line starts with a picture of the item, is written in different handwriting and ends with the little face of whoever added it; the same faces hang as photo magnets on the freezer door. A person holds a magnifying glass over the end of the green grapes line, and the glass shows a face with a bow. An empty shopping bag at their feet. On the wall, a portrait of a dog with a green sock in its mouth.',
      },
      bisect: {
        title: 'The dead bulb',
        line: 'Ah, there’s the problem',
        move: '$ git bisect start',
        hint: 'start looking for the commit that broke it',
        does: {
          text: 'Finds the commit that broke something by halving: you say where it still worked (`git bisect good <commit>`) and where it no longer does (`git bisect bad`), git checks out the commit in the middle, you test it and report. In a few steps the guilty commit is found.',
          meta: 'The fairy lights are out: you check one half, then half of what’s left, and so on down to that one bulb.',
        },
        tip: 'At the end, `git bisect reset` takes you back to the branch where the search began.',
        opts: [
          {
            cmd: 'git bisect run <command>',
            text: '— git runs the command at every step and reads its exit code: 0 is “good”, 125 is “skip”, 1 to 124 and 126–127 are “bad”, above 127 stops the search.',
            meta: 'You test the bulbs with a tester, not by eye.',
          },
          {
            cmd: 'git bisect skip',
            text: '— this commit can’t be tested (for example, it doesn’t build): git takes a neighbouring one.',
            meta: 'A bulb won’t screw in, so you take the next one.',
          },
          {
            cmd: 'git bisect reset',
            text: '— ends the search and returns to the starting branch.',
            meta: 'You hang the lights back up.',
          },
        ],
        art: 'A garland hangs across the wall on two nails, and none of it lights up. Under the left half and the next quarter, brackets with ticks: those parts are checked, with green clothes pegs at their borders. A person has taken a bulb out of the remaining part and holds it up to the light: the glass is dark, the filament broken; a spare bulb in the other hand. On the wall, a portrait of a guinea pig chewing the garland wire.',
      },
      tag: {
        title: 'A label on the jar',
        line: 'Easier to find',
        move: '$ git tag v1.0',
        hint: 'a mark on the current commit',
        does: {
          text: 'Puts a permanent mark on a commit, usually a version number (`v1.0`). Unlike a branch, a tag doesn’t move with new commits: it always points at the same commit.',
          meta: 'Among identical jars of jam, you stick a label on your favourite one, so it’s easier to find later.',
        },
        tip: 'A plain `git push` doesn’t send tags: you need `git push origin v1.0` or `git push --tags`.',
        opts: [
          {
            cmd: 'git tag',
            text: '— lists the tags.',
            meta: 'You look over all the labelled jars.',
          },
          {
            cmd: 'git tag -a v1.0 -m "…"',
            text: '— an annotated tag with an author, a date and a message, for releases.',
            meta: 'A label with the year and who made the jam.',
          },
          {
            cmd: 'git tag -d v1.0',
            text: '— deletes the tag locally; it stays on the server until you run `git push origin --delete v1.0`.',
            meta: 'You peel the label off your own jar.',
          },
        ],
        art: 'A pantry rack full of identical jars of jam under cloth covers; two jars have light labels, 2024 and 2025. A person on one knee by the rack presses a yellow 2026 label onto the newest jar on the bottom shelf. A roll of yellow labels nearby. On the wall, a portrait of a dog with a yellow address tag on its collar.',
      },
    },
  },
};
