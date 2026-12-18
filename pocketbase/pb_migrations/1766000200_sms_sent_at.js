/// <reference path="../pb_data/types.d.ts" />
// Old prod: Booking.sms_sent_at — set when the automatic reminder SMS is sent.
migrate(
  (app) => {
    const c = app.findCollectionByNameOrId("bookings");
    c.fields.add(new DateField({ name: "sms_sent_at" }));
    app.save(c);
  },
  (app) => {
    const c = app.findCollectionByNameOrId("bookings");
    c.fields.removeByName("sms_sent_at");
    app.save(c);
  },
);
