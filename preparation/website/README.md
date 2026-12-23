# Rehearsal site · June 2020

This is the more complete source I prepared for the Algolia Community Party. It uses an early Docusaurus 2 alpha. The old installation and deployment scripts are retired. **Use the [current workshop](../../README.md) from the repository root.**

## What to compare

- [An MDX page](docs/algolia.md) embeds the React [showcase component](src/pages/showcase/index.js).
- [The site configuration](docusaurus.config.js) loads a [local plugin](../printing-plugin/index.js) during content loading.
- The [modern example](../../workshop/route-index.js) waits until after the build to write a route inventory.

The [original rehearsal snapshot](https://github.com/dmitryvinn/algolia-docusaurus-event/tree/77c6968466d1edc1f7c3c8050408a0a52746aa37/preparation/website) preserves the historical manifests and lockfiles for reference. Do not use the old packages for a new site.
