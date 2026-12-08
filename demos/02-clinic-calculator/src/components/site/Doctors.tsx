import { studio } from "@/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

/** Врачи без стоковых портретов: инициалы, специализация, стаж. */
export default function Doctors() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="Врачи"
          title="Каждый врач — в своей специализации"
          aside={<p className="max-w-[36ch] text-muted">Демо-профили. Для реальной клиники сюда добавляются фото врачей, дипломы и сертификаты.</p>}
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {studio.doctors.map((d, i) => (
            <li key={d.name}>
              <Reveal delay={i * 0.06} className="card flex h-full flex-col gap-6 p-6">
                <span className="h-display grid h-16 w-16 place-items-center rounded-2xl bg-accent-soft text-2xl text-accent" aria-hidden="true">
                  {d.name.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{d.name}</h3>
                  <p className="text-sm font-medium text-accent">{d.role}</p>
                </div>
                <dl className="mt-auto space-y-1 border-t border-line pt-4 text-sm">
                  <div className="flex justify-between gap-3"><dt className="text-muted">Опыт</dt><dd className="font-medium">{d.experience.replace("Стаж ", "")}</dd></div>
                  <div><dt className="sr-only">Направление</dt><dd className="text-muted">{d.focus}</dd></div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
