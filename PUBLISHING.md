# Nick DiGiorgio · Published: how this site works

This repo is **ndigi-code/publish26**, Nick DiGiorgio's personal publishing site: maker projects, experiments, tools, Institute material he owns, and notes. Netlify deploys `main` automatically on every push, with no build step. Live at **https://ndigi-publish26.netlify.app**; the live URL for an item is `https://ndigi-publish26.netlify.app/<slug>/`.

**School-facing work does not go here.** It goes to `hawken-fabplay/publish` (https://hawken-fabplay.netlify.app). If it's unclear which site something belongs on, ask Nick.

## Structure

```
/index.html          home page: departure-board list, reads items.js
/items.js            the list of everything published (newest first)
/assets/site.css     shared styles (accent: teal; the school site uses orange)
/assets/favicon.svg
/_template/          starting point for a new page (blocked from the live site)
/_tools/og.js        share-image generator (blocked from the live site)
/<slug>/index.html   one folder per published item
/<slug>/og.png       1200×630 share image
/404.html
/netlify.toml
```

## Publishing a new item

1. Pick a **slug**: short, lowercase, dashes. Never overwrite an existing slug unless Nick says to update that page.
2. Copy `_template/index.html` to `/<slug>/index.html` and fill in every `{{…}}`.
3. Write the body with the shared classes (`h2`, `h3`, `blockquote`, `.callout`, `figure`). Interactive tools may add inline CSS and JS, and still keep the shared top bar, fonts and colors.
4. Make `/<slug>/og.png` with `_tools/og.js`: `NODE_PATH="$(npm root -g)" FONTS_DIR=… node _tools/og.js "<Tag>" "<Title>" <slug>/og.png` (setup notes at the top of the file).
5. Add an entry at the **top** of `items.js`.
6. Commit as `Publish: <title>` and push to `main`.

From a chat: build a designed page, not a transcript. Keep Nick's voice and facts, and leave out the back-and-forth.

## House style

- Blueprint / editorial: graph-paper background, departure-board listing, a few purposeful accent colors.
- Fonts: **Instrument Serif** (display), **DM Sans** (body), **JetBrains Mono** (labels, dates, data).
- No build tools, no frameworks, no external `fetch()`. Data lives in the page or a local `.js` file.
- Everything must work at phone width.

## Privacy rules

- Nothing about students or Hawken internals here. School material goes on the school site, under its rules.
- No family members' private details (including genealogy research about living people) without Nick's OK.
- No personal contact info, addresses or account details.
- When in doubt, ask Nick before pushing.

## Updating or removing

- Edit the page's folder and push. Keep the slug so shared links don't break.
- To remove a page, delete its folder and its `items.js` entry, then push.
