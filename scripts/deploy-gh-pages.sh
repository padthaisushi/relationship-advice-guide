#!/usr/bin/env bash
# GitHub Pages へのデプロイ（gh-pages ブランチ方式）。
# このリポジトリの gh トークンには workflow スコープがなく、GitHub Actions のワークフローを push できないため、
# ローカルでビルドして dist/ を gh-pages ブランチに push する。
# Actions に切り替えるときは ops/github-actions-deploy.yml を .github/workflows/deploy.yml に戻し、
# Pages の Source を「GitHub Actions」にする（要: gh auth refresh -s workflow）。
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
SHA=$(git rev-parse --short HEAD)
TMP=$(mktemp -d)
cp -r dist/. "$TMP"/
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "deploy: build of main@$SHA"
git push -q -f "$(git -C "$OLDPWD" remote get-url origin)" gh-pages
cd - >/dev/null
rm -rf "$TMP"
echo "pushed dist to gh-pages (main@$SHA)"

# IndexNow（Bing など）へ全URLを通知。失敗してもデプロイは成功扱い。
if [ "${SKIP_INDEXNOW:-0}" != "1" ]; then
  # public/ には robots.txt などもあるので、32桁の16進のファイル名だけを拾う（basename に複数渡すと失敗する）
  KEY=$(for f in public/*.txt; do basename "$f" .txt; done | grep -E '^[0-9a-f]{32}$' | head -1)
  BASE=https://padthaisushi.github.io/relationship-advice-guide
  URLS=$(grep -o '<loc>[^<]*</loc>' dist/sitemap-0.xml | sed 's/<[^>]*>//g' | python3 -c 'import sys,json;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
  curl -sS -o /dev/null -w 'IndexNow HTTP %{http_code}\n' -X POST https://api.indexnow.org/indexnow \
    -H 'Content-Type: application/json; charset=utf-8' \
    -d "{\"host\":\"padthaisushi.github.io\",\"key\":\"$KEY\",\"keyLocation\":\"$BASE/$KEY.txt\",\"urlList\":$URLS}" || true
fi
