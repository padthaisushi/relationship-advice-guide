// アフィリエイトリンクの一元管理ファイル。
// 記事Markdown本文にはリンクを直書きせず、必ず offerKey 経由でここを参照すること。
// ホップリンクは affiliate/vendor 指定の形式（暗号化ホップリンクは ClickBank 管理画面で発行。切り替えるときは url を書き換えるだけ）。
// 2026-12-14 に転送先を確認: HISSECRET → hissecretobsession.com/freepresentation.php、REWRITEHIM → relationshiprewritemethod.com/1/。
// どちらも転送先の決済リンクに aff=masashi55k が付くことを確認済み。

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
