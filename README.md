# Daily Incantation

A Wordle-style spell puzzle. The browser contains the interface only; the word bank and answer validation run in serverless API functions.

## Deploy on Vercel
1. Import this GitHub repository into Vercel.
2. In Project Settings → Environment Variables, set WORD_BANK_JSON to a JSON array of entries shaped like {"word":"EMBER","name":"Ignara","description":"Spell description"}.
3. Set PUZZLE_SECRET to a random secret of at least 32 characters. Generate one with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
4. Add all original spell entries to the private WORD_BANK_JSON setting, then redeploy.

Do not commit the real word bank or secret to this public repository. Daily puzzles use the Asia/Singapore date. Guess scoring and hints run server-side. Player progress is stored in local storage.

The AdMob banner and rewarded-ad placeholder have been removed; hints are available directly.

## Local development
Install Node.js 18+ and Vercel CLI, copy .env.example to .env, configure both variables, then run npm start.

## API
GET /api/daily · GET /api/practice · POST /api/guess · POST /api/hint
