---
title: Documentation Made Easy
slug: /
---

This is the page you are about to change. Open `workshop/docs/start.md`, replace this sentence with a short description of your project, and save. The browser should update without a rebuild.

## Give a reader a first success

Imagine you maintain a command-line tool. Instead of listing every flag, show one command and its expected result:

```sh
node -p "['docs', 'search'].join(' → ')"
```

Expected output: `docs → search`. No installation beyond Node.js is needed for that example.

Next, [add a page and link it](./routes.md). Then [write a route inventory](./plugin.md) that another tool could consume.
