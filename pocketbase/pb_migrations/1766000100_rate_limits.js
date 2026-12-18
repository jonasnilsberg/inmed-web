/// <reference path="../pb_data/types.d.ts" />
// Rate limits for the public booking API. Client IP comes from X-Forwarded-For set by the
// Astro /pb proxy (it overwrites the header, so clients cannot spoof it).
migrate(
  (app) => {
    const s = app.settings();
    s.trustedProxy.headers = ["X-Forwarded-For"];
    s.trustedProxy.useLeftmostIP = false;
    s.rateLimits.enabled = true;
    s.rateLimits.rules = [
      { label: "POST /api/inmed/book", maxRequests: 5, duration: 3600, audience: "" },
      { label: "/api/inmed/availability", maxRequests: 120, duration: 60, audience: "" },
      { label: "/api/collections/staff/auth-with-password", maxRequests: 10, duration: 300, audience: "" },
      { label: "/api/", maxRequests: 300, duration: 10, audience: "" },
    ];
    app.save(s);
  },
  (app) => {
    const s = app.settings();
    s.rateLimits.enabled = false;
    s.trustedProxy.headers = [];
    app.save(s);
  },
);
