# Hunting ground matcher

Made for Harmonia Command. Pick up to 3 items and see which hunting ground is the best match, with rarity, difficulty, HP per dropper, a kill order and a skip list.

Open `index.html` through a web server (for example GitHub Pages or `python3 -m http.server`), because it loads `data.json` and `images.json` from the same folder.

## Files

- `index.html`: the page (no build step, no dependencies).
- `data.json`: grounds, items with rarity, monsters (health, exp.) and which monsters drop each item. Wiki data from 2026-12-19.
- `images.json`: monster pictures as data URIs. `images-items.json` (item pictures) is optional and loaded if present.
- `crawlers/`: console scripts that rebuild the data. Run them in the browser console on https://wiki.harmoniaidle.com/ and replace the downloaded file here.
  - `console_crawl_v2.js` (run on /grounds/) creates `data.json`.
  - `console_images.js` creates `images.json`.
  - `console_item_images.js` creates `images-items.json`.

## Notes for Harmonia Command

The page is read-only and standalone: no IPC, no account data and no webviews, so it does not touch the per-account partitions. Not yet integrated into the hub.

Data and pictures come from the Harmonia Idle wiki. Rarity is per ground, as on each ground page; counts are spawn counts, not drop percentages. The wiki has no monster levels or damage.
