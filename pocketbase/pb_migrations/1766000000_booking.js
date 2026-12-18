/// <reference path="../pb_data/types.d.ts" />
// Booking schema: customers, bookings, vacations, staff (admin login), settings.
// Public site never touches these directly except read-only vacations/settings;
// booking goes through custom routes in pb_hooks/booking.pb.js.
const STAFF = '@request.auth.collectionName = "staff"';

migrate(
  (app) => {
    const staff = new Collection({
      type: "auth",
      name: "staff",
      listRule: null,
      viewRule: "id = @request.auth.id",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [{ name: "name", type: "text", max: 100 }],
    });
    app.save(staff);

    const customers = new Collection({
      type: "base",
      name: "customers",
      listRule: STAFF,
      viewRule: STAFF,
      createRule: STAFF,
      updateRule: STAFF,
      deleteRule: null,
      fields: [
        { name: "name", type: "text", required: true, max: 200 },
        { name: "phone", type: "text", required: true, max: 20 },
        { name: "legacy_id", type: "number", onlyInt: true },
        { name: "created", type: "autodate", onCreate: true },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
      ],
      indexes: ["CREATE INDEX idx_customers_phone ON customers (phone)"],
    });
    app.save(customers);

    // date = YYYY-MM-DD, start/end = HH:MM (Europe/Oslo local time, like the old system)
    const bookings = new Collection({
      type: "base",
      name: "bookings",
      listRule: STAFF,
      viewRule: STAFF,
      createRule: null, // via /api/inmed/* routes only (overlap check + SMS)
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: "customer", type: "relation", collectionId: customers.id, maxSelect: 1, cascadeDelete: false },
        { name: "type", type: "number", required: true, onlyInt: true, min: 1, max: 3 }, // 1 utredning 60m, 2 oppfølging 30m, 3 blokkering
        { name: "date", type: "text", required: true, pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
        { name: "start", type: "text", required: true, pattern: "^\\d{2}:\\d{2}$" },
        { name: "end", type: "text", required: true, pattern: "^\\d{2}:\\d{2}$" },
        { name: "comment", type: "text", max: 1000 },
        { name: "legacy_id", type: "number", onlyInt: true },
        { name: "created", type: "autodate", onCreate: true },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
      ],
      indexes: ["CREATE INDEX idx_bookings_date ON bookings (date)"],
    });
    app.save(bookings);

    // Inclusive date range
    const vacations = new Collection({
      type: "base",
      name: "vacations",
      listRule: "",
      viewRule: "",
      createRule: STAFF,
      updateRule: STAFF,
      deleteRule: STAFF,
      fields: [
        { name: "start_date", type: "text", required: true, pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
        { name: "end_date", type: "text", required: true, pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
        { name: "legacy_id", type: "number", onlyInt: true },
        { name: "created", type: "autodate", onCreate: true },
      ],
    });
    app.save(vacations);

    // Single record; edited in the PocketBase dashboard
    const settings = new Collection({
      type: "base",
      name: "settings",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: STAFF,
      deleteRule: null,
      fields: [
        { name: "show_booking_notice", type: "bool" },
        { name: "booking_notice_no", type: "text", max: 1000 },
        { name: "booking_notice_en", type: "text", max: 1000 },
      ],
    });
    app.save(settings);
    const s = new Record(settings);
    s.set("show_booking_notice", false);
    app.save(s);
  },
  (app) => {
    for (const name of ["settings", "vacations", "bookings", "customers", "staff"]) {
      app.delete(app.findCollectionByNameOrId(name));
    }
  },
);
