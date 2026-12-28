import Section from "./Section";
import { experience } from "../data/resume";
import type { Highlight } from "../data/resume";

function Highlights({ items }: { items: Highlight[] }) {
  return (
    <ul className="flex flex-col gap-1.5 text-cream-2">
      {items.map((point, i) => (
        <li key={i} className="relative pl-[18px]">
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 text-[0.85em] text-orange"
          >
            ▸
          </span>
          {typeof point === "string" ? (
            point
          ) : (
            <>
              {point.text}
              {point.links.map((link) => (
                <span key={link.url}>
                  {" "}
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap border-b border-dotted border-aqua/40 font-mono text-[0.8rem] text-aqua transition-colors hover:border-blue hover:text-blue"
                  >
                    {link.label} ↗
                  </a>
                </span>
              ))}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Points shown before the fold. */
const VISIBLE = 2;

/** Leads with the main points and folds the rest into a native <details>, so
 *  everything stays in the static HTML and works without JavaScript. */
function FoldedHighlights({ items, label }: { items: Highlight[]; label: string }) {
  const rest = items.slice(VISIBLE);
  // Folding a single point would hide it without saving space.
  if (rest.length <= 1) return <Highlights items={items} />;
  return (
    <>
      <Highlights items={items.slice(0, VISIBLE)} />
      <details className="group mt-2">
        <summary className="w-fit cursor-pointer list-none rounded font-mono text-[0.8rem] text-cream-2 transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true" className="text-orange">
            <span className="group-open:hidden">+ </span>
            <span className="hidden group-open:inline">− </span>
          </span>
          <span className="group-open:hidden">{rest.length} more highlights</span>
          <span className="hidden group-open:inline">Show less</span>
          <span className="sr-only"> — {label}</span>
        </summary>
        <div className="mt-2">
          <Highlights items={rest} />
        </div>
      </details>
    </>
  );
}

function OrgName({ org, url }: { org: string; url?: string }) {
  if (!url) return org;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="border-b border-dotted border-aqua/40 transition-colors hover:border-blue hover:text-blue"
    >
      {org}
    </a>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="flex flex-col">
        {experience.map((job, idx) => (
          <li
            key={`${job.org}-${job.period}`}
            className={`grid gap-7 py-5 sm:grid-cols-[200px_1fr] ${idx === 0 ? "" : "border-t border-ink-3"}`}
          >
            <div className="flex flex-row gap-2.5 pt-0.5 sm:flex-col sm:gap-0.5">
              <span className="font-mono text-[0.8rem] text-yellow">
                {job.period}
              </span>
              <span className="font-mono text-[0.75rem] text-cream-4">
                {job.location}
              </span>
            </div>

            <div>
              <h3 className="font-mono text-[1.05rem] text-aqua">
                <OrgName org={job.org} url={job.orgUrl} />
              </h3>
              <ol className="mt-3.5 flex flex-col gap-5 border-l border-ink-3 pl-5">
                {job.positions.map((position) => (
                  <li key={position.name} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-[0.55em] h-2 w-2 rounded-full ring-4 ring-ink ${position.period.endsWith("Present") ? "bg-blue" : "bg-ink-4"}`}
                    />
                    <div className="mb-2 flex flex-wrap items-baseline gap-x-2.5">
                      <h4 className="font-semibold text-cream-1">
                        {position.name}
                      </h4>
                      <span className="font-mono text-[0.78rem] text-yellow">
                        {position.period}
                      </span>
                      {position.note && (
                        <span className="font-mono text-[0.75rem] text-cream-2">
                          ({position.note})
                        </span>
                      )}
                    </div>
                    <FoldedHighlights
                      items={position.highlights}
                      label={`${job.org}, ${position.name}`}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
