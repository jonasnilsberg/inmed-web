/// <reference path="../pb_data/types.d.ts" />
// Nightly retention cleanup (see lib/booking.js cleanup + /personvern). 03:15 Oslo time.
cronAdd("retention_cleanup", "15 3 * * *", () => {
  const lib = require(`${__hooks}/lib/booking.js`);
  lib.cleanup($app);
});

// Manual trigger (superuser only): POST /api/inmed/admin/cleanup/run
routerAdd(
  "POST",
  "/api/inmed/admin/cleanup/run",
  (e) => {
    const lib = require(`${__hooks}/lib/booking.js`);
    return e.json(200, lib.cleanup(e.app));
  },
  $apis.requireSuperuserAuth(),
);
