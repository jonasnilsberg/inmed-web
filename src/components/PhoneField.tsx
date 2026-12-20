import { useMemo } from "preact/hooks";
import { countryOptions } from "@/lib/phone";

/**
 * Country code select + national number input. Classes passed in to match each form's style.
 * The native select is invisible over a compact "NO +47" label: short when closed, full names when open.
 */
export default function PhoneField({ country, number, onCountry, onNumber, locale, countryLabel, inputClass, invalid, id, autoComplete = "tel-national" }: {
  country: string; number: string; onCountry: (iso: string) => void; onNumber: (v: string) => void;
  locale: string; countryLabel: string; inputClass: string; invalid?: boolean; id?: string; autoComplete?: string;
}) {
  const options = useMemo(() => countryOptions(locale), [locale]);
  const current = options.find((c) => c.iso === country) ?? options[0];
  // Margin goes on the wrapper; "block" would fight "flex"
  const margin = inputClass.match(/\bmt-[\d.]+/)?.[0] ?? "";
  const cls = inputClass.replace(/\b(mt-[\d.]+|block)\b/g, "");
  return (
    <div class={"flex gap-2 " + margin}>
      <div class={cls + " !w-auto relative shrink-0 flex items-center gap-1.5 tabular-nums focus-within:border-sage-500 focus-within:ring-2 focus-within:ring-sage-300/60"}>
        <span class="text-muted text-sm">{current.iso}</span>
        <span>+{current.dial}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" class="size-4 text-muted"><path fill="currentColor" d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
        <select class="absolute inset-0 size-full cursor-pointer opacity-0" aria-label={countryLabel} value={current.iso}
          onChange={(e) => onCountry(e.currentTarget.value)}>
          {options.map((c) => <option key={c.iso} value={c.iso}>{c.name} (+{c.dial})</option>)}
        </select>
      </div>
      <input id={id} class={cls + " block min-w-0"} type="tel" inputMode="tel" autocomplete={autoComplete}
        value={number} onInput={(e) => onNumber(e.currentTarget.value)} aria-invalid={invalid} />
    </div>
  );
}
