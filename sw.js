// VIVOX service worker: يستقبل الإشعارات حتى والتطبيق مغلق (لا يخزّن أي ملفات)
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
// مطلوب ليقبل Chrome تثبيت التطبيق (لا يغيّر أي طلب)
self.addEventListener("fetch", function () {});

// وصل إشعار من السيرفر
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { try { d = { body: e.data.text() }; } catch (y) {} }
  var o = { body: String(d.body || ""), tag: String(d.tag || "vx-push"), renotify: false, dir: "rtl", lang: "ar", vibrate: [200, 100, 200], data: { url: "./" }, icon: "icon-192.png", badge: "icon-192.png" };
  if (d.image) o.image = String(d.image);
  e.waitUntil(self.registration.showNotification(String(d.title || "VIVOX"), o));
});

// الضغط على الإشعار يفتح التطبيق
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ("focus" in list[i]) return list[i].focus(); }
    if (self.clients.openWindow) return self.clients.openWindow("./");
  }));
});
