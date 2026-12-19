/// <reference path="../pb_data/types.d.ts" />
// Strict limit on superuser login (also blocked in the public /pb proxy; dashboard via SSH tunnel only).
const LABELS = [
  "/api/collections/_superusers/auth-with-password",
  "/api/collections/pbc_3142635823/auth-with-password",
];
function others(rules) {
  const out = [];
  for (let i = 0; i < rules.length; i++) if (LABELS.indexOf(rules[i].label) < 0) out.push(rules[i]);
  return out;
}
migrate(
  (app) => {
    const s = app.settings();
    const mine = LABELS.map((label) => ({ label, maxRequests: 5, duration: 300, audience: "" }));
    s.rateLimits.rules = mine.concat(others(s.rateLimits.rules));
    app.save(s);
  },
  (app) => {
    const s = app.settings();
    s.rateLimits.rules = others(s.rateLimits.rules);
    app.save(s);
  },
);
