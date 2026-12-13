import { ui } from "@/content";
import Link from "next/link";

export default function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label={ui.breadcrumbs} className="text-sm text-muted">
      <ol className="flex flex-wrap gap-2">
        <li><Link href="/" className="underline-offset-4 hover:underline">{ui.home}</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">{current}</li>
      </ol>
    </nav>
  );
}
