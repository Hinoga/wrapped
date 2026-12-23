# wrapped

A private, mobile-first "year in review" story page built from a WhatsApp chat plus hand-picked moments. It runs locally, publishes one encrypted static HTML file, and contains no analytics, no trackers and no network calls.

## How it works

1. `data/chat.txt` (WhatsApp export, without media) and `data/config.json` (what you chose to show) stay on your machine. `data/` is gitignored.
2. `npm run build` parses the chat, computes aggregates only, validates and filters everything, encrypts it with AES-256-GCM (PBKDF2-SHA256, 600k iterations) and writes `out/index.html`.
3. The published file holds only ciphertext plus the unlock and expiry dates. The key lives in the printed link and QR after the `#`, which browsers never send to the server.

## Setup

```
npm install
cp -r examples/. data/       # or bring your own chat.txt, config.json, photos/
npm run review               # read everything that will be published
npm run build -- --url https://<user>.github.io/wrapped/
npm run qr -- --url https://<user>.github.io/wrapped/
```

`build` prints the passphrase and the full link. The passphrase is stored in `data/passphrase.txt` and reused on later builds so a printed QR keeps working. Delete the file to rotate the key.

## Re-run with a fresh export

Export the chat again without media, replace `data/chat.txt`, then run `npm run build` again. Everything, including the "up to" date, follows the new file. Nothing else needs editing.

Supported formats: iOS `[d/m/yy, hh:mm:ss] Name: text` and Android `d/m/yy, hh:mm - Name: text` (day first, 12h or 24h, multi-line messages, English or Spanish media, call and deleted markers).

## `config.json`

| Field | Meaning |
|---|---|
| `year` | Year to tell. Must match the chat. |
| `unlock_date`, `expire_date` | The page shows a countdown before and a closing card after. Both are UI only and follow the phone's clock. |
| `teasers` | Short lines that rotate in random order under the countdown. They are encrypted with the rest. |
| `closing_text` | Line shown before "Y esto apenas empieza." |
| `first_message` | `{ contact, messages: [{ from, text, time }] }`, the real lines shown as a chat on the "first day" slide. |
| `nickname` | Optional pet name used in the cover headline. |
| `closing_lines`, `signature` | Lines revealed on the closing slide and the sign-off under them. |
| `scenes` | Ordered list shown after the data slides. Types: `quote` `{ date, text, from }`, `moment` `{ date, title, caption, photos, peak?, quote? }`, `pick` `{ headline, sub, cards }`, `mosaic` `{ headline, sub }`. `from` is `yo` or `tu`. Photos are files in `data/photos`. |
| `exclude` | Keywords or `YYYY-MM-DD` dates. Matching messages are left out of words, emojis, phrases, busiest and quiet days. |
| `words_show`, `emojis_show` | Allowlists for the words and emojis shown. |
| `terms_show` | Phrases counted as one item next to the words: `[{ match, label }]`, where `match` is the accent-folded text to count and `label` is what is shown. |
| `day_notes` | One line per date, shown when that day is tapped in the heatmap. |
| `playful` | Optional card: `{ headline, emojis, lines: [{ date, text, from }] }`. |

Counts of words, phrases and emojis are shown as "más de N" because filtered messages are left out.

## Privacy rules enforced by the build

- Quotes, captions, notes and playful lines are rejected if they contain a URL, email, phone, long number, IBAN-like value, coordinates or an `exclude` keyword.
- Words, emojis and phrases never use messages with identifiers or sensitive topics (health, money, credentials, intimate, politics) or on excluded dates.
- No per-person figure exists anywhere, and speaker names never reach the output.
- The page has `noindex`, `no-referrer` and a CSP that forbids any network request.

## Deploy to GitHub Pages

GitHub Pages is free for public repositories only, and a site is public by URL either way. Because the file is encrypted, that is fine.

```
scripts/deploy.sh git@github.com:<user>/wrapped.git
```

This publishes only `out/index.html` and `robots.txt` as a single commit on the `gh-pages` branch (force pushed, so no old versions stay in history). Then in the repo settings, Pages, choose branch `gh-pages`, folder `/`. To take it down, delete the `gh-pages` branch.

## Tests

`npm test` runs everything with the Node test runner, using synthetic data only.
