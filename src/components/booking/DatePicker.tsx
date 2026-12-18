import { useMemo, useState } from "preact/hooks";
import type { BookingCopy } from "@/i18n/booking";

export type Vacation = { start_date: string; end_date: string };

const pad = (n: number) => String(n).padStart(2, "0");
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** ISO 8601 week number */
function isoWeek(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/** Must match server HORIZON_MONTHS (pb_hooks/lib/booking.js) */
const HORIZON_MONTHS = 5;
export function lastBookable(now = new Date()) {
  return ymd(new Date(now.getFullYear(), now.getMonth() + HORIZON_MONTHS, now.getDate()));
}

/** Mon–Thu only, from tomorrow, within horizon, not in a vacation period */
export function isBookable(d: Date, today: string, vacations: Vacation[]) {
  const wd = d.getDay();
  if (wd === 0 || wd === 5 || wd === 6) return false;
  const s = ymd(d);
  if (s <= today || s > lastBookable()) return false;
  return !vacations.some((v) => s >= v.start_date && s <= v.end_date);
}

interface Props {
  copy: BookingCopy;
  value: string | null;
  vacations: Vacation[];
  onChange: (date: string) => void;
}

export default function DatePicker({ copy, value, vacations, onChange }: Props) {
  const now = new Date();
  const today = ymd(now);
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const isCurrentMonth = month.getFullYear() === now.getFullYear() && month.getMonth() === now.getMonth();
  const maxMonth = new Date(now.getFullYear(), now.getMonth() + HORIZON_MONTHS, 1);
  const isLastMonth = month >= maxMonth;

  const weeks = useMemo(() => {
    const first = new Date(month);
    const offset = (first.getDay() + 6) % 7; // Monday-first
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset);
    const rows: Date[][] = [];
    for (let w = 0; w < 6; w++) {
      const row = Array.from({ length: 7 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + i));
      if (w > 0 && row[0].getMonth() !== month.getMonth()) break;
      rows.push(row);
    }
    return rows;
  }, [month]);

  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div class="rounded-card border border-line bg-paper p-4 sm:p-6 max-w-md">
      <div class="flex items-center justify-between mb-4">
        <button type="button" onClick={() => shift(-1)} disabled={isCurrentMonth} aria-label={copy.prevMonth}
          class="grid size-10 place-items-center rounded-full hover:bg-sand disabled:opacity-30 disabled:hover:bg-transparent">
          <span aria-hidden="true">←</span>
        </button>
        <p class="font-serif text-xl capitalize" aria-live="polite">{copy.months[month.getMonth()]} {month.getFullYear()}</p>
        <button type="button" onClick={() => shift(1)} disabled={isLastMonth} aria-label={copy.nextMonth}
          class="grid size-10 place-items-center rounded-full hover:bg-sand disabled:opacity-30 disabled:hover:bg-transparent">
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <table class="w-full text-center tabular-nums" role="grid">
        <thead>
          <tr class="text-xs uppercase tracking-wide text-muted">
            <th class="pb-2 font-normal text-sage-500" scope="col">{copy.week}</th>
            {copy.weekdays.map((d) => <th key={d} class="pb-2 font-normal" scope="col">{d}</th>)}
          </tr>
        </thead>
        <tbody>
          {weeks.map((row) => (
            <tr key={ymd(row[0])}>
              <td class="text-xs text-sage-500">{isoWeek(row[0])}</td>
              {row.map((d) => {
                const s = ymd(d);
                const inMonth = d.getMonth() === month.getMonth();
                const ok = inMonth && isBookable(d, today, vacations);
                const selected = value === s;
                return (
                  <td key={s} class="p-0.5">
                    {inMonth && (
                      <button type="button" disabled={!ok} onClick={() => onChange(s)} aria-pressed={selected}
                        class={[
                          "mx-auto grid size-10 place-items-center rounded-full text-[15px] transition-colors",
                          selected ? "bg-clay-600 text-white font-medium" : ok ? "text-forest-950 hover:bg-sage-100 font-medium" : "text-forest-950/25 cursor-default",
                          s === today && !selected ? "ring-1 ring-line" : "",
                        ].join(" ")}>
                        {d.getDate()}
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
