// アフィリエイトリンクの一元管理ファイル。
// 記事Markdown本文にはリンクを直書きせず、必ず offerKey 経由でここを参照すること。
// ホップリンクは affiliate/vendor 指定の形式（暗号化ホップリンクは ClickBank 管理画面で発行。切り替えるときは url を書き換えるだけ）。
// 2026-12-14 に転送先を確認: HISSECRET → hissecretobsession.com/freepresentation.php、REWRITEHIM → relationshiprewritemethod.com/1/。
// どちらも転送先の決済リンクに aff=masashi55k が付くことを確認済み。
// 2026-12-15 に決済ページで価格を再確認（HSO $49.00 / RR $47.00、一回払い、60日返金、カートに追加商品なし）。HSO の決済リンクは静的HTMLでは aff=hso で、ClickBank の hop.min.js がブラウザ側でアフィリエイトを付ける。

export interface AffiliateOffer {
  name: string;
  url: string;
  ctaText: string;
  // CTA の前に置く一言（記事冒頭と末尾で共通）
  pitch: string;
  // 記事冒頭 CTA の太字の書き出し
  topLead: string;
  // 記事中盤 CTA（本文の <!-- cta --> マーカー）の一文
  midLead: string;
  // レビュー・代替案・比較記事の冒頭オファーボックス（src/components/OfferBox.astro）の内容
  box?: OfferBoxData;
}

// オファーボックスの図。捏造しないこと:
//   image … 実物の素材（無料サンプルなど）から切り出した画像だけ。caption に出典を書く
//   steps … 販売ページに書かれた構成を、こちらで図解したもの。caption に「自作の図解」と書く
export type OfferVisual =
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number }
  | {
      type: "steps";
      title: string;
      caption: string;
      steps: { label: string; title: string; text: string; tag?: string }[];
    };

export interface OfferBoxData {
  product: string;
  // 「何が手に入るか」ちょうど3点（販売ページで確認できた内容だけ。結果の約束は書かない）
  gets: string[];
  // 実価格（決済ページで確認した額。一回払いを明記）
  price: string;
  // 比較記事などで、2つ目のオファーとして1行で出すときの短い価格
  priceShort: string;
  guarantee: string;
  priceChecked: string; // YYYY-MM-DD
  // どこで確認したか（例: "the official sales page" / "the official checkout page"）
  checkedWhere: string;
  // 価格の補足（任意の追加商品など）。ボックスの注記に出す
  priceNote?: string;
  // 未使用の開示（外さないこと）
  unusedNote: string;
  // 2つ目のオファーとして出すときの書き出し
  altLead: string;
  visual?: OfferVisual;
}


