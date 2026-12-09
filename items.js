/*
  The list of everything published on this site. The home page reads this.
  Newest first. To add a page: make a folder with an index.html, then add an entry here.
  slug · title · summary · date (YYYY-MM-DD) · tag (one short word)

  Sections (a project with several pages):
    the section itself:  { slug: "nerdy-derby", type: "section", title, summary, date, tag }
    a page inside it:    { slug: "nerdy-derby/rules", section: "nerdy-derby", order: 1, title, summary, date, tag }
  Pages with a "section" are listed on that section's landing page, not on the home page.
  "order" is optional: numbered pages show in that order, the rest newest-first.
*/
window.PUBLISHED = [
  {
    slug: "icloud-album-gallery",
    thumb: "thumb.svg",
    title: "A one-click gallery for iCloud shared albums",
    summary: "A bookmark that redraws any iCloud shared album as a clean, scrollable gallery grouped by date, with a full-screen viewer.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "house-3d-model",
    thumb: "thumb.svg",
    title: "A 3D model of our house",
    summary: "Our house rebuilt from old floor plans, photos and aerial views: lift off the roof, walk the floors and move the sun.",
    date: "2026-12-08",
    tag: "model"
  },
  {
    slug: "chat-to-website",
    thumb: "thumb.svg",
    title: "From chat to website in one sentence",
    summary: "How I set up Claude, GitHub and Netlify so that saying “publish this” puts a designed page online in about a minute.",
    date: "2026-12-08",
    tag: "process"
  }
];
