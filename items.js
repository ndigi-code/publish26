/*
  The list of everything published on this site. The home page reads this.
  Newest first. To add a page: make a folder with an index.html, then add an entry here.
  slug · title · summary · date (YYYY-MM-DD) · tag (one short word)

  Sections (a project with several pages):
    the section itself:  { slug: "nerdy-derby", type: "section", title, summary, date, tag }
    a page inside it:    { slug: "nerdy-derby/rules", section: "nerdy-derby", order: 1, title, summary, date, tag }
  Pages with a "section" are listed on that section's landing page, not on the home page.
  "order" is optional: numbered pages show in that order, the rest newest-first.

  group:   optional home-page group: "Play", "Projects", "Experiments" or "Notes" (default: Projects, or Notes for write-ups)
  thumb:   a 16:9 image (jpg/png), e.g. a screenshot or the project's own art

  Link-out entries (a live app or site hosted elsewhere, no page here):
    { slug: "how-big-is", url: "https://howbig.netlify.app/", thumb: "/assets/thumbs/how-big-is.jpg", title, summary, date, tag }
  The card opens the url in a new tab. Their thumbnails live in /assets/thumbs/<slug>.svg.
*/
window.PUBLISHED = [
  {
    slug: "juke-quest",
    group: "Projects",
    thumb: "thumb.jpg",
    title: "J-uke Quest",
    summary: "A music app for a kid who loves to sing and make noise: ukulele, guitar, piano, drum pad and voice, with finger pictures, glowing guides and a song coach.",
    date: "2026-12-15",
    tag: "app"
  },
  {
    slug: "hip-hop-scratch",
    group: "Projects",
    url: "https://scratch.mit.edu/projects/82797398/",
    thumb: "/assets/thumbs/hip-hop-scratch.jpg",
    title: "Hip Hop + Scratch",
    summary: "A Scratch project mixing hip hop beats, costumes and motion, made with the Progressive Arts Alliance at Hawken School.",
    date: "2026-12-15",
    tag: "scratch"
  },
  {
    slug: "juliet-clinic",
    group: "Play",
    url: "https://julietclinic.netlify.app/",
    thumb: "/assets/thumbs/juliet-clinic.jpg",
    title: "Dr. Juliet's Marine Vet Clinic",
    summary: "An interactive marine animal rescue for young learners: check vitals, read scans and X-rays, and treat your patients. Try the otter!",
    date: "2026-12-09",
    tag: "app"
  },
  {
    slug: "crittura",
    group: "Play",
    url: "https://crittura.netlify.app/",
    thumb: "/assets/thumbs/crittura.jpg",
    title: "Crittura",
    summary: "A prototype app for quick daily check-ins with students: notes, points, attendance and tardies, ready to recall for parent conferences.",
    date: "2026-12-09",
    tag: "app"
  },
  {
    slug: "how-big-is",
    group: "Play",
    url: "https://howbig.netlify.app/",
    thumb: "/assets/thumbs/how-big-is.jpg",
    title: "How Big Is?",
    summary: "Enter any measurement and see it to scale next to people, furniture, buildings, paper sizes and animals, in metric or imperial.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "infinisquare",
    group: "Experiments",
    thumb: "thumb.jpg",
    title: "InfiniSquare",
    summary: "An infinite, purchasable grid where every square has a memorable food.animal.place address, about 19 million of them.",
    date: "2026-12-09",
    tag: "experiment"
  },
  {
    slug: "icloud-album-gallery",
    group: "Experiments",
    thumb: "thumb.jpg",
    title: "A one-click gallery for iCloud shared albums",
    summary: "A bookmark that redraws any iCloud shared album as a clean, scrollable gallery grouped by date, with a full-screen viewer.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "house-3d-model",
    group: "Experiments",
    thumb: "thumb.jpg",
    title: "A 3D model of our house",
    summary: "Our house rebuilt from old floor plans, photos and aerial views: lift off the roof, walk the floors and move the sun.",
    date: "2026-12-08",
    tag: "model"
  },
  {
    slug: "chat-to-website",
    thumb: "thumb.jpg",
    title: "From chat to website in one sentence",
    summary: "How I set up Claude, GitHub and Netlify so that saying “publish this” puts a designed page online in about a minute.",
    date: "2026-12-08",
    tag: "process"
  }
];