export const affiliateOffers: Record<string, AffiliateOffer> = {
  // His Secret Obsession（ClickBank ベンダーID: HISSECRET、販売元 Blink Publishing / James Bauer）
  primary: {
    name: "His Secret Obsession",
    url: "https://hop.clickbank.net/?affiliate=masashi55k&vendor=HISSECRET",
    ctaText: "See His Secret Obsession",
    topLead: "Looking for a structured program?",
    midLead:
      "If a structured program on what men respond to sounds useful, you can check the current price and the 60-day refund terms on the official page.",
    pitch:
      "His Secret Obsession is a digital relationship program by coach James Bauer, built around what he calls the \"hero instinct\": ways of showing a man he's appreciated and needed. One-time price, 60-day refund window.",
    box: {
      product: "His Secret Obsession",
      gets: [
        "A guide to the \"hero instinct\": showing appreciation and respect",
        "Named phrases, texts and actions (\"signals\") with examples",
        "Short enough to read in an afternoon, per the sales page",
      ],
      price: "$49 one-time payment",
      priceShort: "$49 one-time",
      guarantee: "60-day money-back, via ClickBank",
      priceChecked: "2026-12-15",
      checkedWhere: "the official checkout page",
      unusedNote: "Research-based review: we haven't bought or used the program.",
      altLead: "In a current relationship rather than after a breakup?",
      // 販売ページ（2026-12-14 確認）に載っている項目を、こちらで図にしたもの。結果を約束する文言は入れない。
      visual: {
        type: "steps",
        title: "What the program covers, by topic",
        caption:
          "Our own diagram of the topics listed on the official sales page; the names are the program's. No program can guarantee how another person feels.",
        steps: [
          { label: "The idea", title: "\"Hero instinct\"", text: "Feeling needed, respected and appreciated" },
          { label: "Everyday", title: "Signals", text: "Glimpse Phrase, Fascination Signal, Silent Action Signals, \"I Owe You\", \"Damsel in Distress\"" },
          { label: "Talking", title: "The X-Ray Question", text: "Presented as a way to learn what he thinks of you" },
          { label: "Long term", title: "Private Island signal", text: "Presented as what makes him see you as \"the one\"" },
          { label: "Distance", title: "12-word text, Ex-Back Signal", text: "For when he has pulled away or left" },
        ],
      },
    },
  },
  // Relationship Rewrite Method（ClickBank ベンダーID: REWRITEHIM、同じ販売元）
  rewrite: {
    name: "Relationship Rewrite Method",
    url: "https://hop.clickbank.net/?affiliate=masashi55k&vendor=REWRITEHIM",
    ctaText: "See the Relationship Rewrite Method",
    topLead: "Hoping to rebuild things after a breakup?",
    midLead:
      "If you've decided you want to try to reconnect, and the other person is open to contact, you can check the current price and the 60-day refund terms on the official page.",
    pitch:
      "The Relationship Rewrite Method is a digital program by James Bauer on rebuilding a strained or ended relationship through appreciation, positive interactions and healthy boundaries. One-time price, 60-day refund window.",
    box: {
      product: "Relationship Rewrite Method",
      gets: [
        "Gottman's 5-to-1 ratio of positive to negative moments, applied",
        "Guidance on compliments, requests and healthy boundaries",
        "A 4-minute first exercise and a strategy for when he's ignoring you",
      ],
      price: "$47 one-time payment",
      priceShort: "$47 one-time",
      guarantee: "60-day money-back, via ClickBank",
      priceChecked: "2026-12-15",
      checkedWhere: "the official checkout page",
      unusedNote: "Research-based review: we haven't bought or used the program.",
      altLead: "Focused on an ex, or a relationship that's gone cold?",
      visual: {
        type: "steps",
        title: "What the program covers, by topic",
        caption:
          "Our own diagram of the topics listed on the official sales page; the names are the program's. No program can make someone come back.",
        steps: [
          { label: "Start", title: "4-minute exercise", text: "The first step the sales page points you to" },
          { label: "Core", title: "5-to-1 ratio", text: "More positive moments than negative ones" },
          { label: "Topic", title: "Reciprocity", text: "Giving back what you receive" },
          { label: "Topic", title: "Compliments", text: "Making them specific and natural" },
          { label: "Topic", title: "Storytelling", text: "Presented as a way to make him root for the relationship" },
          { label: "Topic", title: "The Power of the Request", text: "Asking for things in a way that gets him invested" },
          { label: "Topic", title: "Scarcity", text: "Framed as healthy boundaries and self-esteem" },
          { label: "If ignored", title: "Foot in the door", text: "A strategy for when he's ignoring you" },
        ],
      },
    },
  },
};

export function getOffer(offerKey: string): AffiliateOffer {
  const offer = affiliateOffers[offerKey];
  if (!offer) {
    throw new Error(`Unknown affiliate offer key: ${offerKey}`);
  }
  return offer;
}

// ClickBank の tid（トラッキングID）を付けたホップリンクを返す。
// 「どの記事のどの位置（冒頭 t / 中盤 m / 末尾 b）から売れたか」が分かる。
// tid は英数字のみ・24文字以内（例: thissecretobsessionrevie）。記事間で重複しないことは tools/check_dist.py で確認する。
export type CtaPlacement = "top" | "middle" | "bottom";

export function hoplinkWithTid(url: string, placement: CtaPlacement, articleId: string): string {
  const prefix = placement === "top" ? "t" : placement === "middle" ? "m" : "b";
  const tid = (prefix + articleId.replace(/[^a-z0-9]/gi, "")).slice(0, 24);
  const u = new URL(url);
  u.searchParams.set("tid", tid);
  return u.toString();
}
