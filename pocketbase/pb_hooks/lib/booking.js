// Booking logic ported 1:1 from the old Django site (booking/views.py).
// Loaded with require() inside each route handler (PocketBase JSVM handlers are isolated).

// Hardcoded slots as on old prod: first slot 08:30, lunch 12–13. Type 1 = 60 min, type 2 = 30 min.
const SLOTS_SHORT = [
  ["08:30", "09:00"], ["09:00", "09:30"], ["09:30", "10:00"],
  ["10:00", "10:30"], ["10:30", "11:00"], ["11:00", "11:30"], ["11:30", "12:00"],
  ["13:00", "13:30"], ["13:30", "14:00"], ["14:00", "14:30"], ["14:30", "15:00"],
  ["15:00", "15:30"], ["15:30", "16:00"],
];
const SLOTS_LONG = [
  ["08:30", "09:30"], ["09:00", "10:00"], ["09:30", "10:30"],
  ["10:00", "11:00"], ["10:30", "11:30"], ["11:00", "12:00"],
  ["13:00", "14:00"], ["13:30", "14:30"], ["14:00", "15:00"], ["14:30", "15:30"], ["15:00", "16:00"],
];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function slotsFor(type) {
  return type === 1 ? SLOTS_LONG : SLOTS_SHORT;
}

/**
 * Overlap check. Times are "HH:MM" strings (lexicographic compare).
 * Types 1/2: standard interval overlap. On the 30-min grid this gives exactly the old
 * results; it additionally catches events starting off-grid (e.g. a block at 10:15).
 * Type 3 (admin block): old rule kept, so a block can be laid over existing bookings.
 */
function conflicts(type, start, end, existing) {
  for (const b of existing) {
    if (type === 3) {
      if (start === b.start || (b.start < start && start < b.end)) return true;
    } else if (start < b.end && b.start < end) return true;
  }
  return false;
}

// Names are echoed in SMS from sender "InMed": letters (incl. Nordic/Latin ext.), space, ' . - only
const NAME_RE = /^[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F' -]{1,40}$/;
function validName(n) {
  return NAME_RE.test(n) && /[A-Za-z\u00C0-\u017F]/.test(n);
}

function bookingsOn(app, date) {
  return app
    .findRecordsByFilter("bookings", "date = {:date}", "start", 0, 0, { date })
    .map((r) => ({ start: r.getString("start"), end: r.getString("end") }));
}

function pad(n) {
  return (n < 10 ? "0" : "") + n;
}

/** Today in server local time (container TZ=Europe/Oslo) */
function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

/** Public booking horizon: up to and including today + 5 months */
const HORIZON_MONTHS = 5;
/** Max future bookings per phone number via the public flow */
const MAX_FUTURE_PER_PHONE = 5;

function lastBookableDate() {
  const d = new Date();
  const last = new Date(d.getFullYear(), d.getMonth() + HORIZON_MONTHS, d.getDate());
  return last.getFullYear() + "-" + pad(last.getMonth() + 1) + "-" + pad(last.getDate());
}

function futureBookingsForPhone(app, phone) {
  return app.findRecordsByFilter("bookings", "customer.phone = {:phone} && date > {:today}", "", 0, 0, {
    phone,
    today: todayStr(),
  }).length;
}

function weekday(date) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).getDay(); // 0 = Sunday
}

function isVacation(app, date) {
  const hits = app.findRecordsByFilter(
    "vacations",
    "start_date <= {:date} && end_date >= {:date}",
    "",
    1,
    0,
    { date },
  );
  return hits.length > 0;
}

/** Public booking rules (old: enforced client-side only): Mon–Thu, from tomorrow, not vacation */
function publicDateError(app, date) {
  if (!DATE_RE.test(date)) return "invalid_date";
  const wd = weekday(date);
  if (wd === 0 || wd === 5 || wd === 6) return "closed";
  if (date <= todayStr()) return "past";
  if (date > lastBookableDate()) return "too_far";
  if (isVacation(app, date)) return "vacation";
  return null;
}

function addMinutes(time, mins) {
  const [h, m] = time.split(":").map(Number);
  const t = h * 60 + m + mins;
  return pad(Math.floor(t / 60)) + ":" + pad(t % 60);
}

// Allowed countries: [dial, min, max national length]. Keep in sync with src/lib/phone.ts.
const PHONE_COUNTRIES = [
  ["47", 8, 8], ["46", 7, 10], ["45", 8, 8], ["358", 6, 10], ["354", 7, 9], ["49", 7, 12], ["44", 9, 10],
  ["48", 9, 9], ["370", 8, 8], ["371", 8, 8], ["372", 7, 8], ["380", 9, 9], ["40", 9, 9], ["359", 8, 9],
  ["420", 9, 9], ["421", 9, 9], ["36", 8, 9], ["385", 8, 9], ["381", 8, 9],
].sort((a, b) => b[0].length - a[0].length);

