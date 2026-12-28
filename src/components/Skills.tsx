import Section from "./Section";
import { moreSkills, skillGroups } from "../data/resume";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-ink-3 bg-ink-2 px-2.5 py-0.5 font-mono text-[0.8rem] text-cream-1"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-ink-3 bg-ink-1 px-[18px] py-4 transition hover:-translate-y-px hover:border-ink-4"
          >
            <h3 className="mb-2.5 font-mono text-[0.78rem] uppercase tracking-[0.08em] text-cream-3">
              {group.title}
            </h3>
            <Tags items={group.items} />
          </div>
        ))}
      </div>
      <details className="group mt-4">
        <summary className="w-fit cursor-pointer list-none rounded font-mono text-[0.85rem] text-cream-2 transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true" className="text-orange">
            <span className="group-open:hidden">+ </span>
            <span className="hidden group-open:inline">− </span>
          </span>
          {moreSkills.length} additional skills
        </summary>
        <div className="mt-3">
          <Tags items={moreSkills} />
        </div>
      </details>
    </Section>
  );
}
