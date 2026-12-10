# Nick DiGiorgio · Published: how this site works

This repo is **ndigi-code/publish26**, Nick DiGiorgio's personal publishing site: maker projects, experiments, tools, Institute material he owns, and notes. Netlify deploys `main` automatically on every push, with no build step. Live at **https://ndigi-publish26.netlify.app**; the live URL for an item is `https://ndigi-publish26.netlify.app/<slug>/`.

**School-facing work does not go here.** It goes to `hawken-fabplay/publish` (https://hawken-fabplay.netlify.app). If it's unclear which site something belongs on, ask Nick.

## Structure

```
/index.html          home page: departure-board list, reads items.js
/items.js            the list of everything published (newest first)
/assets/site.css     shared styles (accent: teal; the school site uses orange)
/assets/favicon.svg
/_template/          starting points for a page and a section (blocked from the live site)
/_tools/og.js        share-image generator in the site style (blocked from the live site)
/<slug>/index.html   one folder per published item (or section landing page)
/<section>/<page>/   pages inside a section
/<slug>/og.png       1200×630 share image
/<slug>/thumb.jpg    16:9 card thumbnail
/404.html
/netlify.toml
```

## Publishing a new item

1. Pick a **slug**: short, lowercase, dashes. Never overwrite an existing slug unless Nick says to update that page.
2. Copy `_template/index.html` to `/<slug>/index.html` and fill in every `{{…}}`. For a standalone page, `{{BACK_HREF}}` is `/` and `{{BACK_LABEL}}` is `All items`.
3. Write the body with the shared classes (`h2`, `h3`, `blockquote`, `.callout`, `figure`). Interactive tools may add inline CSS and JS, and still keep the shared top bar, fonts and colors.
4. Make `/<slug>/og.png` with `_tools/og.js`: `NODE_PATH="$(npm root -g)" FONTS_DIR=… node _tools/og.js "<Tag>" "<Title>" <slug>/og.png` (setup notes at the top of the file).
5. Add an entry at the **top** of `items.js`.
6. Commit as `Publish: <title>` and push to `main`.

From a chat: build a designed page, not a transcript. Keep Nick's voice and facts, and leave out the back-and-forth.

## Link-out entries

A project that already lives somewhere else (its own Netlify app, a tool, an older site) can be listed without a page here. Give its `items.js` entry a `url`, and the card opens that address in a new tab, marked with ↗.

- Thumbnail goes in `/assets/thumbs/<slug>.jpg`, and the entry uses `thumb: "/assets/thumbs/<slug>.jpg"` (a leading `/` means a path from the site root).
- Link-outs can sit inside a section too (`section: "<section>"`), for example a version history where each version is its own live site.
- If a project needs explanation, several links or screenshots, make it a normal page instead and put the live links on the page.
- Don't link out to anything that should stay internal (faculty-only boards, rosters, schedules) without Nick's OK.

## Thumbnails

Every card has a 16:9 image thumbnail (about 960×540, JPG or PNG):
- **A project with its own app or art:** use its real image: a screenshot of the app, its logo on white, or art from the project.
- **A post or page here:** a crop of the page's own best visual (a screenshot of the 3D view, the demo, the diagram), with no browser chrome or captions.
- Page items keep it at `/<slug>/thumb.jpg` (`thumb: "thumb.jpg"`); link-outs use `/assets/thumbs/<slug>.jpg` (`thumb: "/assets/thumbs/<slug>.jpg"`).
- For a logo or small image that shouldn't be cropped, set it on a matching background yourself, or add `thumbFit: "contain"` to the entry.
- No photos of students, and no people unless Nick says so.
- A card with no `thumb` shows a plain placeholder with the title's first letter.

## Sections

A section is a project with several pages, like an event (rules, registration, results) or a course (overview plus one page per unit). It gets one line on the home page with a "Section · n" badge, and a landing page that lists its pages.

**Use a section when** a project will have three or more pages, or clearly will grow. One-off pages stay standalone. If a standalone page later needs siblings, turn it into a section: move the page to `/<section>/<page>/`, and leave a short redirect in `netlify.toml` from the old URL so shared links keep working.

**Starting a section:**
1. Copy `_template/section/index.html` to `/<section>/index.html`. Fill in TITLE, SUMMARY, SLUG (the section slug), TAG and INTRO. INTRO is optional HTML that sits above the page list (a `<div class="section-intro">…</div>` with a paragraph or two), or empty.
2. Make `/<section>/og.png` with `_tools/og.js` and the kicker `Section`.
3. Add an entry to `items.js` with `type: "section"`.

**Adding a page to a section:**
1. Build it like any page, at `/<section>/<page>/index.html`. Set `{{SLUG}}` to `<section>/<page>`, `{{BACK_HREF}}` to `/<section>/`, and `{{BACK_LABEL}}` to the section's title.
2. Add an entry to `items.js` with `slug: "<section>/<page>"` and `section: "<section>"`. Add `order: 1, 2, 3…` when the pages have a natural sequence (steps, units); leave it out for pages that are just newest-first (updates, results).
3. Its og.png goes in `/<section>/<page>/og.png`.

The home page search still finds pages inside sections.

## House style

This site uses the **AI Projects Lab** look (it replaces digiorgio-ai.netlify.app):
- White page, **Playfair Display** for headlines and card titles, **DM Sans** for everything else, labels small and uppercase with wide letter-spacing.
- One accent: red `#E63329`. Black for buttons and rules. Green dot only for "Live" link-outs.
- Home page: Nick's header (name, red "/ AI Projects Lab", roles on the right), then cards in groups (**Play**, **Projects**, **Experiments**, **Notes**), each group a hairline grid with a 16:9 thumbnail on every card. An entry's `group` picks its group.
- Colors and fonts live as CSS variables in `assets/site.css`. No dark mode.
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
