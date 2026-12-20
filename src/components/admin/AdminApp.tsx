import { useEffect, useRef, useState } from "preact/hooks";
import PocketBase, { type RecordModel } from "pocketbase";
import { Calendar, type EventInput, type DateSelectArg, type EventClickArg } from "@fullcalendar/core";
import nbLocale from "@fullcalendar/core/locales/nb";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import Modal, { btn, field, labelCls } from "./Modal";
import PhoneField from "../PhoneField";
import { formatPhone, splitStored, telHref, toStored } from "@/lib/phone";

const pb = new PocketBase("/pb");
pb.autoCancellation(false);

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const addDays = (s: string, n: number) => {
  const [y, m, d] = s.split("-").map(Number);
  return ymd(new Date(y, m - 1, d + n));
};
const fmtDate = (s: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("nb-NO", opts);
};
const TYPE_NAME: Record<number, string> = { 1: "Utredningstime", 2: "Oppfølgingstime", 3: "Blokkering" };
const COLORS = {
  booking: "#5f6b45",
  comment: "#b0704f",
  block: "#e6dcbc",
  vacation: "#bcd4dc",
};

type Booking = { id: string; type: number; date: string; start: string; end: string; comment: string; name: string; phone: string; smsSentAt: string };
type Customer = { id: string; name: string; phone: string };
type NewBooking = { date: string; start: string; end: string; type: 1 | 2 | 3; name: string; country: string; phone: string; sendSms: boolean };

function apiError(err: unknown) {
  const e = err as { status?: number; response?: { error?: string; status?: string } };
  if (e?.status === 409) return "Det finnes allerede en time her. Oppdater siden.";
  const code = e?.response?.error;
  return ({
    invalid_phone: "Ugyldig telefonnummer.",
    invalid_name: "Navn mangler.",
    invalid_end: "Sluttid må være etter starttid.",
    invalid_datetime: "Ugyldig dato eller tid.",
    sms_failed: "SMS kunne ikke sendes.",
  } as Record<string, string>)[code ?? ""] ?? "Noe gikk galt. Prøv igjen.";
}

/* ---------------- Login ---------------- */
function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: Event) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await pb.collection("staff").authWithPassword(email, password);
      onLogin();
    } catch {
      setError("Feil e-post eller passord.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} class="mx-auto mt-16 max-w-sm space-y-5 rounded-card border border-line bg-paper p-8">
      <h1 class="text-3xl">Bookingoversikt</h1>
      <label class={labelCls}>E-post<input class={field} type="email" autocomplete="username" value={email} onInput={(e) => setEmail(e.currentTarget.value)} required /></label>
      <label class={labelCls}>Passord<input class={field} type="password" autocomplete="current-password" value={password} onInput={(e) => setPassword(e.currentTarget.value)} required /></label>
      {error && <p class="text-sm text-clay-700">{error}</p>}
      <button class={btn.primary + " w-full"} disabled={busy}>{busy ? "Logger inn …" : "Logg inn"}</button>
    </form>
  );
}