/**
 * Phone → stored form: country code + national digits ("4791234567"), or null.
 * Accepts "+<cc>…", "00<cc>…", stored digits, or a bare 8-digit Norwegian number.
 */
function normalizePhone(raw) {
  let p = String(raw || "").replace(/[\s\-().]/g, "");
  if (/^\d{8}$/.test(p)) return "47" + p;
  if (p.startsWith("00")) p = p.slice(2);
  else if (p.startsWith("+")) p = p.slice(1);
  if (!/^\d+$/.test(p)) return null;
  for (const [dial, min, max] of PHONE_COUNTRIES) {
    if (!p.startsWith(dial)) continue;
    const n = p.slice(dial.length).replace(/^0+/, "");
    return n.length >= min && n.length <= max ? dial + n : null;
  }
  return null;
}

/** Old behaviour: get_or_create on name (case-insensitive) + phone */
function findOrCreateCustomer(app, name, phone) {
  const candidates = app.findRecordsByFilter("customers", "phone = {:phone}", "created", 0, 0, { phone });
  const lower = name.toLowerCase();
  for (const c of candidates) {
    if (c.getString("name").toLowerCase() === lower) return c;
  }
  const c = new Record(app.findCollectionByNameOrId("customers"));
  c.set("name", name);
  c.set("phone", phone);
  app.save(c);
  return c;
}

const MONTHS = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const MONTHS_SHORT = ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];

function dateParts(date) {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m, d };
}
/** "5. des. 2026" (old public SMS: "%d. %b %Y") */
function fmtDateShort(date) {
  const { y, m, d } = dateParts(date);
  return d + ". " + MONTHS_SHORT[m - 1] + " " + y;
}
/** "5. desember" (old admin SMS: MONTH_DAY_FORMAT) */
function fmtMonthDay(date) {
  const { m, d } = dateParts(date);
  return d + ". " + MONTHS[m - 1];
}

const NO_REPLY = "(Denne SMSen kan ikke besvares)";
const REMINDER_TEXT = (date, start) =>
  "Hei! Vi minner om timeavtale: " + fmtDateShort(date) + " klokken " + start + ". Hjertelig velkommen. Vennlig hilsen InMed v/ Berit Nilsberg. " + NO_REPLY;
const sms = {
  publicConfirm: (firstName, date, start) =>
    "Hei " + firstName + "! Bekrefter time: " + fmtDateShort(date) + " klokken " + start + ". Hjertelig velkommen. Hilsen InMed. " + NO_REPLY,
  adminConfirm: (date, start) =>
    "Hei! Bekrefter time: " + fmtMonthDay(date) + " klokken " + start + ". Hjertelig velkommen. Hilsen InMed. " + NO_REPLY,
  cancel: (date, start) =>
    "Hei! Bekrefter at din time: " + fmtMonthDay(date) + " klokken " + start + " har blitt avbestilt. Hilsen InMed. " + NO_REPLY,
};

/**
 * Send SMS via GatewayAPI (sender "InMed", Norwegian numbers). Returns true on success.
 * Without GATEWAYAPI_TOKEN (local dev) the message is only logged.
 */
function smsEnabled() {
  return !!$os.getenv("GATEWAYAPI_TOKEN");
}

/** Next business day as old prod: Fri/Sat/Sun -> Monday, else tomorrow */
function nextBusinessDay() {
  const d = new Date();
  const wd = d.getDay();
  const add = wd === 5 ? 3 : wd === 6 ? 2 : wd === 0 ? 1 : 1;
  const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + add);
  return n.getFullYear() + "-" + pad(n.getMonth() + 1) + "-" + pad(n.getDate());
}

/**
 * Old prod send_sms_reminder: type 1/2 bookings on next business day, 8-digit phone.
 * Skips bookings already reminded (sms_sent_at). Only in REMINDER_HOUR unless force.
 * Without GATEWAYAPI_TOKEN: dry run (logged, sms_sent_at not set) like old SMS_ENABLED=false.
 */
