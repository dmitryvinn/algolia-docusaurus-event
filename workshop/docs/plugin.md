---
title: Build a route inventory
---

The original conference demo logged a message when Docusaurus loaded content. The updated [plugin](https://github.com/dmitryvinn/algolia-docusaurus-event/blob/master/workshop/route-index.js) waits for `postBuild` so it can read the final routes and write to the output directory.

```sh
npm run build
node -p "require('./workshop/build/pages.json')"
```

Look for `/`, `/routes/`, and `/plugin/`. If you completed the previous exercise, you should also see `/first-request/`, not `/quickstart/`. The output excludes the 404 document and sorts the routes so two builds are easy to compare.

This file is a list of paths, not a search index. A crawler could use it to discover pages, but would still need to read their contents. Nothing is uploaded to Algolia or any other service.
