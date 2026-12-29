import type { Book } from "../types";

export const uid = () => Math.random().toString(36).slice(2, 10);

/** The phone's own date: the UTC one is already tomorrow from 4 pm in California. */
export const today = (d: Date = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Calendar days, so it reads the same all day (0 = today); rounding takes out the hour a clock change adds. */
export const daysSince = (d: string | null | undefined): number | null =>
  d ? Math.round((new Date(today(new Date(Date.now())) + "T12:00:00").getTime() - new Date(d + "T12:00:00").getTime()) / 86400000) : null;

export const fmt = (d: string | null | undefined): string =>
  d
    ? new Date(d + "T12:00:00").toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

export const blankBook = (): Book => ({
  id: uid(),
  title: "",
  author: "",
  dateFinished: today(),
  themes: [],
  thesis: "",
  topApplication: "",
  applicability: 3,
  rating: 3,
  recall: "",
  keyIdeas: "",
  surprised: "",
  specifics: "",
  quotes: "",
  feynman: "",
  confirms: "",
  contradicts: "",
  links: "",
  decision: "",
  ifSituation: "",
  thenAction: "",
  preMortem: "",
  reviews: [],
  created: new Date().toISOString(),
  depth: "full",
});

export const lastReviewDate = (b: Book): string | null =>
  b.reviews.length ? b.reviews[b.reviews.length - 1].date : null;
