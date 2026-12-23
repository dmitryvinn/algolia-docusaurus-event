const {writeFile} = require('node:fs/promises');
const {join} = require('node:path');

// Use resolved routes rather than filenames: a document can override its slug.
module.exports = function routeIndex() {
  return {
    name: 'workshop-route-index',
    async postBuild({outDir, routesPaths}) {
      const pages = [...new Set(routesPaths)]
        .filter(path => !path.endsWith('/404.html'))
        .sort();
      await writeFile(join(outDir, 'pages.json'), JSON.stringify(pages, null, 2) + '\n');
    },
  };
};
