import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import AreaFigure from "@/components/AreaFigure";
import PublicationItem from "@/components/PublicationItem";
import { getResearchAreas } from "@/lib/data";
import type { Publication } from "@/lib/types";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getResearchAreas().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const area = getResearchAreas().find((a) => a.slug === slug);
  return area ? { title: area.title, description: area.tagline } : {};
}

const paperUrl = (p: Publication) => p.fulltext ?? p.arxiv ?? p.medrxiv;
const paperMeta = (p: Publication) =>
  p.insubmission ? `Preprint · ${p.year}` : `${p.journal ?? ""} · ${p.year}`;

function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
    </span>
  );
}

export default async function ResearchAreaPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const areas = getResearchAreas();
  const index = areas.findIndex((a) => a.slug === slug);
  if (index < 0) notFound();
  const area = areas[index];
  const prev = areas[(index - 1 + areas.length) % areas.length];
  const next = areas[(index + 1) % areas.length];

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/research/"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <FiArrowLeft /> All research
      </Link>

      {/* Hero */}
      <section className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_minmax(0,22rem)]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            Research area {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {area.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/85">{area.summary}</p>
        </div>
        <AreaFigure
          area={area}
          sizes="(min-width: 768px) 22rem, 100vw"
          className="aspect-[4/3] rounded-2xl ring-1 ring-border"
        />
      </section>

      {/* Callout */}
      {area.callout && (
        <aside className="mt-10 flex flex-col gap-4 rounded-2xl border border-accent/40 bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-1.5">
              <LiveDot />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {area.callout.label}
              </p>
              <p className="mt-1 leading-relaxed text-foreground">{area.callout.text}</p>
            </div>
          </div>
          <a
            href={area.callout.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:self-center"
          >
            {area.callout.linkText} <FiArrowUpRight />
          </a>
        </aside>
      )}

      {/* Directions */}
      <section className="mt-16">
        <h2 className="font-serif text-3xl font-semibold tracking-tight">Key directions</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {area.directions.map((d, i) => (
            <article
              key={d.title}
              className="flex flex-col rounded-2xl border border-border p-6 transition-colors hover:border-accent/60"
            >
              <p className="font-serif text-3xl italic leading-none text-accent/70">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-foreground">
                {d.title}
              </h3>
              <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
              {(d.papers.length > 0 || d.links.length > 0) && (
                <ul className="mt-auto space-y-2.5 border-t border-border pt-4 text-sm">
                  {d.papers.map((p) => (
                    <li key={p.title}>
                      <a
                        href={paperUrl(p)}
                        target="_blank"
                        rel="noreferrer"
                        className="group/p inline leading-snug text-foreground transition-colors hover:text-accent"
                      >
                        {p.title.split(" ").slice(0, -1).join(" ")}{" "}
                        {/* keep the last word and the arrow together so the arrow never wraps alone */}
                        <span className="whitespace-nowrap">
                          {p.title.split(" ").at(-1)}
                          <FiArrowUpRight
                            size={13}
                            className="ml-0.5 inline align-baseline text-muted group-hover/p:text-accent"
                          />
                        </span>
                      </a>
                      <span className="block text-xs italic text-muted">{paperMeta(p)}</span>
                    </li>
                  ))}
                  {d.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                      >
                        {l.label} <FiArrowUpRight size={13} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Papers */}
      {area.papers.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">
            Papers <span className="text-xl font-normal text-muted">({area.papers.length})</span>
          </h2>
          <ul className="mt-8">
            {area.papers.map((p) => (
              <PublicationItem key={p.title} publi={p} />
            ))}
          </ul>
        </section>
      )}

      {/* Spotlight */}
      {area.spotlight && (
        <aside className="mt-14 overflow-hidden rounded-2xl bg-surface p-8 ring-1 ring-border sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {area.spotlight.kicker}
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-2xl font-medium leading-snug text-foreground sm:text-3xl">
            {area.spotlight.paper.title}
          </h2>
          <p className="mt-2 text-sm italic text-muted">{paperMeta(area.spotlight.paper)}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-foreground/85">{area.spotlight.text}</p>
          <a
            href={paperUrl(area.spotlight.paper)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Read the {area.spotlight.kicker.toLowerCase()} <FiArrowUpRight />
          </a>
        </aside>
      )}

      {/* Prev / next */}
      <nav className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        <Link href={`/research/${prev.slug}/`} className="group rounded-xl p-3 transition-colors hover:bg-surface">
          <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted">
            <FiArrowLeft /> Previous
          </span>
          <span className="mt-1 block font-serif text-lg text-foreground group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
        <Link
          href={`/research/${next.slug}/`}
          className="group rounded-xl p-3 text-right transition-colors hover:bg-surface"
        >
          <span className="flex items-center justify-end gap-1.5 text-xs uppercase tracking-wider text-muted">
            Next <FiArrowRight />
          </span>
          <span className="mt-1 block font-serif text-lg text-foreground group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      </nav>
    </div>
  );
}
