export interface Publication {
  title: string;
  authors: string;
  year: number | string;
  journal?: string;
  volume?: number | string;
  pagenumber?: number | string;
  fulltext?: string;
  arxiv?: string;
  medrxiv?: string;
  github?: string;
  chapter?: string;
  subtitle?: string;
  insubmission?: boolean;
  inpress?: boolean;
  book?: string;
  editor?: string;
  publisher?: string;
  // theses
  thesis?: boolean;
  type?: string;
  "thesis-fulltext"?: string;
}

export interface PublicationsData {
  preprints: Publication[];
  articles: Publication[];
  theses: Publication[];
}

export interface NewsItem {
  date: string;
  // "article" -> New article in <journal>: <title>
  // "preprint" -> New preprint: <title>
  // "note" (or omitted) -> free text (inline markdown ok)
  type?: "article" | "preprint" | "note";
  title?: string;
  journal?: string;
  text?: string;
  url?: string;
  html?: string; // note text pre-rendered to HTML at build time
}

// ---- Research areas (_data/research.yml) ----

export type ResearchArt = "networks" | "contagion" | "surveillance" | "forecasting";

export interface ResearchLink {
  label: string;
  url: string;
  /** optional lead-in text shown before the link */
  note?: string;
}

export interface ResearchDirection {
  title: string;
  text: string;
  papers: Publication[]; // resolved from ids at build time
  links: ResearchLink[];
}

export interface ResearchArea {
  slug: string;
  title: string;
  art: ResearchArt;
  tagline: string;
  summary: string;
  image?: string;
  callout?: { label: string; text: string; url: string; linkText: string };
  directions: ResearchDirection[];
  spotlight?: { kicker: string; paper: Publication; text: string };
  papers: Publication[]; // every paper cited in the area, newest first, deduplicated
}
