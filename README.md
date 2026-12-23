# Documentation Made Easy with Docusaurus

Build a small documentation site, change a page’s URL without renaming the file, and generate a JSON inventory of every published route. The workshop runs locally without an Algolia account or a search API key.

[Original slides (PDF)](Documentation%20Made%20Easy%20with%20Docusaurus.pdf) · [Conference talk](https://dvinnik.dev/presentations/2020/documentation-made-easy-with-docusaurus/) · [Plugin source](workshop/route-index.js)

## Run the workshop

Use **Node.js 22** and npm from the repository root. The root project uses Docusaurus 3. You do not need to install anything inside the 2020 snapshots.

```sh
npm ci
npm start
```

Open the local URL printed by Docusaurus (normally `http://127.0.0.1:3000/`). Edit [the first page](workshop/docs/start.md) and save to see it reload. Stop the server with Ctrl+C before previewing the production build.

| Step | What to change | What to look for |
| --- | --- | --- |
| [Write a quickstart](workshop/docs/start.md) | Edit Markdown and run the example | A reader can reproduce the expected output |
| [Add a route](workshop/docs/routes.md) | Set a custom slug and add a sidebar item | The document ID and public URL can differ |
| [Export pages](workshop/docs/plugin.md) | Inspect the `postBuild` hook | The final URL appears in `pages.json` |

## Check your work

```sh
npm test
npm run build
node -p "require('./workshop/build/pages.json')"
npm run serve
```

A fresh build lists `/`, `/plugin/`, and `/routes/`. The plugin removes duplicate paths and the 404 page, then sorts the results. Add a page with a custom slug and rebuild to see the difference. This inventory is a starting point for a crawler, **not** a full-text search index. It is generated at build time, not by the development server.

The tests also run with just Node and npm, before `npm ci`. They exercise the plugin in a temporary directory and check that all three configurations can find their local plugins.

## Original talk · Algolia Community Party, June 11, 2020

The [presentation](presentation/) contains the live demo and [preparation](preparation/) contains the more complete rehearsal. Both are historical Docusaurus 2 alpha examples. The [original snapshot](https://github.com/dmitryvinn/algolia-docusaurus-event/tree/77c6968466d1edc1f7c3c8050408a0a52746aa37) preserves their dependency manifests and lockfiles for comparison. The retired alpha sites no longer have separate install paths. Use the root project above for current development.

The old plugins logged a message in `loadContent`. Compare the [conference plugin](presentation/monitoring-plugin/index.js) with the [current plugin](workshop/route-index.js) to see why a list of final routes belongs in `postBuild`.

Further reading: [Docusaurus plugin lifecycle](https://docusaurus.io/docs/api/plugin-methods/lifecycle-apis) · [Documentation routing](https://docusaurus.io/docs/docs-introduction) · [Search options](https://docusaurus.io/docs/search)
