self.addEventListener("push", (event) => {
  let payload;

  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = {
      body: event.data?.text() || "",
    };
  }

  const notification = payload.notification || payload;

  event.waitUntil(
    self.registration.showNotification(
      notification.title || "New notification",
      {
        body:
          notification.body ||
          notification.message ||
          "",
        icon: notification.icon,
        badge: notification.badge,
        data: notification.data || {},
      },
    ),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  let targetUrl = new URL(
    event.notification.data?.url || "/",
    self.location.origin,
  );
  if (targetUrl.origin !== self.location.origin) {
    targetUrl = new URL("/", self.location.origin);
  }

  event.waitUntil(
    self.clients
      .matchAll({
        type: "window",
        includeUncontrolled: true,
      })
      .then((clients) => {
        const client = clients.find(
          (entry) =>
            new URL(entry.url).origin === self.location.origin,
        );

        if (client) {
          client.navigate(targetUrl.href);
          return client.focus();
        }

        return self.clients.openWindow(targetUrl.href);
      }),
  );
});
