---
title: Add a page
---

Create `workshop/docs/quickstart.md` with this content:

```md
---
title: First request
slug: /first-request
---

Start with the [workshop](./start.md).
```

Add `'quickstart'` to the `workshop` array in `workshop/sidebars.js`. This is the document ID, not the URL. Open `/first-request/` and follow the link back to the introduction.

**Try breaking the link:** temporarily change `./start.md` to `./missing.md`. Run `npm run build` from the repository root. The build should fail rather than publish a broken guide. Restore the link before moving on.

[See what happens to the custom slug at build time](./plugin.md).
