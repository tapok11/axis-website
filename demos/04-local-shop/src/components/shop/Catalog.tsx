"use client";

import { useState } from "react";
import { shop, ui } from "@/content";
import { formatPrice } from "@/lib/format";
import QtyStepper from "@/components/cart/QtyStepper";
import { cart, useCart } from "@/components/cart/store";
import ProductArt from "./ProductArt";

export default function Catalog() {
  const [cat, setCat] = useState("all");
  const lines = useCart();
  const list = shop.products.filter((p) => cat === "all" || p.category === cat);

  return (
    <section id="catalog" aria-labelledby="catalog-title" className="section bg-surface">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">{ui.sections.catalog.eyebrow}</p>
            <h2 id="catalog-title" className="h-section">{ui.sections.catalog.title}</h2>
          </div>
          <div role="group" aria-label={ui.sections.catalog.categories} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
            {shop.categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-[15px] font-medium transition-colors ${
                  cat === c.id ? "border-ink bg-ink text-bg" : "border-line hover:bg-surface-2"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const qty = lines.find((l) => l.id === p.id)?.qty ?? 0;
            return (
              <li key={p.id} className="flex flex-col rounded-3xl border border-line bg-bg p-4">
                <figure className="relative rounded-2xl bg-gradient-to-b from-[#fbf6ef] to-surface-2 p-4">
                  <ProductArt product={p} className="mx-auto aspect-[5/4] w-full max-w-[260px]" />
                  <figcaption className="sr-only">{p.alt}</figcaption>
                  {p.badge && <span className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-ink">{p.badge}</span>}
                </figure>
                <div className="mt-4 flex flex-1 flex-col px-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug">{p.name}</h3>
                    <span className="shrink-0 text-sm text-muted">{p.size}</span>
                  </div>
                  <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  {p.preorder && <p className="mt-2 text-sm font-medium text-accent">{ui.sections.catalog.preorder}</p>}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xl font-bold tabular-nums">{formatPrice(p.price)}</span>
                    {qty > 0 ? (
                      <QtyStepper id={p.id} qty={qty} name={p.name} />
                    ) : (
                      <button type="button" onClick={() => cart.add(p.id)} className="btn-primary min-h-11 px-5">
                        {ui.sections.catalog.toCart}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
