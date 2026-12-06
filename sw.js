self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(function(cs){if(cs.length)return cs[0].focus();return self.clients.openWindow('./');}));});
var A='itqan-a1';
var asset=function(u){return /\.(js|css|woff2)$/.test(u.pathname);};
var prune=function(c,u){c.keys().then(function(ks){ks.forEach(function(k){try{var ku=new URL(k.url);if(ku.pathname===u.pathname&&k.url!==u.href)c.delete(k);}catch(e){}});});};
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open('itqan-nav').then(function(ch){ch.put('./',c);});return res;}).catch(function(){return caches.match('./').then(function(m){return m||new Response('أنتِ دلوقتي أوفلاين. افتحي الإنترنت وجربي تاني.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});});}));return;}
  var u; try{u=new URL(r.url);}catch(x){return;}
  if(u.origin!==location.origin||!asset(u))return;
  // Versioned files (main.js?v=hash) and fonts: serve from cache so a slow connection only pays once per version.
  e.respondWith(caches.open(A).then(function(c){return c.match(r).then(function(m){if(m)return m;return fetch(r).then(function(res){if(res&&res.ok){var cl=res.clone();c.put(r,cl).then(function(){prune(c,u);});}return res;});});}));
});
