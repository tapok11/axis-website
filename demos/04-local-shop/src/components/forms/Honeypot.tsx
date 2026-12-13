import { ui } from "@/content";
/** Скрытое поле-ловушка для ботов. Люди его не видят и не заполняют. */
export default function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        {ui.honeypot}
        <input tabIndex={-1} autoComplete="off" name="company" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
