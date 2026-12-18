#!/usr/bin/env python3
"""Pinterest 用の縦長ピン画像（1000x1500 PNG）を作る。記事には表示しない（投稿用素材）。

使い方（リポジトリのルートで実行）:
    python3 scripts/make-pin-images.py            # PINS にある全記事
    python3 scripts/make-pin-images.py <スラッグ>...  # 指定した記事だけ

- 画像は public/images/pins/<スラッグ>.png に保存する。frontmatter は変更しない。
- デザインは既存のピン画像（public/images/pin_*.png）に合わせている:
  上下の帯、右上と左下の円弧、サイト名、短い線、大きな見出し、補足文、下部のボタン風ラベル。
- サイト名・配色はリポジトリ名から自動で選ぶ。各記事の文言は下の PINS に書く
  （誇大表現は使わず、記事に書いてある内容だけを書く）。
必要なもの: Pillow、DejaVu フォント（/usr/share/fonts/truetype/dejavu/）。
"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARTICLES = ROOT / "src" / "content" / "articles"
OUT = ROOT / "public" / "images" / "pins"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
W, H = 1000, 1500

SITES = {
    "relationship-advice-guide": {
        "name": "RELATIONSHIP COMPASS",
        "bg": (58, 30, 48),
        "accent": (240, 150, 175),
        # (見出し, 補足文, ボタンの文言) 記事に書いてある内容だけ。結果を約束する文言は使わない
        "pins": {
            "his-secret-obsession-review": (
                "His Secret Obsession: Honest Review",
                "What's useful, what's hype, and the price we checked - from a program we haven't used",
                "Score, price & pros/cons",
            ),
            "relationship-rewrite-review": (
                "Relationship Rewrite Method: Honest Review",
                "The research it borrows, the claims to ignore, and who should skip it",
                "Score, price & pros/cons",
            ),
            "his-secret-obsession-alternatives": (
                "Alternatives to His Secret Obsession",
                "Free guides, books, counseling, or another program - which fits your situation",
                "Comparison table inside",
            ),
            "what-to-do-when-he-doesnt-text-back": (
                "He Didn't Text Back. Now What?",
                "How long to wait, what to send (and not send), and when to move on",
                "Calm step-by-step guide",
            ),
            "signs-hes-losing-interest": (
                "Signs He's Losing Interest",
                "Normal settling in vs. real distance - and how to bring it up kindly",
                "Signs + what to say",
            ),
            "communication-tips-for-lasting-relationships": (
                "Communication Habits of Couples Who Last",
                "Bids, gentle start-ups, repair after fights - research made practical",
                "8 habits to try this week",
            ),
            "how-to-ask-where-the-relationship-is-going": (
                "Asking \"What Are We?\"",
                "When to bring it up, what to say, and how to read a vague answer",
                "Scripts + next steps",
            ),
            "should-you-text-your-ex": (
                "Should You Text Your Ex?",
                "How to decide honestly, what no contact is really for, and what to say",
                "Decision guide + examples",
            ),
            "his-secret-obsession-vs-relationship-rewrite": (
                "His Secret Obsession or Relationship Rewrite: Which Fits?",
                "Same author, two situations. Prices, scores and who each fits",
                "Side-by-side comparison",
            ),
            "mixed-signals-from-a-guy": (
                "Mixed Signals From a Guy",
                "Why he's hot and cold, which patterns matter, and how to ask without playing games",
                "Reasons + what to say",
            ),
            "how-to-stop-overthinking-in-a-relationship": (
                "How to Stop Overthinking Your Love Life",
                "Tell a real concern from an anxious spiral, calm the loop, and ask instead of guessing",
                "5 ways to calm the spiral",
            ),
            "how-to-rebuild-trust-in-a-relationship": (
                "How to Rebuild Trust in a Relationship",
                "What each partner needs to do, how long it takes, and when to get help",
                "Realistic step-by-step guide",
            ),
            "signs-hes-serious-about-you": (
                "Signs He's Really Serious About You",
                "The everyday signs that matter, the big gestures that prove less, and how to ask",
                "8 signs + what to say",
            ),
            "how-to-reconnect-after-a-fight": (
                "How to Reconnect After a Fight",
                "Calm down, apologize well, and talk about the real issue",
                "6 steps + what to say",
            ),
            "when-he-says-he-needs-space": (
                "He Says He Needs Space?",
                "What to ask, what to agree on, and how to step back",
                "Calm steps, no games",
            ),
            "anxious-attachment-in-relationships": (
                "Anxious Attachment, Explained",
                "Why protest behaviors backfire, and what to ask for instead",
                "Build security, step by step",
            ),
            "avoidant-attachment-in-relationships": (
                "Why He Pulls Away When It Gets Close",
                "Avoidant attachment: why closeness can feel like pressure",
                "Understand the pattern",
            ),
            "long-distance-relationship-tips": (
                "Long-Distance Relationship Tips That Help",
                "Agree on a rhythm, plan visits, handle jealousy, and talk about closing the gap",
                "Habits that keep you close",
            ),
        },
    },
}

TEXT_DARK = (34, 34, 34)
WHITE = (255, 255, 255)
SUB = (230, 230, 230)


def site_config():
    for key, cfg in SITES.items():
        if key in ROOT.name:
            return cfg
    sys.exit(f"unknown site for repo folder: {ROOT.name}")


def wrap(draw, text, font, maxw):
    lines, cur = [], ""
    for word in text.split():
        trial = (cur + " " + word).strip()
        if draw.textlength(trial, font=font) <= maxw:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def fit(draw, text, path, maxw, max_lines, start, stop):
    # 行数の上限に収まり、どの単語もはみ出さない最大サイズを選ぶ
    for size in range(start, stop - 1, -2):
        font = ImageFont.truetype(path, size)
        lines = wrap(draw, text, font, maxw)
        if len(lines) <= max_lines and all(draw.textlength(l, font=font) <= maxw for l in lines):
            return font, lines, size
    return font, lines, size


def centered(draw, y, lines, font, line_h, fill):
    for line in lines:
        x = (W - draw.textlength(line, font=font)) / 2
        draw.text((x, y), line, font=font, fill=fill)
        y += line_h
    return y


def make_pin(cfg, headline, sub, cta, dest):
    bg, accent = cfg["bg"], cfg["accent"]
    img = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(img)

    # 飾り（既存ピンと同じ位置）
    d.ellipse([990 - 248, 70 - 248, 990 + 248, 70 + 248], outline=accent, width=5)
    d.ellipse([30 - 248, 1230 - 248, 30 + 248, 1230 + 248], outline=accent, width=5)
    d.rectangle([0, 0, W, 24], fill=accent)
    d.rectangle([0, H - 25, W, H], fill=accent)

    # 長いサイト名は右上の円弧に重なるので小さくする（RELATIONSHIP COMPASS など）
    name_font = ImageFont.truetype(BOLD, 38 if len(cfg["name"]) <= 16 else 31)
    nx = (W - d.textlength(cfg["name"], font=name_font)) / 2
    d.text((nx, 152), cfg["name"], font=name_font, fill=accent)
    d.rectangle([410, 277, 590, 284], fill=accent)

    # 見出し（大きく、最大4行）と補足文（最大3行）
    head_font, head_lines, hs = fit(d, headline, BOLD, 840, 4, 96, 64)
    sub_font, sub_lines, ss = fit(d, sub, REG, 800, 3, 48, 36)
    head_h = int(hs * 1.22)
    sub_h = int(ss * 1.4)
    block = head_h * len(head_lines) + 50 + sub_h * len(sub_lines)
    top, bottom = 360, 1120
    y = top + max(0, (bottom - top - block) // 2 - 40)
    y = centered(d, y, head_lines, head_font, head_h, WHITE)
    centered(d, y + 50, sub_lines, sub_font, sub_h, SUB)

    # ボタン風ラベル
    cta_font, _, _ = fit(d, cta, BOLD, 760, 1, 46, 32)
    tw = d.textlength(cta, font=cta_font)
    bw = tw + 90
    x0 = (W - bw) / 2
    d.rounded_rectangle([x0, 1170, x0 + bw, 1290], radius=60, fill=accent)
    tb = d.textbbox((0, 0), cta, font=cta_font)
    ty = 1230 - (tb[1] + tb[3]) / 2
    d.text(((W - tw) / 2, ty), cta, font=cta_font, fill=TEXT_DARK)

    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, optimize=True)


def main(slugs):
    cfg = site_config()
    pins = cfg["pins"]
    for slug in slugs or pins:
        if slug not in pins:
            sys.exit(f"no pin text for {slug}; add it to PINS")
        if not (ARTICLES / f"{slug}.md").exists():
            sys.exit(f"article not found: {slug}")
        dest = OUT / f"{slug}.png"
        make_pin(cfg, *pins[slug], dest)
        print(dest.relative_to(ROOT))


if __name__ == "__main__":
    main(sys.argv[1:])
