/// <reference path="../pb_data/types.d.ts" />
// Daily reminder SMS (old prod: `manage.py send_sms_reminder`, run by cron on the old VPS).
// Reminds all type 1/2 bookings on the next business day (Fri/Sat/Sun -> Monday).
// Runs every 15 min but only acts in REMINDER_HOUR (Oslo time, default 16); sms_sent_at makes it idempotent.
cronAdd("sms_reminders", "*/15 * * * *", () => {
  const lib = require(`${__hooks}/lib/booking.js`);
  lib.sendReminders($app, false);
});

// Manual trigger for staff/testing: POST /api/inmed/admin/reminders/run  {force?: true}
routerAdd(
  "POST",
  "/api/inmed/admin/reminders/run",
  (e) => {
    const lib = require(`${__hooks}/lib/booking.js`);
    const body = e.requestInfo().body || {};
    return e.json(200, lib.sendReminders(e.app, body.force === true));
  },
  $apis.requireSuperuserAuth(),
);