/* ---------------- Name autocomplete (old: startsWith, fills phone) ---------------- */
function NameInput({ value, customers, onChange, onPick }: {
  value: string; customers: Customer[]; onChange: (v: string) => void; onPick: (c: Customer) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const q = value.trim().toLowerCase();
  const matches = q ? customers.filter((c) => c.name.toLowerCase().startsWith(q)).slice(0, 8) : [];
  const pick = (c: Customer) => { onPick(c); setOpen(false); };
  return (
    <div class="relative">
      <input class={field} value={value} autocomplete="off" role="combobox" aria-expanded={open && matches.length > 0}
        onInput={(e) => { onChange(e.currentTarget.value); setOpen(true); setActive(0); }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (!open || !matches.length) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((active + 1) % matches.length); }
          if (e.key === "ArrowUp") { e.preventDefault(); setActive((active - 1 + matches.length) % matches.length); }
          if (e.key === "Enter") { e.preventDefault(); pick(matches[active]); }
        }} />
      {open && matches.length > 0 && (
        <ul role="listbox" class="absolute inset-x-0 top-full z-10 mt-1 max-h-64 overflow-auto rounded-xl border border-line bg-paper py-1 shadow-soft">
          {matches.map((c, i) => (
            <li key={c.id} role="option" aria-selected={i === active}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c)}
                class={["flex w-full justify-between gap-4 px-3.5 py-2 text-left", i === active ? "bg-sage-100" : "hover:bg-sand"].join(" ")}>
                <span>{c.name}</span><span class="tabular-nums text-muted">{formatPhone(c.phone)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------- New booking ---------------- */
function NewBookingForm({ initial, customers, onDone, onCancel }: {
  initial: NewBooking; customers: Customer[]; onDone: () => void; onCancel: () => void;
}) {
  const [f, setF] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof NewBooking>(k: K, v: NewBooking[K]) => setF({ ...f, [k]: v });
  async function save(e: Event) {
    e.preventDefault();
    const phone = f.type === 3 ? null : toStored(f.country, f.phone);
    if (f.type !== 3 && !phone) return setError(apiError({ response: { error: "invalid_phone" } }));
    setBusy(true);
    setError("");
    try {
      await pb.send("/api/inmed/admin/bookings", {
        method: "POST",
        body: f.type === 3
          ? { date: f.date, start: f.start, end: f.end, type: 3 }
          : { date: f.date, start: f.start, type: f.type, name: f.name, phone: "+" + phone, sendSms: f.sendSms },
      });
      onDone();
    } catch (err) {
      setError(apiError(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={save} class="space-y-5">
      <div class="grid grid-cols-2 gap-4">
        <label class={labelCls}>Dato<input class={field} type="date" value={f.date} onInput={(e) => set("date", e.currentTarget.value)} required /></label>
        <label class={labelCls}>Start<input class={field} type="time" step={900} value={f.start} onInput={(e) => set("start", e.currentTarget.value)} required /></label>
      </div>
      <fieldset class="flex flex-wrap gap-x-5 gap-y-2">
        <legend class={labelCls + " mb-2"}>Timetype</legend>
        {([1, 2, 3] as const).map((t) => (
          <label key={t} class="flex items-center gap-2">
            <input type="radio" name="type" checked={f.type === t} onChange={() => set("type", t)} class="accent-clay-600" />
            {TYPE_NAME[t]}{t === 1 ? " (60 min)" : t === 2 ? " (30 min)" : ""}
          </label>
        ))}
      </fieldset>
      {f.type === 3 ? (
        <label class={labelCls}>Sluttid<input class={field} type="time" step={900} value={f.end} onInput={(e) => set("end", e.currentTarget.value)} required /></label>
      ) : (
        <>
          <label class={labelCls}>Navn
            <NameInput value={f.name} customers={customers} onChange={(v) => set("name", v)} onPick={(c) => { const p = splitStored(c.phone); setF({ ...f, name: c.name, country: p.iso, phone: p.national }); }} />
          </label>
          <div><label for="admin-phone" class={labelCls}>Telefon</label>
            <PhoneField id="admin-phone" country={f.country} number={f.phone} onCountry={(v) => set("country", v)} onNumber={(v) => set("phone", v)}
              locale="nb-NO" countryLabel="Landskode" inputClass={field} autoComplete="off" /></div>
          <label class="flex items-center gap-2">
            <input type="checkbox" checked={f.sendSms} onChange={(e) => set("sendSms", e.currentTarget.checked)} class="size-4 accent-clay-600" />
            Send bekreftelse på SMS
          </label>
        </>
      )}
      {error && <p class="text-sm text-clay-700">{error}</p>}
      <div class="flex justify-end gap-3 pt-2">
        <button type="button" class={btn.secondary} onClick={onCancel}>Avbryt</button>
        <button class={btn.primary} disabled={busy}>{busy ? "Lagrer …" : "Lagre"}</button>
      </div>
    </form>
  );
}

/* ---------------- Booking details: delete / SMS ---------------- */
function BookingDetails({ b, onDone, onCancel }: { b: Booking; onDone: () => void; onCancel: () => void }) {
  const [mode, setMode] = useState<"view" | "delete" | "sms" | "smsSent">("view");
  const [sendSms, setSendSms] = useState(false);
  const [text, setText] = useState(
    `Hei! Vi minner om timeavtalen: ${fmtDate(b.date)} klokken ${b.start}. Hjertelig velkommen. Vennlig hilsen InMed v/ Berit Nilsberg. (Denne SMSen kan ikke besvares)`,
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const hasCustomer = b.type !== 3 && !!b.phone;

  async function del() {
    setBusy(true);
    setError("");
    try {
      await pb.send(`/api/inmed/admin/bookings/${b.id}`, { method: "DELETE", query: { sms: sendSms ? "1" : "0" } });
      onDone();
    } catch (err) {
      setError(apiError(err));
    } finally {
      setBusy(false);
    }
  }
  async function sms() {
    setBusy(true);
    setError("");
    try {
      await pb.send("/api/inmed/admin/sms", { method: "POST", body: { phone: b.phone, text } });
      setMode("smsSent");
    } catch (err) {
      setError(apiError(err));
    } finally {
      setBusy(false);
    }
  }

  const rows: [string, string][] = [
    ["Timetype", TYPE_NAME[b.type]],
    ["Dato", fmtDate(b.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Tid", `${b.start}–${b.end}`],
    ...(hasCustomer ? [["Telefon", formatPhone(b.phone)] as [string, string]] : []),
    ...(hasCustomer ? [["Automatisk SMS", b.smsSentAt
      ? new Date(b.smsSentAt.replace(" ", "T")).toLocaleString("nb-NO", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
      : "Ingen SMS sendt"] as [string, string]] : []),
  ];

  return (
    <div class="space-y-5">
      <dl class="space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} class="flex justify-between gap-4"><dt class="text-muted">{k}</dt><dd class="text-right">{k === "Telefon" ? <a class="underline underline-offset-4" href={telHref(b.phone)}>{v}</a> : v}</dd></div>
        ))}
      </dl>
      {b.comment && (
        <div class="rounded-xl bg-sand p-4">
          <p class="text-sm font-medium text-muted">Kommentar</p>
          <p class="mt-1 whitespace-pre-line">{b.comment}</p>
        </div>
      )}

      {mode === "view" && (
        <div class="flex flex-wrap justify-end gap-3 border-t border-line pt-5">
          {hasCustomer && <button type="button" class={btn.secondary} onClick={() => setMode("sms")}>Send SMS</button>}
          <button type="button" class={btn.danger} onClick={() => setMode("delete")}>Slett</button>
        </div>
      )}

      {mode === "delete" && (
        <div class="space-y-4 border-t border-line pt-5">
          <p class="font-medium">Er du sikker på at du vil slette denne timen?</p>
          {hasCustomer && (
            <label class="flex items-center gap-2">
              <input type="checkbox" checked={sendSms} onChange={(e) => setSendSms(e.currentTarget.checked)} class="size-4 accent-clay-600" />
              Send avbestilling på SMS
            </label>
          )}
          <div class="flex justify-end gap-3">
            <button type="button" class={btn.secondary} onClick={() => setMode("view")}>Nei</button>
            <button type="button" class={btn.danger} onClick={del} disabled={busy}>{busy ? "Sletter …" : "Ja, slett"}</button>
          </div>
        </div>
      )}

      {(mode === "sms" || mode === "smsSent") && (
        <div class="space-y-4 border-t border-line pt-5">
          <label class={labelCls}>SMS til {formatPhone(b.phone)}
            <textarea class={field + " min-h-32"} value={text} maxLength={1000} disabled={mode === "smsSent"} onInput={(e) => setText(e.currentTarget.value)} />
          </label>
          {mode === "smsSent" && <p class="text-sage-700 font-medium">SMS sendt.</p>}
          <div class="flex justify-end gap-3">
            <button type="button" class={btn.secondary} onClick={() => (mode === "smsSent" ? onCancel() : setMode("view"))}>{mode === "smsSent" ? "Tilbake" : "Avbryt"}</button>
            {mode === "sms" && <button type="button" class={btn.primary} onClick={sms} disabled={busy || !text.trim()}>{busy ? "Sender …" : "Send"}</button>}
          </div>
        </div>
      )}
      {error && <p class="text-sm text-clay-700">{error}</p>}
    </div>
  );
}

/* ---------------- Vacation add / show ---------------- */
function VacationForm({ initial, existing, onDone, onCancel }: {
  initial: { start: string; end: string }; existing?: string; onDone: () => void; onCancel: () => void;
}) {
  const [start, setStart] = useState(initial.start);
  const [end, setEnd] = useState(initial.end);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(e: Event) {
    e.preventDefault();
    if (end < start) return setError("Sluttdato må være etter startdato.");
    setBusy(true);
    try {
      await pb.collection("vacations").create({ start_date: start, end_date: end });
      onDone();
    } catch (err) {
      setError(apiError(err));
    } finally {
      setBusy(false);
    }
  }
  async function del() {
    setBusy(true);
    try {
      await pb.collection("vacations").delete(existing!);
      onDone();
    } catch (err) {
      setError(apiError(err));
    } finally {
      setBusy(false);
    }
  }
  if (existing) {
    return (
      <div class="space-y-5">
        <p>{fmtDate(start, { day: "numeric", month: "long", year: "numeric" })} – {fmtDate(end, { day: "numeric", month: "long", year: "numeric" })}</p>
        {error && <p class="text-sm text-clay-700">{error}</p>}
        <div class="flex justify-end gap-3 border-t border-line pt-5">
          <button type="button" class={btn.secondary} onClick={onCancel}>Lukk</button>
          <button type="button" class={btn.danger} onClick={del} disabled={busy}>Slett ferie</button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={save} class="space-y-5">
      <div class="grid grid-cols-2 gap-4">
        <label class={labelCls}>Fra og med<input class={field} type="date" value={start} onInput={(e) => setStart(e.currentTarget.value)} required /></label>
        <label class={labelCls}>Til og med<input class={field} type="date" value={end} onInput={(e) => setEnd(e.currentTarget.value)} required /></label>
      </div>
      <p class="text-sm text-muted">Pasienter kan ikke bestille time på nett i denne perioden.</p>
      {error && <p class="text-sm text-clay-700">{error}</p>}
      <div class="flex justify-end gap-3">
        <button type="button" class={btn.secondary} onClick={onCancel}>Avbryt</button>
        <button class={btn.primary} disabled={busy}>Lagre ferie</button>
      </div>
    </form>
  );
}

/* ---------------- Calendar ---------------- */
type ModalState =
  | { kind: "none" }
  | { kind: "new"; init: NewBooking }
  | { kind: "booking"; b: Booking }
  | { kind: "vacation"; start: string; end: string; id?: string }
  | { kind: "past" };

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const el = useRef<HTMLDivElement>(null);
  const cal = useRef<Calendar | null>(null);
  const [modal, setModal] = useState<ModalState>({ kind: "none" });
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [title, setTitle] = useState("");
  const [view, setView] = useState("");
  const [mobile] = useState(() => window.innerWidth < 700);
  const close = () => setModal({ kind: "none" });

  /** Default date for "Ny time"/"Ny ferie": the date in view, or tomorrow if that is in the past */
  const defaultDate = () => {
    const today = ymd(new Date());
    const d = cal.current ? ymd(cal.current.getDate()) : today;
    return d <= today ? addDays(today, 1) : d;
  };
  const newBooking = () =>
    setModal({ kind: "new", init: { date: defaultDate(), start: "08:00", end: "09:00", type: 2, name: "", country: "NO", phone: "", sendSms: false } });
  const newVacation = () => {
    const d = defaultDate();
    setModal({ kind: "vacation", start: d, end: d });
  };

  const loadCustomers = () =>
    pb.collection("customers").getFullList<Customer>({ fields: "id,name,phone", sort: "name" }).then(setCustomers).catch(() => {});

  const refresh = () => {
    close();
    cal.current?.refetchEvents();
    loadCustomers();
  };

  useEffect(() => {
    loadCustomers();
    const c = new Calendar(el.current!, {
      plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
      locale: nbLocale,
      height: "auto",
      navLinks: true,
      navLinkDayClick: "timeGridDay",
      navLinkWeekClick: mobile ? "listWeek" : "timeGridWeek",
      weekNumbers: !mobile,
      initialView: mobile ? "timeGridDay" : "timeGridWeek",
      headerToolbar: false,
      views: { timeGridDay: { dayHeaders: false }, listWeek: { listDayFormat: { weekday: "long", day: "numeric", month: "long" }, listDaySideFormat: false } },
      allDayText: mobile ? "" : "Hele dagen",
      selectLongPressDelay: 300,
      datesSet: (arg) => {
        setTitle(arg.view.type === "timeGridDay" || arg.view.type === "listDay"
          ? arg.start.toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long" })
          : arg.view.title);
        setView(arg.view.type);
      },
      slotMinTime: "08:00:00",
      slotMaxTime: "18:00:00",
      slotDuration: "00:30:00",
      snapDuration: "00:15:00",
      selectable: true,
      selectMirror: true,
      weekends: false,
      nowIndicator: true,
      dayMaxEvents: true,
      eventTimeFormat: { hour: "2-digit", minute: "2-digit", hour12: false },
      slotLabelFormat: { hour: "2-digit", minute: "2-digit", hour12: false },
      expandRows: true,
      events: async (info, success, failure) => {
        try {
          const from = ymd(info.start);
          const to = ymd(info.end);
          const [bookings, vacations] = await Promise.all([
            pb.collection("bookings").getFullList<RecordModel>({
              filter: pb.filter("date >= {:from} && date < {:to}", { from, to }),
              expand: "customer",
            }),
            pb.collection("vacations").getFullList<RecordModel>({
              filter: pb.filter("end_date >= {:from} && start_date < {:to}", { from, to }),
            }),
          ]);
          const events: EventInput[] = bookings.map((r) => {
            const cust = r.expand?.customer as RecordModel | undefined;
            const color = r.type === 3 ? COLORS.block : r.comment ? COLORS.comment : COLORS.booking;
            const b: Booking = {
              id: r.id, type: r.type, date: r.date, start: r.start, end: r.end, comment: r.comment,
              name: cust?.name ?? "Blokkering", phone: cust?.phone ?? "", smsSentAt: r.sms_sent_at ?? "",
            };
            return {
              id: r.id,
              title: b.name,
              start: `${r.date}T${r.start}`,
              end: `${r.date}T${r.end}`,
              backgroundColor: color,
              borderColor: color,
              textColor: r.type === 3 ? "#1d241c" : "#fff",
              extendedProps: { kind: "booking", booking: b },
            };
          });
          for (const v of vacations) {
            events.push({
              id: `vac-${v.id}`,
              title: "Ferie",
              start: v.start_date,
              end: addDays(v.end_date, 1), // FullCalendar end is exclusive
              allDay: true,
              backgroundColor: COLORS.vacation,
              borderColor: COLORS.vacation,
              textColor: "#1d241c",
              extendedProps: { kind: "vacation", id: v.id, start: v.start_date, endDate: v.end_date },
            });
          }
          success(events);
        } catch (err) {
          if ((err as { status?: number }).status === 401) onLogout();
          failure(err as Error);
        }
      },
      eventClick: (info: EventClickArg) => {
        const p = info.event.extendedProps;
        if (p.kind === "vacation") setModal({ kind: "vacation", start: p.start, end: p.endDate, id: p.id });
        else setModal({ kind: "booking", b: p.booking });
      },
      select: (info: DateSelectArg) => {
        c.unselect();
        const today = ymd(new Date());
        if (info.allDay) {
          // Month view / all-day row: vacation (end is exclusive)
          if (ymd(info.start) < today) return setModal({ kind: "past" });
          return setModal({ kind: "vacation", start: ymd(info.start), end: addDays(ymd(info.end), -1) });
        }
        if (info.start < new Date()) return setModal({ kind: "past" });
        const mins = (info.end.getTime() - info.start.getTime()) / 60000;
        const type = mins === 30 ? 2 : mins === 60 ? 1 : 3;
        setModal({
          kind: "new",
          init: { date: ymd(info.start), start: hm(info.start), end: hm(info.end), type, name: "", country: "NO", phone: "", sendSms: false },
        });
      },
    });
    c.render();
    cal.current = c;
    return () => c.destroy();
  }, []);

  const staff = pb.authStore.record;
  const views: [string, string][] = mobile
    ? [["timeGridDay", "Dag"], ["listWeek", "Uke"], ["dayGridMonth", "Måned"]]
    : [["dayGridMonth", "Måned"], ["timeGridWeek", "Uke"], ["timeGridDay", "Dag"], ["listWeek", "Liste"]];
  const nav = "grid size-10 place-items-center rounded-full border border-line hover:bg-sand";
  return (
    <div>
      <div class="mb-5 flex items-center justify-between gap-4 text-sm">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted sm:text-sm">
          {[["Time", COLORS.booking], ["Kommentar", COLORS.comment], ["Blokkering", COLORS.block], ["Ferie", COLORS.vacation]].map(([l, col]) => (
            <span key={l} class="flex items-center gap-1.5"><span class="size-2.5 rounded-full" style={{ background: col }} />{l}</span>
          ))}
        </div>
        <div class="flex shrink-0 items-center gap-3">
          <span class="hidden text-muted sm:inline">{staff?.name || staff?.email}</span>
          <button type="button" class="font-medium text-clay-700 hover:underline underline-offset-4" onClick={onLogout}>Logg ut</button>
        </div>
      </div>

      <div class="mb-4 flex flex-wrap items-center gap-3">
        <h1 class="w-full font-serif text-2xl first-letter:uppercase sm:order-2 sm:w-auto sm:flex-1 sm:text-center">{title}</h1>
        <div class="flex items-center gap-2 sm:order-1">
          <button type="button" class={nav} aria-label="Forrige" onClick={() => cal.current?.prev()}>←</button>
          <button type="button" class={nav} aria-label="Neste" onClick={() => cal.current?.next()}>→</button>
          <button type="button" class="rounded-full border border-line px-4 py-2 text-sm font-medium hover:bg-sand" onClick={() => cal.current?.today()}>I dag</button>
        </div>
        <div class="ml-auto flex rounded-full border border-line p-1 text-sm sm:order-3 sm:ml-0">
          {views.map(([v, l]) => (
            <button key={v} type="button" onClick={() => cal.current?.changeView(v)} aria-pressed={view === v}
              class={["rounded-full px-3 py-1.5 font-medium", view === v ? "bg-forest-900 text-paper" : "hover:bg-sand"].join(" ")}>{l}</button>
          ))}
        </div>
      </div>

      <div class="mb-4 flex gap-2">
        <button type="button" class={btn.primary + " py-2 text-sm"} onClick={newBooking}>+ Ny time</button>
        <button type="button" class={btn.secondary + " py-2 text-sm"} onClick={newVacation}>+ Ny ferie</button>
      </div>

      <div ref={el} class="admin-calendar" />
      <p class="mt-4 text-sm text-muted">
        {mobile ? "Hold inne og dra" : "Marker et tidsrom"} i kalenderen for å legge inn time (30 min = oppfølging, 60 min = utredning, annet = blokkering), eller marker dager i månedsvisning for ferie.
      </p>

      <Modal open={modal.kind === "new"} onClose={close} title="Ny time">
        {modal.kind === "new" && <NewBookingForm initial={modal.init} customers={customers} onDone={refresh} onCancel={close} />}
      </Modal>
      <Modal open={modal.kind === "booking"} onClose={close} title={modal.kind === "booking" ? modal.b.name : ""}>
        {modal.kind === "booking" && <BookingDetails b={modal.b} onDone={refresh} onCancel={close} />}
      </Modal>
      <Modal open={modal.kind === "vacation"} onClose={close} title={modal.kind === "vacation" && modal.id ? "Ferie" : "Legg inn ferie"}>
        {modal.kind === "vacation" && (
          <VacationForm initial={{ start: modal.start, end: modal.end }} existing={modal.id} onDone={refresh} onCancel={close} />
        )}
      </Modal>
      <Modal open={modal.kind === "past"} onClose={close} title="Kan ikke legge inn">
        <p>Du kan ikke legge inn timer eller ferie tilbake i tid.</p>
        <div class="mt-5 flex justify-end"><button type="button" class={btn.secondary} onClick={close}>OK</button></div>
      </Modal>
    </div>
  );
}

export default function AdminApp() {
  const isStaff = () => pb.authStore.isValid && pb.authStore.record?.collectionName === "staff";
  const [authed, setAuthed] = useState(isStaff);

  useEffect(() => {
    if (!isStaff()) return;
    pb.collection("staff").authRefresh().catch(() => {
      pb.authStore.clear();
      setAuthed(false);
    });
  }, []);

  const logout = () => {
    pb.authStore.clear();
    setAuthed(false);
  };
  return authed ? <Dashboard onLogout={logout} /> : <Login onLogin={() => setAuthed(true)} />;
}
