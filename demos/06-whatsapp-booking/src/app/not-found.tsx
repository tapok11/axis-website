import type { Metadata } from "next";
import Link from "next/link";
import { text } from "@/content";

export const metadata: Metadata = {
  title: text.notFound.title,
  description: text.notFound.description,
};

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="max-w-md text-center">
        <p aria-hidden="true" className="num text-[120px] leading-none text-accent">404</p>
        <h1 className="h-display mt-4 text-3xl">{text.notFound.heading}</h1>
        <p className="mt-3 text-muted">{text.notFound.text}</p>
        <Link href="/" className="btn-primary mt-8">{text.notFound.home}</Link>
      </div>
    </main>
  );
}
