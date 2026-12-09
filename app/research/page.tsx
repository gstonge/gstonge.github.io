import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import AreaFigure from "@/components/AreaFigure";
import { getResearchAreas } from "@/lib/data";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  const areas = getResearchAreas();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Research</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
        How things spread, and how to see them coming.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        We combine network science, stochastic processes, and Bayesian inference
        to understand contagion — from the mathematics of how it unfolds on
        networks to tools that help public health detect and forecast epidemics.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {areas.map((a, i) => (
          <Link
            key={a.slug}
            href={`/research/${a.slug}/`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg"
          >
            <div className="relative">
              <AreaFigure area={a} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" hover />
              {a.callout && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm ring-1 ring-border backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {a.callout.label}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-serif text-sm italic text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium leading-snug text-foreground">
                {a.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{a.tagline}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {a.directions.map((d) => (
                  <li
                    key={d.title}
                    className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                  >
                    {d.title}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                Explore
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
