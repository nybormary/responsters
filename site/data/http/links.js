// "Tools and Read more" on the card detail (RSP-105): general tools, per-code RFC sections, extra links.
// The first tool is the visitor's browser's Network docs (RSP-26 review 12): the page is built with Chrome's, and
// js/site.js swaps in Firefox's or Safari's for those browsers (one link instead of one per browser).
export const DEVTOOLS = {
  chrome: { u: 'https://developer.chrome.com/docs/devtools/network/reference', name: 'Chrome DevTools' },
  firefox: { u: 'https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/', name: 'Firefox DevTools' },
  safari: { u: 'https://support.apple.com/guide/safari-developer/devcb5007d06/mac', name: 'Safari Web Inspector' },
};
export const TOOLS = [
  { u: DEVTOOLS.chrome.u, devtools: true },
  { u: 'https://curl.se/docs/tutorial.html' }, // RSP-176: curl (open source, from Sweden) with DevTools Copy as cURL
]; // labels: i18n/<lang>.js tools, same order; the DevTools label starts with "Chrome DevTools", swapped per browser
// RSP-176: "What to test" items the curl carousel practises (RSP-26): code → [item index, preset of /<lang>/sandbox/curl/].
// Every preset has its card here (RSP-271); scripts/check-locales.mjs fails when one is missing.
export const TRY = {
  301: [0, '301'],
  304: [0, '304'],
  400: [0, '400'],
  401: [0, '401'],
  403: [2, '403'],
  404: [1, '404'],
  405: [0, '405'],
  409: [0, '409'],
  415: [0, '415'],
  422: [0, '422'],
  429: [0, '429'],
  500: [1, '422'],
};
// RSP-105: per-code official sources. [RFC number, section]; MDN uses the code itself.
export const REF = {
  102: ['2518', '10.1'],
  200: ['9110', '15.3.1'],
  201: ['9110', '15.3.2'],
  204: ['9110', '15.3.5'],
  301: ['9110', '15.4.2'],
  302: ['9110', '15.4.3'],
  304: ['9110', '15.4.5'],
  400: ['9110', '15.5.1'],
  401: ['9110', '15.5.2'],
  403: ['9110', '15.5.4'],
  404: ['9110', '15.5.5'],
  405: ['9110', '15.5.6'],
  408: ['9110', '15.5.9'],
  409: ['9110', '15.5.10'],
  413: ['9110', '15.5.14'],
  415: ['9110', '15.5.16'],
  418: ['9110', '15.5.19'],
  422: ['9110', '15.5.21'],
  429: ['6585', '4'],
  500: ['9110', '15.6.1'],
  502: ['9110', '15.6.3'],
  503: ['9110', '15.6.4'],
  504: ['9110', '15.6.5'],
};
// Extra per-code links: {401:[{u:'https://…', label:{en:'…', uk:'…'}}]}; a missing language shows the English label.
export const MORE = {};
