#!/usr/bin/env bash
set -euo pipefail

repo=$(git rev-parse --show-toplevel)
out="$repo/public/eras/classic"
work=$(mktemp -d)
built="$work/classic"
trap 'rm -rf "$work"' EXIT

build_year() {
  local year=$1
  local commit=$2
  local src="$work/$year"

  mkdir "$src"
  git -C "$repo" archive "$commit" | tar -x -C "$src"
  cd "$src"

  perl -pi -e "s|fallbackLng: 'en',|fallbackLng: 'en', detection: { lookupLocalStorage: 'classic-lng' }, backend: { loadPath: '/eras/classic/locales/$year/{{lng}}/{{ns}}.json' },|" src/translation/i18n.js
  grep -q "locales/$year" src/translation/i18n.js

  npm ci --ignore-scripts --no-audit --no-fund
  PUBLIC_URL=/eras/classic GENERATE_SOURCEMAP=false DISABLE_ESLINT_PLUGIN=true npm run build

  mkdir -p "$built/locales"
  cp -R build/static "$built/"
  cp -R build/locales "$built/locales/$year"
  cp build/index.html "$built/$year.html"
  cp build/favicon.ico build/logo192.png build/manifest.json "$built/"
}

build_year 2022 4ba0f705a35d633e26b6776c5a0e65e38e641da7
build_year 2023 50a3bb9e5254674ee6fb2695b740599180234c68
build_year 2024 d55118550b4dbec62abd6d89def1a380c9210ed0

mkdir -p "$(dirname "$out")"
rm -rf "$out"
mv "$built" "$out"
