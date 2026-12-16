/* Service worker – Mes Finances : fonctionnement hors connexion + rappels application fermée.
 * Généré à la compilation (vite.config.ts). Stratégie « réseau d'abord » pour la page : avec internet,
 * la dernière version publiée est chargée ; sans internet, la copie en cache prend le relais.
 * Version « pour-github » : ce fichier ne change plus d'une version à l'autre (seul index.html change). */
const VERSION = 'fp-stable-1';
const SHELL = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'fp-settings' && k.startsWith('fp-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const save = res => { if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request.mode === 'navigate' ? './index.html' : e.request, copy)); } return res; };
  // Page : réseau d'abord (4 s maximum, pour les connexions lentes), sinon copie en cache
  if (e.request.mode === 'navigate') {
    const cached = () => caches.match('./index.html').then(r => r || caches.match(e.request));
    e.respondWith(new Promise(resolve => {
      let done = false; const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const timer = setTimeout(() => cached().then(finish), 4000);
      fetch(e.request, { cache: 'no-store' }).then(res => { clearTimeout(timer); finish(save(res)); })
        .catch(() => { clearTimeout(timer); cached().then(r => r ? finish(r) : finish(Response.error())); });
    }));
    return;
  }
  // Autres fichiers : copie en cache immédiate, mise à jour en arrière-plan
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => {
    const net = fetch(e.request).then(save).catch(() => r);
    return r || net;
  }));
});

async function readSummary() { try { const c = await caches.open('fp-settings'); const r = await c.match('/fp-settings.json'); return r ? await r.json() : null; } catch (e) { return null; } }
async function writeSummary(s) { try { const c = await caches.open('fp-settings'); await c.put('/fp-settings.json', new Response(JSON.stringify(s), { headers: { 'Content-Type': 'application/json' } })); } catch (e) { /* rien */ } }
const hm = s => { const [h, m] = (s || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
async function maybeNotify() {
  const s = await readSummary(); if (!s || !s.notifications || !s.notifications.enabled) return;
  if ((await self.clients.matchAll({ type: 'window' })).some(c => c.visibilityState === 'visible')) return; // l'application ouverte gère elle-même les rappels
  const n = s.notifications; const now = new Date(); const mins = now.getHours() * 60 + now.getMinutes();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const opts = (body, tag, open) => ({ body, tag, icon: './icon-192.png', badge: './icon-192.png', data: { open } });
  n.notified = n.notified || [];
  if (mins >= hm(n.morning) && n.lastMorning !== today && !(s.checkedToday && s.today === today)) { n.lastMorning = today; await self.registration.showNotification('Contrôle des soldes', opts('Bonjour ! Vérifiez vos soldes du jour en 1 minute.', 'fp-morning', 'plus/controle')); }
  if (mins >= hm(n.start) && mins <= hm(n.end) && Date.now() - (n.lastReminder || 0) >= n.every * 3600000) { n.lastReminder = Date.now(); await self.registration.showNotification('Saisie des mouvements', opts('Une dépense ou une entrée à enregistrer ?', 'fp-reminder', 'nouvelle')); }
  if (mins >= hm(n.morning) && s.validUntil >= today) for (const d of s.due || []) {
    if (n.notified.includes(d.tag) || d.date > today) continue;
    n.notified.push(d.tag); await self.registration.showNotification(d.title, opts(d.body, d.tag, 'accueil'));
  }
  await writeSummary(s);
}
self.addEventListener('periodicsync', e => { if (e.tag === 'fp-reminders') e.waitUntil(maybeNotify()); });
self.addEventListener('push', e => { e.waitUntil(maybeNotify()); });
self.addEventListener('notificationclick', e => {
  e.notification.close(); const open = (e.notification.data && e.notification.data.open) || 'accueil';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) { c.focus(); c.postMessage({ type: 'open', open }); return; }
    return self.clients.openWindow('./#/' + open);
  }));
});
