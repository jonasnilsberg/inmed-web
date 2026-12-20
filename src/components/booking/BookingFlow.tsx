import { useEffect, useRef, useState } from "preact/hooks";
import type { Lang } from "@/i18n/ui";
import { bookingCopy } from "@/i18n/booking";
import { localePath } from "@/i18n/utils";
import DatePicker, { ymd, type Vacation } from "./DatePicker";
import PhoneField from "../PhoneField";
import { toStored } from "@/lib/phone";

type Slot = { start: string; end: string; available: boolean };
type Type = 1 | 2;
type Status = "idle" | "submitting" | "success" | "booked" | "limited" | "tooMany" | "error";

const API = "/pb/api";

function fmtDate(date: string, lang: Lang) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString({ no: "nb-NO", en: "en-GB", de: "de-DE" }[lang], {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

// Must match server (pb_hooks/lib/booking.js NAME_RE)
const NAME_RE = /^[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u017F' -]{1,40}$/;
const validName = (n: string) => NAME_RE.test(n.trim()) && /[A-Za-z\u00C0-\u017F]/.test(n);

export default function BookingFlow({ lang, homeHref }: { lang: Lang; homeHref: string }) {
  const c = bookingCopy[lang];
  const [vacations, setVacations] = useState<Vacation[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [type, setType] = useState<Type | null>(null);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", comment: "" });
  const [country, setCountry] = useState("NO");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [infoType, setInfoType] = useState<Type | null>(null);

  const typeRef = useRef<HTMLElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const infoRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const infoDialogRef = useRef<HTMLDialogElement>(null);

  const scrollTo = (el: HTMLElement | null) =>
    setTimeout(() => el?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

  // Vacations + optional notice
  useEffect(() => {
    const today = ymd(new Date());
    fetch(`${API}/collections/vacations/records?perPage=200&filter=${encodeURIComponent(`end_date >= "${today}"`)}&fields=start_date,end_date`)
      .then((r) => r.json())
      .then((d) => setVacations(d.items ?? []))
      .catch(() => {});
    fetch(`${API}/collections/settings/records?perPage=1`)
      .then((r) => r.json())
      .then((d) => {
        const s = d.items?.[0];
        if (s?.show_booking_notice) setNotice(s[`booking_notice_${lang}`] || (lang === "de" && s.booking_notice_en) || s.booking_notice_no || null);
      })
      .catch(() => {});
  }, []);

  async function loadSlots(d: string, t: Type) {
    setLoading(true);
    setLoadError(false);
    setSlot(null);
    try {
      const r = await fetch(`${API}/inmed/availability?date=${d}&type=${t}`);
      if (!r.ok) throw new Error();
      setSlots((await r.json()).slots);
    } catch {
      setSlots(null);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  function pickDate(d: string) {
    setDate(d);
    if (type) {
      loadSlots(d, type);
      scrollTo(timeRef.current);
    } else scrollTo(typeRef.current);
  }

  function pickType(t: Type) {
    setType(t);
    if (date) {
      loadSlots(date, t);
      scrollTo(timeRef.current);
    }
  }

  function pickSlot(s: Slot) {
    setSlot(s);
    scrollTo(infoRef.current);
  }

  const phoneStored = toStored(country, form.phone);
  const errors = {
    firstName: !validName(form.firstName),
    lastName: !validName(form.lastName),
    phone: !phoneStored,
  };
  const valid = !errors.firstName && !errors.lastName && !errors.phone;
  const ready = !!(date && type && slot);

  async function submit(e: Event) {
    e.preventDefault();
    setTouched(true);
    if (!valid || !ready || status === "submitting") return;
    setStatus("submitting");
    try {
      const r = await fetch(`${API}/inmed/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, type, start: slot!.start, ...form, phone: "+" + phoneStored }),
      });
      setStatus(r.ok ? "success" : r.status === 409 ? "booked" : r.status === 429 ? "limited" : r.status === 422 ? "tooMany" : "error");
    } catch {
      setStatus("error");
    }
    dialogRef.current?.showModal();
  }

  function closeResult() {
    dialogRef.current?.close();
    if (status === "booked" && date && type) {
      loadSlots(date, type);
      scrollTo(timeRef.current);
    }
    setStatus("idle");
  }

  function openInfo(t: Type) {
    setInfoType(t);
    infoDialogRef.current?.showModal();
  }

  const set = (k: keyof typeof form) => (e: Event) => setForm({ ...form, [k]: (e.target as HTMLInputElement).value });
  const input = "mt-2 block w-full rounded-xl border border-line bg-paper px-4 py-3 text-forest-950 placeholder:text-muted/60 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-300/60";
  const stepTitle = (n: number, t: string) => (
    <h2 class="flex items-center gap-4 text-2xl sm:text-3xl">
      <span class="grid size-10 shrink-0 place-items-center rounded-full bg-sage-100 font-serif text-lg text-sage-700">{n}</span>
      {t}
    </h2>
  );

  const summaryRows: [string, string][] = [
    [c.summaryType, type ? c.types[type].name : c.notSelected],
    [c.summaryDate, date ? fmtDate(date, lang) : c.notSelected],
    [c.summaryTime, slot ? `${slot.start}–${slot.end}` : c.notSelected],
  ];

  return (
    <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-8 space-y-16">
        <section class="space-y-6 scroll-mt-28">
          {stepTitle(1, c.step1)}
          {notice && <p class="max-w-md rounded-card border border-clay-500/40 bg-clay-500/5 p-4 text-forest-900">{notice}</p>}
          <DatePicker copy={c} value={date} vacations={vacations} onChange={pickDate} />
        </section>

        <section ref={typeRef} class="space-y-6 scroll-mt-28">
          {stepTitle(2, c.step2)}
          <div class="grid gap-4 sm:grid-cols-2">
            {([1, 2] as Type[]).map((t) => {
              const active = type === t;
              return (
                <div key={t} class={["relative rounded-card border p-6 transition-colors", active ? "border-clay-600 bg-clay-600 text-white" : "border-line bg-paper hover:border-sage-500"].join(" ")}>
                  <button type="button" onClick={() => pickType(t)} aria-pressed={active} class="block w-full text-left after:absolute after:inset-0 after:content-['']">
                    <span class="block font-serif text-2xl">{c.types[t].name}</span>
                    <span class={["mt-1 block", active ? "text-white/80" : "text-muted"].join(" ")}>{c.types[t].duration}</span>
                  </button>
                  <button type="button" onClick={() => openInfo(t)}
                    class={["relative z-10 mt-4 text-sm font-medium underline underline-offset-4", active ? "text-white" : "text-clay-700"].join(" ")}>
                    {c.moreInfo}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section ref={timeRef} class="space-y-6 scroll-mt-28">
          {stepTitle(3, c.step3)}
          {!date || !type ? (
            <p class="text-muted">{c.pickDateFirst}</p>
          ) : loading ? (
            <p class="text-muted" aria-live="polite">{c.loading}</p>
          ) : loadError ? (
            <p class="text-clay-700">{c.loadError}</p>
          ) : slots && slots.some((s) => s.available) ? (
            <>
              <p class="text-muted first-letter:uppercase">{fmtDate(date, lang)}</p>
              <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {slots.map((s) => {
                  const active = slot?.start === s.start;
                  return (
                    <button key={s.start} type="button" disabled={!s.available} onClick={() => pickSlot(s)} aria-pressed={active}
                      class={[
                        "rounded-xl border px-3 py-3 tabular-nums text-[15px] transition-colors",
                        active ? "border-clay-600 bg-clay-600 text-white font-medium"
                          : s.available ? "border-line bg-paper hover:border-sage-500 hover:bg-sage-100"
                          : "border-transparent bg-sand/60 text-forest-950/30 line-through cursor-not-allowed",
                      ].join(" ")}>
                      {s.start}–{s.end}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <p class="text-muted">{c.noSlots}</p>
          )}
        </section>

        <section ref={infoRef} class="space-y-6 scroll-mt-28">
          {stepTitle(4, c.step4)}
          <form id="booking-form" onSubmit={submit} noValidate class="grid gap-5 sm:grid-cols-2 max-w-2xl">
            <label class="block">
              <span class="text-sm font-medium">{c.firstName} *</span>
              <input class={input} autocomplete="given-name" value={form.firstName} onInput={set("firstName")} aria-invalid={touched && errors.firstName} />
              {touched && errors.firstName && <span class="mt-1 block text-sm text-clay-700">{form.firstName.trim() ? c.invalidName : c.required}</span>}
            </label>
            <label class="block">
              <span class="text-sm font-medium">{c.lastName} *</span>
              <input class={input} autocomplete="family-name" value={form.lastName} onInput={set("lastName")} aria-invalid={touched && errors.lastName} />
              {touched && errors.lastName && <span class="mt-1 block text-sm text-clay-700">{form.lastName.trim() ? c.invalidName : c.required}</span>}
            </label>
            <div class="sm:col-span-2">
              <label for="booking-phone" class="text-sm font-medium">{c.phone} *</label>
              <PhoneField id="booking-phone" country={country} number={form.phone} onCountry={setCountry}
                onNumber={(v) => setForm({ ...form, phone: v })} locale={{ no: "nb-NO", en: "en-GB", de: "de-DE" }[lang]}
                countryLabel={c.country} inputClass={input} invalid={touched && errors.phone} />
              {touched && errors.phone && <span class="mt-1 block text-sm text-clay-700">{c.invalidPhone}</span>}
            </div>
            <label class="block sm:col-span-2">
              <span class="text-sm font-medium">{c.comment}</span>
              <textarea class={input + " min-h-28"} maxLength={1000} value={form.comment} onInput={set("comment")} />
              <span class="mt-1 block text-sm text-muted">{c.commentHint}</span>
            </label>
          </form>
        </section>
      </div>

      <aside class="lg:col-span-4">
        <div class="lg:sticky lg:top-28 rounded-card bg-forest-900 p-8 text-paper">
          <p class="text-sm font-medium uppercase tracking-[0.14em] text-sage-300">{c.summary}</p>
          <dl class="mt-6 space-y-4">
            {summaryRows.map(([k, v]) => (
              <div key={k}>
                <dt class="text-sm text-paper/60">{k}</dt>
                <dd class="mt-0.5 text-lg first-letter:uppercase">{v}</dd>
              </div>
            ))}
          </dl>
          <button type="submit" form="booking-form" disabled={!ready || status === "submitting"}
            class="mt-8 w-full rounded-full bg-clay-500 px-6 py-3.5 font-medium text-white transition-colors hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-40">
            {status === "submitting" ? c.submitting : c.submit}
          </button>
          <p class="mt-4 text-xs leading-relaxed text-paper/60">
            {c.privacyNote}{" "}
            <a href={localePath("/personvern", lang)} class="underline underline-offset-2 hover:text-paper">{c.privacyLink}</a>.
          </p>
        </div>
      </aside>

      <dialog ref={dialogRef} onClose={() => status !== "success" && setStatus("idle")}
        class="m-auto w-[min(32rem,calc(100%-2rem))] rounded-card bg-paper p-8 text-forest-950 shadow-soft backdrop:bg-forest-950/50">
        {status === "success" ? (
          <>
            <h2 class="text-3xl">{c.successTitle}</h2>
            <p class="mt-3 text-muted">{c.successText}</p>
            <dl class="mt-6 space-y-3 border-y border-line py-5">
              {summaryRows.map(([k, v]) => (
                <div key={k} class="flex justify-between gap-4"><dt class="text-muted">{k}</dt><dd class="text-right first-letter:uppercase">{v}</dd></div>
              ))}
            </dl>
            <a href={homeHref} class="mt-6 inline-block rounded-full bg-clay-600 px-6 py-3 font-medium text-white hover:bg-clay-700">{c.backHome}</a>
          </>
        ) : status === "booked" ? (
          <>
            <h2 class="text-3xl">{c.bookedTitle}</h2>
            <p class="mt-3 text-muted">{c.bookedText}</p>
            <button type="button" onClick={closeResult} class="mt-6 rounded-full bg-clay-600 px-6 py-3 font-medium text-white hover:bg-clay-700">{c.pickAnother}</button>
          </>
        ) : (
          <>
            <h2 class="text-3xl">{c.errorTitle}</h2>
            <p class="mt-3 text-muted">{status === "limited" ? c.limitedText : status === "tooMany" ? c.tooManyText : c.errorText}</p>
            <button type="button" onClick={closeResult} class="mt-6 rounded-full bg-clay-600 px-6 py-3 font-medium text-white hover:bg-clay-700">{c.tryAgain}</button>
          </>
        )}
      </dialog>

      <dialog ref={infoDialogRef} class="m-auto w-[min(32rem,calc(100%-2rem))] rounded-card bg-paper p-8 text-forest-950 shadow-soft backdrop:bg-forest-950/50">
        {infoType && (
          <>
            <h2 class="text-3xl">{c.types[infoType].name}</h2>
            <p class="mt-1 text-muted">{c.types[infoType].duration}</p>
            <p class="mt-4 leading-relaxed">{c.types[infoType].info}</p>
          </>
        )}
        <form method="dialog"><button class="mt-6 rounded-full border border-line px-5 py-2.5 font-medium hover:bg-sand">{c.close}</button></form>
      </dialog>
    </div>
  );
}
