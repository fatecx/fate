#!/bin/sh
# Ship ./dist to the buxor Vercel account (project 'fate').
# Requires VERCEL_TOKEN_BUXOR in the environment (lives in ~/.tokens).
set -eu
if [ -z "${VERCEL_TOKEN_BUXOR:-}" ]; then
  echo "VERCEL_TOKEN_BUXOR is unset (source ~/.tokens)" >&2
  exit 1
fi
npm run typecheck
npm test
npm run audit -- --verify
npx vercel pull --yes --environment=production --token "$VERCEL_TOKEN_BUXOR"
npx vercel build --prod --token "$VERCEL_TOKEN_BUXOR"
npx vercel deploy --prebuilt --prod --yes --token "$VERCEL_TOKEN_BUXOR"
