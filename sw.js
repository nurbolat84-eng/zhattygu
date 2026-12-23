/* Интернетсіз де ашылуы үшін: бет алдымен желіден, желі жоқта көшірмеден алынады */
const BIG = ["man-1.js", "img-1/arms.webp", "img-1/bandpress.webp", "img-1/bandrdl.webp", "img-1/bandrow.webp", "img-1/bridge.webp", "img-1/bridge1.webp", "img-1/bulg.webp", "img-1/cat.webp", "img-1/chair.webp", "img-1/chest.webp", "img-1/child.webp", "img-1/dbsplit.webp", "img-1/dead.webp", "img-1/decl.webp", "img-1/fold.webp", "img-1/gob-bag.webp", "img-1/gob.webp", "img-1/hang.webp", "img-1/hinge.webp", "img-1/incl.webp", "img-1/knee.webp", "img-1/lungeS.webp", "img-1/march.webp", "img-1/neg.webp", "img-1/pike.webp", "img-1/plank.webp", "img-1/plank1.webp", "img-1/plankk.webp", "img-1/press-bag.webp", "img-1/press.webp", "img-1/prone.webp", "img-1/pull.webp", "img-1/push.webp", "img-1/rdl-bag.webp", "img-1/rdl.webp", "img-1/rdl1.webp", "img-1/rev.webp", "img-1/row-bag.webp", "img-1/row.webp", "img-1/row1-bag.webp", "img-1/row1.webp", "img-1/side.webp", "img-1/sidek.webp", "img-1/slowsquat.webp", "img-1/split.webp", "img-1/squat.webp", "img-1/swing.webp", "img-1/wall.webp"];
const N = 'zhattygu-2', CORE = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(N).then(c => c.addAll(CORE)).then(() => caches.open(N)).then(c => Promise.allSettled(BIG.map(f => c.add(f)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('zhattygu-') && n !== N).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return;
  const save = r => { if (r.ok) { const c = r.clone(); caches.open(N).then(x => x.put(e.request, c)); } return r; };
  /* Үш өлшемді адам мен суреттер бір рет жүктеледі: атауындағы нөмір өзгергенде ғана жаңарады */
  const big = /\/(man-\d+\.js|img-\d+\/[^/]+)$/.test(u.pathname);
  if (font || big) e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(save)));
  else e.respondWith(fetch(e.request).then(save).catch(() => caches.match(e.request).then(h => h || caches.match('./'))));
});
