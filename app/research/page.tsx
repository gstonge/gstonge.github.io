import type { Metadata } from "next";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiGlobe, FiTrendingUp, FiUsers } from "react-icons/fi";

export const metadata: Metadata = { title: "Research" };

type Link = { label: string; href: string };

type Project = {
  scale: string;
  title: string;
  description: string;
  icon: IconType; // shown in the header until an image is provided
  image?: string; // e.g. "/assets/research/groups.png" (put files in public/assets/research/)
  links: Link[];
};

const projects: Project[] = [
  {
    scale: "Groups",
    title: "Contagion on higher-order networks",
    description:
      "Diseases, ideas, and behaviors often spread within groups, like households, classrooms, and online communities, not just between pairs of people. We study how group structure creates surprises: sudden outbreaks, hidden hotspots, and persistent pockets of spread.",
    icon: FiUsers,
    links: [
      { label: "Phys. Rev. Lett. 2021", href: "https://doi.org/10.1103/PhysRevLett.127.158301" },
      { label: "Commun. Phys. 2022", href: "https://doi.org/10.1038/s42005-021-00788-w" },
      { label: "Nat. Commun. 2025", href: "https://doi.org/10.1038/s41467-025-59777-0" },
    ],
  },
  {
    scale: "Populations",
    title: "Generating functions and epidemic forecasting",
    description:
      "Outbreaks are random: small chance events decide whether a spark fizzles or takes off. We describe that randomness exactly with probability generating functions, and we build and evaluate forecasts of how epidemics will unfold.",
    icon: FiTrendingUp,
    links: [
      { label: "arXiv 2026", href: "https://arxiv.org/abs/2610.17138" },
      { label: "Epidemics 2024", href: "https://doi.org/10.1016/j.epidem.2024.100748" },
      { label: "Epidemics 2026", href: "https://doi.org/10.1016/j.epidem.2026.100929" },
      { label: "cosmo-notes", href: "https://cosmo-notes.github.io/" },
    ],
  },
  {
    scale: "The world",
    title: "Global spread and pandemic preparedness",
    description:
      "Air travel connects cities into one network that pathogens use to move around the planet. We model how emerging pathogens spread globally, and we design surveillance systems, like wastewater monitoring at airports, that detect them as early as possible.",
    icon: FiGlobe,
    links: [
      { label: "Nat. Med. 2025", href: "https://doi.org/10.1038/s41591-025-03501-4" },
      { label: "medRxiv 2026", href: "https://doi.org/10.64898/2026.02.27.26347250" },
    ],
  },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">Research</h1>
      <p className="mt-3 max-w-2xl text-muted">
        My research follows contagion across scales — from the small groups
        where it starts, to the populations where it grows, to the global
        networks that carry it around the world.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {projects.map((p) => {
          const Icon = p.icon;
          return (
            <article
              key={p.scale}
              className="flex flex-col overflow-hidden rounded-2xl border border-border transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent">
                      <Icon size={28} />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {p.scale}
                </p>
                <h2 className="mt-1 font-serif text-xl font-medium leading-snug text-foreground">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-sm">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-accent hover:underline"
                      >
                        {l.label}
                        <FiArrowUpRight size={13} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
