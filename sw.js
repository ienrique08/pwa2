// sw.js

self.addEventListener("fetch", function(evento) {
  console.log(evento.request.url);

  // Si es JPG → responder con unicorn.jpg
  if (/\.jpg$/.test(evento.request.url)) {
    evento.respondWith(fetch('unicorn.jpg'));
  }

  // Si es PNG → responder con utp.png
  else if (/\.png$/.test(evento.request.url)) {
    evento.respondWith(fetch('utp.png'));
  }
});
