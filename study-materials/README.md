# Study Materials

Data-driven study collections for Open Source Tech.

## Files

| File | Purpose |
| --- | --- |
| `../study-materials.html` | Category hub: search, availability filter and category cards |
| `category.html?category=<id>` | Collection detail page: topic filter, search, resource preview and download |
| `study-data.js` | Single source of truth for categories, availability and resources |
| `study-common.js` | Shared icons, helpers and custom cursor |
| `study-hub.js` | Hub rendering, search and filters |
| `study-category.js` | Detail page rendering and PDF preview modal |
| `study.css` | Page styles (shared design tokens with the landing page) |
| `resources/` | Uploaded PDF study notes |

## Availability

Each category in `study-data.js` has an `available` boolean:

```js
{
  id: 'coding-notes',
  title: 'Coding Notes',
  available: true,          // true -> card links to its detail page
  topics: ['...'],
  resources: [ /* ... */ ]
}
```

- `available: true` renders a linked card with **Explore Materials** and
  opens `category.html?category=<id>`.
- `available: false` renders an inert `<article>` card with a **Coming Soon**
  badge. No link is generated, no click handler is attached and no page is
  created for that category.
- Opening a Coming Soon category URL directly shows only a "Coming Soon"
  notice — never topics, resource lists or empty sections.

## Adding a resource

1. Drop the PDF into `resources/<category>/`.
2. Add an entry to that category's `resources` array:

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

## Activating a Coming Soon category

1. Set `available: true` on the category in `study-data.js`.
2. Fill in `topics` and `resources` for it.
3. Add its PDFs under `resources/`.

The hub card becomes a working link automatically; no new route file is
needed.
