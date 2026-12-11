/** Logos the timeline knows how to draw. Add a key here and in Timeline.tsx to support a new one. */
export type TimelineLogo = 'ibm';

/** One entry on the Experience or Education timeline. */
export interface TimelineEntry {
    id: string;
    title: string;
    organization: string;
    period: string;
    highlights: string[];
    logo?: TimelineLogo;
}

export interface Project {
    title: string;
    summary: string;
    tags: string[];
    external_link: string;
    slug: string;
    featured: boolean;
}

export interface Publication {
    title: string;
    authors: string[];
    /** ISO 8601 timestamp, e.g. "2025-07-01T00:00:00Z". */
    date: string;
    /** Full venue name, e.g. "Transactions of the Association for Computational Linguistics (TACL)". */
    publication: string;
    /** Short label for the venue badge, e.g. "TACL". */
    venue: string;
    url_pdf: string;
    doi: string;
    abstract: string;
    links: { name: string; url: string }[];
    slug: string;
}

/** A short titled line, used for teaching roles and awards. */
export interface Honor {
    title: string;
    detail: string;
}
