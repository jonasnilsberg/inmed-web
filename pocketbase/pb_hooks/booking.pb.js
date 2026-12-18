/// <reference path="../pb_data/types.d.ts" />
// Booking API. Public: availability + book. Admin (staff auth): create, delete, free-text SMS.
// Bookings/vacations listing for the admin calendar uses the normal records API (staff rules).

// GET /api/inmed/availability?date=YYYY-MM-DD&type=1|2
routerAdd("GET", "/api/inmed/availability", (e) => {
  const lib = require(`${__hooks}/lib/booking.js`);
  const q = e.request.url.query();
  const date = q.get("date");
  const type = Number(q.get("type"));
  if (type !== 1 && type !== 2) return e.json(400, { error: "invalid_type" });
  const dateErr = lib.publicDateError(e.app, date);
  if (dateErr) return e.json(200, { date, slots: [], reason: dateErr });

  const existing = lib.bookingsOn(e.app, date);
  const slots = lib.slotsFor(type).map(([start, end]) => ({
    start,
    end,
    available: !lib.conflicts(type, start, end, existing),
  }));
  return e.json(200, { date, slots });
});

// POST /api/inmed/book  {date, type, start, firstName, lastName, phone, comment}
routerAdd("POST", "/api/inmed/book", (e) => {
  const lib = require(`${__hooks}/lib/booking.js`);
  const body = e.requestInfo().body || {};
  const date = String(body.date || "");
  const type = Number(body.type);
  const start = String(body.start || "");
  const firstName = String(body.firstName || "").trim();
  const lastName = String(body.lastName || "").trim();
  const phone = lib.normalizePhone(body.phone);
  const comment = String(body.comment || "").trim().slice(0, 1000);

  if (type !== 1 && type !== 2) return e.json(400, { error: "invalid_type" });
  const slot = lib.slotsFor(type).find((s) => s[0] === start);
  if (!slot) return e.json(400, { error: "invalid_time" });
  if (!lib.validName(firstName) || !lib.validName(lastName)) return e.json(400, { error: "invalid_name" });
  if (!phone) return e.json(400, { error: "invalid_phone" });
  const dateErr = lib.publicDateError(e.app, date);
  if (dateErr) return e.json(400, { error: dateErr });

  const end = slot[1];
  let booked = false;
  let tooMany = false;
  e.app.runInTransaction((tx) => {
    if (lib.futureBookingsForPhone(tx, phone) >= lib.MAX_FUTURE_PER_PHONE) {
      tooMany = true;
      return;
    }
    if (lib.conflicts(type, start, end, lib.bookingsOn(tx, date))) {
      booked = true;
      return;
    }
    const customer = lib.findOrCreateCustomer(tx, firstName + " " + lastName, phone);
    const b = new Record(tx.findCollectionByNameOrId("bookings"));
    b.set("customer", customer.id);
    b.set("type", type);
    b.set("date", date);
    b.set("start", start);
    b.set("end", end);
    b.set("comment", comment);
    tx.save(b);
  });
  if (tooMany) return e.json(422, { error: "too_many" });
  if (booked) return e.json(409, { status: "booked" });

  const smsSent = lib.sendSms(e.app, phone, lib.sms.publicConfirm(firstName, date, start));
  return e.json(200, { status: "success", date, start, end, type, smsSent });
});

// POST /api/inmed/admin/bookings  {date, start, end?, type, name?, phone?, sendSms?}
routerAdd(
  "POST",
  "/api/inmed/admin/bookings",
  (e) => {
    const lib = require(`${__hooks}/lib/booking.js`);
    const body = e.requestInfo().body || {};
    const date = String(body.date || "");
    const type = Number(body.type);
    const start = String(body.start || "");
    if (!lib.DATE_RE.test(date) || !lib.TIME_RE.test(start)) return e.json(400, { error: "invalid_datetime" });
    if (![1, 2, 3].includes(type)) return e.json(400, { error: "invalid_type" });

    let end;
    let name = "";
    let phone = null;
    if (type === 3) {
      end = String(body.end || "");
      if (!lib.TIME_RE.test(end) || end <= start) return e.json(400, { error: "invalid_end" });
    } else {
      end = lib.addMinutes(start, type === 1 ? 60 : 30);
      name = String(body.name || "").trim();
      phone = lib.normalizePhone(body.phone);
      if (!name || name.length > 200) return e.json(400, { error: "invalid_name" });
      if (!phone) return e.json(400, { error: "invalid_phone" });
    }

    let booked = false;
    let record = null;
    e.app.runInTransaction((tx) => {
      if (lib.conflicts(type, start, end, lib.bookingsOn(tx, date))) {
        booked = true;
        return;
      }
      const b = new Record(tx.findCollectionByNameOrId("bookings"));
      if (type !== 3) b.set("customer", lib.findOrCreateCustomer(tx, name, phone).id);
      b.set("type", type);
      b.set("date", date);
      b.set("start", start);
      b.set("end", end);
      tx.save(b);
      record = b;
    });
    if (booked) return e.json(409, { status: "booked" });

    let smsSent = false;
    if (type !== 3 && body.sendSms === true) smsSent = lib.sendSms(e.app, phone, lib.sms.adminConfirm(date, start));
    return e.json(200, { status: "complete", id: record.id, smsSent });
  },
  $apis.requireAuth("staff"),
);

// DELETE /api/inmed/admin/bookings/{id}?sms=1
routerAdd(
  "DELETE",
  "/api/inmed/admin/bookings/{id}",
  (e) => {
    const lib = require(`${__hooks}/lib/booking.js`);
    const id = e.request.pathValue("id");
    const sendSms = e.request.url.query().get("sms") === "1";
    let booking;
    try {
      booking = e.app.findRecordById("bookings", id);
    } catch (_) {
      return e.json(404, { error: "not_found" });
    }
    let smsSent = false;
    const customerId = booking.getString("customer");
    if (sendSms && customerId) {
      const customer = e.app.findRecordById("customers", customerId);
      smsSent = lib.sendSms(
        e.app,
        customer.getString("phone"),
        lib.sms.cancel(booking.getString("date"), booking.getString("start")),
      );
    }
    e.app.delete(booking);
    return e.json(200, { status: "complete", smsSent });
  },
  $apis.requireAuth("staff"),
);

// POST /api/inmed/admin/sms  {phone, text}
routerAdd(
  "POST",
  "/api/inmed/admin/sms",
  (e) => {
    const lib = require(`${__hooks}/lib/booking.js`);
    const body = e.requestInfo().body || {};
    const phone = lib.normalizePhone(body.phone);
    const text = String(body.text || "").trim();
    if (!phone) return e.json(400, { error: "invalid_phone" });
    if (!text || text.length > 1000) return e.json(400, { error: "invalid_text" });
    const ok = lib.sendSms(e.app, phone, text);
    return ok ? e.json(200, { status: "complete" }) : e.json(502, { error: "sms_failed" });
  },
  $apis.requireAuth("staff"),
);
