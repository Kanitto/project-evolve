const CACHE_NAME = "evolve-v02";
const FILES = ["./", "./index.html", "./manifest.json"];
self.addEventListener("install", event => event.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await c.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener("activate", event => event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("evolve-")&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener("fetch", event => {if(event.request.method!=="GET")return;event.respondWith((async()=>{const cached=await caches.match(event.request);if(cached)return cached;try{return await fetch(event.request)}catch(e){if(event.request.mode==="navigate")return caches.match("./index.html");throw e}})())});