function sendReminders(app, force) {
  const hour = Number($os.getenv("REMINDER_HOUR") || 16);
  if (!force && new Date().getHours() !== hour) return { skipped: "not_reminder_hour" };
  const date = nextBusinessDay();
  const bookings = app.findRecordsByFilter(
    "bookings",
    "date = {:date} && (type = 1 || type = 2) && sms_sent_at = ''",
    "start",
    0,
    0,
    { date },
  );
  let sent = 0;
  let failed = 0;
  for (const b of bookings) {
    const cid = b.getString("customer");
    if (!cid) continue;
    let customer;
    try {
      customer = app.findRecordById("customers", cid);
    } catch (_) {
      continue;
    }
    const phone = normalizePhone(customer.getString("phone"));
    if (!phone) continue;
    const ok = sendSms(app, phone, REMINDER_TEXT(date, b.getString("start")));
    if (ok && smsEnabled()) {
      b.set("sms_sent_at", new Date().toISOString());
      app.save(b);
      sent++;
    } else if (!ok) failed++;
  }
  app.logger().info("SMS reminders", "date", date, "bookings", bookings.length, "sent", sent, "failed", failed, "dryRun", !smsEnabled());
  return { date, bookings: bookings.length, sent, failed, dryRun: !smsEnabled() };
}

/** YYYY-MM-DD for today minus n months (server local time) */
function monthsAgo(n) {
  const d = new Date();
  const c = new Date(d.getFullYear(), d.getMonth() - n, d.getDate());
  return c.getFullYear() + "-" + pad(c.getMonth() + 1) + "-" + pad(c.getDate());
}

/**
 * Data retention (privacy policy, /personvern):
 * - bookings: deleted RETENTION_BOOKING_MONTHS (default 12) after the appointment date
 * - customers: deleted when they have no booking in the last RETENTION_CUSTOMER_MONTHS (default 24)
 *   and were created before that cutoff (so fresh customers aren't removed)
 * - vacations: deleted 12 months after they end (no personal data; housekeeping)
 */
function cleanup(app) {
  const bookingMonths = Number($os.getenv("RETENTION_BOOKING_MONTHS") || 12);
  const customerMonths = Number($os.getenv("RETENTION_CUSTOMER_MONTHS") || 24);
  const bookingCutoff = monthsAgo(bookingMonths);
  const customerCutoff = monthsAgo(customerMonths);
  let bookings = 0;
  let customers = 0;
  let vacations = 0;

  app.runInTransaction((tx) => {
    for (const b of tx.findRecordsByFilter("bookings", "date < {:c}", "", 0, 0, { c: bookingCutoff })) {
      tx.delete(b);
      bookings++;
    }
    const old = tx.findRecordsByFilter("customers", "created < {:c}", "", 0, 0, { c: customerCutoff + " 00:00:00.000Z" });
    for (const c of old) {
      const recent = tx.findRecordsByFilter("bookings", "customer = {:id} && date >= {:c}", "", 1, 0, { id: c.id, c: customerCutoff });
      if (recent.length) continue;
      // any remaining (older) bookings for this customer go too
      for (const b of tx.findRecordsByFilter("bookings", "customer = {:id}", "", 0, 0, { id: c.id })) {
        tx.delete(b);
        bookings++;
      }
      tx.delete(c);
      customers++;
    }
    for (const v of tx.findRecordsByFilter("vacations", "end_date < {:c}", "", 0, 0, { c: monthsAgo(12) })) {
      tx.delete(v);
      vacations++;
    }
  });

  const result = { bookingCutoff, customerCutoff, bookings, customers, vacations };
  app.logger().info("Retention cleanup", "bookingCutoff", bookingCutoff, "customerCutoff", customerCutoff, "bookings", bookings, "customers", customers, "vacations", vacations);
  return result;
}

function sendSms(app, phone, message) {
  const token = $os.getenv("GATEWAYAPI_TOKEN");
  const msisdn = Number(normalizePhone(phone)); // also handles legacy 8-digit numbers
  if (!token) {
    app.logger().info("SMS (dry run, no GATEWAYAPI_TOKEN)", "msisdn", msisdn, "message", message);
    return true;
  }
  try {
    const res = $http.send({
      url: "https://gatewayapi.com/rest/mtsms",
      method: "POST",
      headers: { Authorization: "Token " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ sender: "InMed", message, recipients: [{ msisdn }] }),
      timeout: 15,
    });
    if (res.statusCode >= 200 && res.statusCode < 300) return true;
    app.logger().error("SMS failed", "status", res.statusCode, "body", res.raw);
  } catch (err) {
    app.logger().error("SMS error", "error", String(err));
  }
  return false;
}

module.exports = {
  SLOTS_SHORT,
  SLOTS_LONG,
  DATE_RE,
  TIME_RE,
  slotsFor,
  conflicts,
  futureBookingsForPhone,
  MAX_FUTURE_PER_PHONE,
  validName,
  bookingsOn,
  publicDateError,
  addMinutes,
  normalizePhone,
  findOrCreateCustomer,
  sendSms,
  sendReminders,
  cleanup,
  sms,
};
