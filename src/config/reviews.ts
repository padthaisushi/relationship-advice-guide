// レビュー記事の「結論ボックス」「スコア内訳」「良い点／物足りない点」のデータ。
// レビュー記事と代替案記事が同じ値を表示するよう、ここに一元化する（記事 frontmatter の reviewKey で参照）。
// スコアは未使用（research-based）での評価。販売ページの宣伝文句ではなく、確認できた事実だけで付ける。
// 総合スコア = 各評価軸の単純平均（小数第1位に四捨五入）。過大にしないこと。

export interface ReviewCriterion {
  name: string;
  score: number; // 10点満点、0.5刻み
  note: string;
}

export interface ReviewData {
  product: string;
  priceChecked: string; // 販売ページを直接URLで確認した日（YYYY-MM-DD）
  price: string;
  guarantee: string;
  bestFor: string;
  criteria: ReviewCriterion[];
  scoreBasis: string;
  pros: string[];
  cons: string[];
}

export const reviews: Record<string, ReviewData> = {
  hso: {
    product: "His Secret Obsession",
    priceChecked: "2026-12-14",
    price: "$49 one-time on the checkout page (the sales page also shows $197 and $97 as \"original\" prices)",
    guarantee: "60-day money-back guarantee, processed by ClickBank",
    bestFor:
      "Women in a basically healthy relationship (or early dating) who want concrete ideas for showing appreciation and respect, and who can ignore the hype",
    criteria: [
      {
        name: "Soundness of the core idea",
        score: 6.5,
        note: "The \"hero instinct\" is the author's own term, not an established psychology concept. The useful part underneath (showing a partner he's appreciated, trusted and needed) is in line with mainstream research on feeling valued and understood.",
      },
      {
        name: "Ease of applying",
        score: 6,
        note: "The sales page promises specific phrases and \"signals\" for common situations and says you can read it in an afternoon. Scripted lines can feel unnatural if used word for word.",
      },
      {
        name: "Value for the price",
        score: 6.5,
        note: "$49 is less than a single session with most counselors. But the core principles are also covered by free and library resources.",
      },
      {
        name: "Guarantee & support",
        score: 7,
        note: "60-day refund window through ClickBank, stated on both the sales and checkout pages. No personal coaching is included in the price we saw.",
      },
      {
        name: "Sales page honesty",
        score: 3,
        note: "Guarantees that \"the man of your choice\" will see you as his other half within 60 days, a \"99%\" statistic with no source, a $197 to $49 \"discount\", and stories the fine print says may be amalgamations.",
      },
      {
        name: "Respect for both partners",
        score: 5,
        note: "Framed around making a man \"obsessed\" and devoted, and some signals lean on playing a role. Useful advice about appreciation is mixed with a pursuit-and-capture framing.",
      },
    ],
    scoreBasis:
      "The overall score is the simple average of the six criteria, rounded to one decimal place. We scored from the official sales page, its text version and the checkout page (all checked 2026-12-14), not from using the program, and we cap every criterion at 8 when we haven't used the product.",
    pros: [
      "Core message (appreciation, trust, respect) is sound",
      "Concrete phrases and examples, per the sales page",
      "One-time price, no subscription at checkout",
      "60-day refund window through ClickBank",
      "Fine print says it isn't a substitute for professional help",
    ],
    cons: [
      "\"Hero instinct\" is marketing, not established science",
      "Sales page guarantees results no one can promise",
      "Inflated \"original\" prices ($197, $97)",
      "Pursuit-and-capture framing may not suit everyone",
      "Not designed for abuse, infidelity or serious conflict",
    ],
  },
  rewrite: {
    product: "Relationship Rewrite Method",
    priceChecked: "2026-12-14",
    price: "$47 one-time on the checkout page (the sales page also mentions $497, $197 and $97)",
    guarantee: "60-day money-back guarantee, processed by ClickBank",
    bestFor:
      "Someone whose relationship has become distant or recently ended, where both people are still in contact and open to talking, who wants a structured way to bring more positive interactions back",
    criteria: [
      {
        name: "Soundness of the core idea",
        score: 6.5,
        note: "Built on appreciation, compliments, reciprocity and the 5-to-1 ratio of positive to negative interactions, which comes from John Gottman's research on couples in conflict. Sound ideas, oversold as a way to \"rewrite his emotions\".",
      },
      {
        name: "Ease of applying",
        score: 6,
        note: "The sales page describes a 4-minute exercise to start with and coaching-style material on compliments, storytelling and requests. We couldn't see the rest of the program.",
      },
      {
        name: "Value for the price",
        score: 6,
        note: "$47 one-time is modest. The underlying principles are widely available, and the same author's His Secret Obsession overlaps in theme.",
      },
      {
        name: "Guarantee & support",
        score: 7,
        note: "60-day refund window through ClickBank, stated on the checkout page. No personal coaching is included in the price we saw.",
      },
      {
        name: "Sales page honesty",
        score: 2.5,
        note: "Claims it works \"almost 100% of the time\", can \"FORCE him to chase you\" even if he's seeing someone else, and puts him \"under a hypnotic spell\". Also a \"5180 people are watching\" counter and three inflated anchor prices.",
      },
      {
        name: "Respect for both partners",
        score: 4.5,
        note: "Some healthy advice on boundaries and authenticity, but the framing is about programming another person's feelings. It doesn't help you accept a clear no, which matters most after a breakup.",
      },
    ],
    scoreBasis:
      "The overall score is the simple average of the six criteria, rounded to one decimal place. We scored from the official sales page, its text version and the checkout page (all checked 2026-12-14), not from using the program, and we cap every criterion at 8 when we haven't used the product.",
    pros: [
      "Core techniques (appreciation, positive interactions) are research-backed ideas",
      "Includes advice on healthy boundaries",
      "Says it requires genuine feelings, not games",
      "One-time price, no subscription at checkout",
      "60-day refund window through ClickBank",
    ],
    cons: [
      "Sales page promises outcomes no program can deliver",
      "Implies you can win back someone who's moved on",
      "Dopamine claims are oversimplified",
      "Inflated anchor prices and a \"people watching\" counter",
      "Overlaps with the author's other programs",
    ],
  },
};

export function getReview(key: string): ReviewData {
  const r = reviews[key];
  if (!r) throw new Error(`Unknown review key: ${key}`);
  return r;
}

export function overallScore(r: ReviewData): number {
  const avg = r.criteria.reduce((s, c) => s + c.score, 0) / r.criteria.length;
  return Math.round(avg * 10) / 10;
}
