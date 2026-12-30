"use strict";
const NAME="c109-booth-gallery-v1";
const scope=self.registration.scope;
const paths=["./","./index.html","../images/HDR_Angel_Simple.jpg","../images/sunrise.jpg","../images/cosplay-scorpion.jpg"].map(p=>new URL(p,scope).href);
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(paths);await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);url.search="";
 if(!paths.includes(url.href))return;
 e.respondWith((async()=>{const c=await caches.open(NAME);return await c.match(url.href)||await fetch(e.request)})());
});
self.addEventListener("message",e=>{
 if(e.data!=="check"||!e.ports[0])return;
 e.waitUntil((async()=>{try{const c=await caches.open(NAME);const result=await Promise.all(paths.map(p=>c.match(p)));e.ports[0].postMessage(result.every(Boolean)?"ready":"incomplete")}catch{e.ports[0].postMessage("incomplete")}})());
});
