export const CATEGORY_SLUGS: Record<string, string> = {
  "Texting & Dating": "texting-dating",
  "Communication": "communication",
  "Breakups & Exes": "breakups-exes",
  "Program Reviews": "program-reviews",
};

// カテゴリページ（/category/<slug>/）の見出し・説明文
export const CATEGORY_INFO: Record<string, { heading: string; description: string }> = {
  "Texting & Dating": {
    heading: "Texting & Dating Advice",
    description:
      "Calm, practical advice for the early stages: what to do when he doesn't text back, how to read mixed signals, and how to ask where things are going.",
  },
  "Communication": {
    heading: "Relationship Communication",
    description:
      "How couples talk, fight fair, and stay close over time: research-informed communication habits for relationships that last.",
  },
  "Breakups & Exes": {
    heading: "Breakups, Distance & Exes",
    description:
      "Honest guidance for when he pulls away or the relationship ends: signs of fading interest, whether to contact an ex, and how to protect your own well-being.",
  },
  "Program Reviews": {
    heading: "Relationship Program Reviews",
    description:
      "Research-based reviews of paid relationship advice programs, with prices checked on the official pages, scores, and who should skip them.",
  },
};

export function categorySlug(category: string): string {
  return CATEGORY_SLUGS[category] ?? category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
