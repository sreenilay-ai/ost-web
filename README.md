# Open Source Tech (OST) — Website

Official static website for **Open Source Tech**, a student and developer community focused on
practical learning, real projects, and peer collaboration.

The site is a plain **HTML + CSS + vanilla JavaScript** project (no build step, no framework).
The landing page renders an interactive Three.js 3D "space" you can fly through, and the
**Study Materials** section provides searchable, filterable study notes with in-page PDF preview.

Live domain: `opensourcetech.in` (see [`CNAME`](./CNAME))

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How the Landing Page Works](#how-the-landing-page-works)
- [How Study Materials Works](#how-study-materials-works)
- [Adding or Editing Content](#adding-or-editing-content)
- [Customization](#customization)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [License](#license)

---

## Features

**Landing page (`index.html`)**

- Animated loading screen with the OST logo
- Interactive Three.js 3D scene (camera fly-through, node labels, lighting, fog)
- Hero HUD with call-to-action buttons
- Floating glass "info panels" for **About**, **Activities**, **Resources**, and **Connect**,
  revealed when the camera flies to the matching 3D node
- Custom cursor, smooth nav highlighting, mobile hamburger menu
- Keyboard shortcuts to fly between sections

**Study Materials (`study-materials.html`)**

- Data-driven category hub: 6 collections (2 available, 4 "coming soon")
- Live search across titles, topics, and keywords
- Availability filter (All / Available / Coming Soon) with result count and empty state
- Collection detail page with topic filter, resource cards, and PDF preview modal
- Accessible markup (skip link, ARIA labels, live regions, `<noscript>` fallback)

**Site-wide**

- PWA manifest (`manifest.json`), favicon, and theme color
- SEO files: `robots.txt`, `sitemap.xml`, Open Graph meta tags
- Custom `404.html` page
- Fully responsive with mobile navigation

---

## Project Structure

```
.
├── index.html                  # Landing page — 3D space experience
├── 404.html                    # Custom not-found page
├── style.css                   # All styles for the landing page + 404
├── scene.js                    # Three.js scene + UI controller (ES module)
├── study-materials.html        # Study Materials hub page
├── study-materials/
│   ├── README.md               # Contributor notes for the study section
│   ├── category.html           # Collection detail page (?category=<id>)
│   ├── study.css               # Styles for both study pages
│   ├── study-data.js           # Single source of truth: categories + resources
│   ├── study-common.js         # Shared icons, helpers, custom cursor
│   ├── study-hub.js            # Hub rendering, search, filters
│   ├── study-category.js       # Detail page rendering + PDF preview modal
│   └── resources/              # Uploaded PDF study notes
│       ├── btech/              #   B.Tech Notes PDFs
│       └── coding/             #   Coding Notes PDFs
├── manifest.json               # PWA manifest
├── robots.txt                  # Crawler rules
├── sitemap.xml                 # Sitemap
├── CNAME                       # Custom domain for GitHub Pages
└── opensource tech logo.jpeg   # Logo / favicon / PWA icon
```

| File | Role |
| --- | --- |
| `index.html` | Landing page markup, nav, hero HUD, four info panels, import map for Three.js |
| `scene.js` | Builds the 3D world, handles camera fly-to, node labels, and all landing-page interaction |
| `style.css` | Design tokens, layout, animations, responsive breakpoints |
| `study-materials.html` | Hub page shell — cards are injected by `study-hub.js` |
| `study-materials/category.html` | Detail page shell — populated by `study-category.js` |
| `study-data.js` | Add/edit categories and resources here — everything else reads from it |

---

## Getting Started

No installation or build step is required. Clone the repo and serve it locally:

```bash
git clone <repository-url>
cd "OST website"
```

Then start any static server (opening the files directly with `file://` will break the ES modules
in `scene.js`):

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Open <http://localhost:8000>.

---

## How the Landing Page Works

1. `index.html` defines an **import map** that pulls Three.js `0.163.0` from jsDelivr.
2. `scene.js` is loaded as an ES module and creates the renderer, scene, fog, and lights on
   `<canvas id="c">`.
3. Content nodes (About, Activities, Resources, Connect) exist in 3D space. Clicking a nav link —
   or pressing its shortcut key — flies the camera to that node.
4. When the camera arrives, the matching `.info-panel` becomes visible (matched by
   `data-node` on the panel and `data-target` on the nav link).
5. `window.OST3D` exposes `targetCamera`, `flyHome()`, and `flyToNode()` for scripted camera moves.

The **Resources** panel links to `study-materials.html`.

---

## How Study Materials Works

The study section is entirely data-driven.

- `study-materials/study-data.js` holds an array of categories. Each category has an `id`,
  `title`, description, `available` flag, and a `resources` array.
- `study-hub.js` renders the hub grid, applies search + availability filters, and live-updates the
  result count.
- `study-category.js` reads `?category=<id>` from the URL and renders the detail page.
- `study-common.js` holds shared SVG icons, formatting helpers, and the custom cursor.

### Availability model

```js
{
  id: 'coding-notes',
  title: 'Coding Notes',
  available: true,          // true  -> linked card -> category.html?category=coding-notes
  topics: ['...'],          // false -> inert card with a "Coming Soon" badge
  resources: [ /* ... */ ]
}
```

- `available: true` → card links to the detail page with **Explore Materials**.
- `available: false` → inert card with a **Coming Soon** badge; no link, no route.
- Visiting a coming-soon category URL shows only a "Coming Soon" notice.

### Currently available collections

| Collection | Status | Resources |
| --- | --- | --- |
| Coding Notes (`coding-notes`) | Available | 4 PDFs |
| B.Tech Notes (`btech-notes`) | Available | 4 PDFs |
| Computer Science & Engineering | Coming soon | — |
| AI & Machine Learning | Coming soon | — |
| Cybersecurity | Coming soon | — |
| Interview Preparation | Coming soon | — |

---

## Adding or Editing Content

### Add a study resource

1. Drop the PDF into `study-materials/resources/<category>/`.
2. Add an entry to that category's `resources` array in `study-data.js`:

```js
{
  id: 'unique-resource-id',
  title: 'Resource title',
  description: 'One or two sentences shown on the card.',
  topic: 'One of the category topics',
  file: 'resources/coding/my-notes.pdf',
  pages: 4,
  updated: 'December 2026',
  keywords: 'extra search terms'
}
```

### Activate a "Coming Soon" category

1. Set `available: true` on the category in `study-data.js`.
2. Fill in its `topics` and `resources`.
3. Add the matching PDFs under `study-materials/resources/<category>/`.

No new route file is needed — the hub card becomes a working link automatically.

### Change social / contact links

Links live in `index.html` (nav CTA, hero CTA, Connect panel) and in the header of
`study-materials.html` / `study-materials/category.html`:

- WhatsApp: `https://chat.whatsapp.com/BqyJTWr9iXh6Z7IisCwiUT`
- LinkedIn: `https://www.linkedin.com/company/open-source-tech-community/`
- Instagram: `https://www.instagram.com/opensourcetech.in`
- Email: `Contact@opensourcetech.in`

---

## Customization

| What | Where |
| --- | --- |
| Colors, spacing, design tokens | top of `style.css` and `study-materials/study.css` |
| Fonts | Google Fonts links in each page's `<head>` (Cormorant Garamond, DM Sans, Outfit) |
| Theme color / PWA icons | `manifest.json`, `<meta name="theme-color">` |
| 3D scene: lights, fog, camera, node positions | `scene.js` |
| 404 content | `404.html` |
| Search-engine URLs | `robots.txt` and `sitemap.xml` (currently `https://opensourcetech.in`) |

---

## Deployment

The project is set up for **GitHub Pages** with a custom domain:

1. Commit and push the files to the default branch.
2. In **Settings → Pages**, set the source to the branch root (`/`).
3. `CNAME` already maps the site to `opensourcetech.in` — point the domain's DNS records at
   GitHub Pages.
4. `404.html` is picked up automatically as the error page.

Any other static host (Netlify, Vercel, Cloudflare Pages, S3) works the same way — no build
command needed.

---

## Browser Support

Requires a modern browser with **WebGL** and **ES module** support (Chrome, Edge, Firefox, Safari).
On devices without WebGL, the 3D canvas will not render. JavaScript must be enabled — the study
pages include `<noscript>` messages explaining this.

---

## License

© Open Source Tech Community. All rights reserved unless stated otherwise.
