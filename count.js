/* Visit counter for this site.
   It tells our own counter which part of the site was opened and what kind of place
   linked here (a search engine, a social site, another website, another page of this
   site, or nothing). On the "page not found" page it sends a "404" mark instead of the
   part of the site, so nothing typed in the address is sent.
   No cookies. No ID for you or your device. It saves nothing on your device and
   reads nothing saved on it. It stays off when the browser asks not to be tracked. */
(function () {
  'use strict';

  // The counter's address. Empty means "not switched on yet": nothing is read or sent.
  var ENDPOINT = 'https://visit-counter.tally-j2ha72.workers.dev/v';

  // Well-known search sites, and social, video and chat sites. Everything else is "other".
  var SEARCH = /^(www\.)?(google\.[a-z.]{2,6}|bing\.com|duckduckgo\.com|ecosia\.org|startpage\.com|qwant\.com|kagi\.com|baidu\.com|yandex\.[a-z.]{2,6})$|^search\.(yahoo|brave)\.com$|\.search\.yahoo\.com$/;
  var SOCIAL = /(^|\.)(facebook\.com|instagram\.com|threads\.(net|com)|x\.com|twitter\.com|t\.co|reddit\.com|tiktok\.com|pinterest\.[a-z.]{2,6}|linkedin\.com|lnkd\.in|youtube\.com|youtu\.be|twitch\.tv|bsky\.app|discord\.com|whatsapp\.com|wa\.me|t\.me|telegram\.org|snapchat\.com)$/;

  // What kind of place linked here. This is worked out here, in the browser,
  // so the name of the linking website is never sent to the counter.
  function kindOf(referrer) {
    if (!referrer) return '';
    var host;
    try {
      host = new URL(referrer).hostname.toLowerCase();
    } catch (e) {
      return '';
    }
    if (host.replace(/^www\./, '') === location.hostname.replace(/^www\./, '')) return 'self';
    if (SEARCH.test(host)) return 'search';
    if (SOCIAL.test(host)) return 'social';
    return 'other';
  }

  try {
    if (!ENDPOINT) return;
    // Only on the live site, never on a test copy. (The www address redirects here.)
    if (location.hostname !== 'thomasanakin.com') return;
    // Automated browsers are not visitors.
    if (navigator.webdriver) return;
    // The browser says "do not track me": stay off.
    if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

    // The 404 page marks itself with data-page="404".
    var tag = document.currentScript;
    var kind = (tag && tag.getAttribute('data-page')) || '';

    // Only the first part of the address, for example "tennis". Nothing after it,
    // and nothing at all on the 404 page, where the address can be anything typed.
    var part = kind === '404' ? '' : location.pathname.split('/')[1] || '';
    if (!/^[A-Za-z0-9._-]{0,60}$/.test(part)) part = 'other';

    var message = JSON.stringify({ p: part, r: kindOf(document.referrer), k: kind });
    var send = function () {
      fetch(ENDPOINT, {
        method: 'POST',
        body: message,
        headers: { 'Content-Type': 'text/plain' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        keepalive: true
      }).catch(function () {});
    };

    // A page the browser loads ahead of time is counted only if it is really shown.
    if (document.prerendering) document.addEventListener('prerenderingchange', send, { once: true });
    else send();
  } catch (e) {
    // Counting must never break a page.
  }
})();
