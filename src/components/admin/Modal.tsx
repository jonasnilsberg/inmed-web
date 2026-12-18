import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";

export default function Modal({ open, onClose, title, children }: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ComponentChildren;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose}
      class="m-auto w-[min(34rem,calc(100%-2rem))] rounded-card bg-paper p-0 text-forest-950 shadow-soft backdrop:bg-forest-950/50">
      <div class="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
        <h2 class="text-2xl">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Lukk" class="-mr-2 grid size-9 place-items-center rounded-full text-xl hover:bg-sand">×</button>
      </div>
      <div class="px-6 py-5">{open && children}</div>
    </dialog>
  );
}

export const btn = {
  primary: "rounded-full bg-clay-600 px-5 py-2.5 font-medium text-white hover:bg-clay-700 disabled:opacity-40",
  secondary: "rounded-full border border-line px-5 py-2.5 font-medium hover:bg-sand disabled:opacity-40",
  danger: "rounded-full bg-red-700 px-5 py-2.5 font-medium text-white hover:bg-red-800 disabled:opacity-40",
};
export const field = "mt-1.5 block w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-300/60";
export const labelCls = "block text-sm font-medium";
