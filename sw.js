// Offline-Nutzung: erst Netz (max. 3 s), sonst die zuletzt geladene Version.
var C='gewicht-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','apple-touch-icon.png'])}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(q,{ignoreSearch:true}).then(function(old){
    var net=fetch(q,{cache:'no-cache'}).then(function(r){if(r.ok)c.put(q,r.clone());return r});
    if(!old)return net;
    return Promise.race([net.catch(function(){return old}),new Promise(function(ok){setTimeout(function(){ok(old)},3000)})]);
  })}));
});
