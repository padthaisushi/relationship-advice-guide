# Relationship Compass

Honest relationship advice for women (US). Astro static site deployed to GitHub Pages:
https://padthaisushi.github.io/relationship-advice-guide/

- Articles: `src/content/articles/*.md` (frontmatter schema in `src/content.config.ts`)
- Affiliate links: `src/config/affiliate.ts` only (never hard-code links in articles). Mid-article CTA: `<!-- cta -->` or `<!-- cta:<offerKey> -->`
- Review scores: `src/config/reviews.ts`
- Images: `python3 scripts/make-og-images.py <slug>` (1200x630), `python3 scripts/make-pin-images.py [<slug>]` (1000x1500)
- Build: `npm run build`
- Deploy: `scripts/deploy-gh-pages.sh` (builds and pushes `dist/` to the `gh-pages` branch; Pages serves that branch). The Actions workflow is parked in `ops/` until the token has the `workflow` scope.
