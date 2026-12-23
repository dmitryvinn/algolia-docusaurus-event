const test = require('node:test');
const assert = require('node:assert/strict');
const {mkdtemp, readFile, rm} = require('node:fs/promises');
const {join, sep} = require('node:path');
const {tmpdir} = require('node:os');
const routeIndex = require('../workshop/route-index');

for (const folder of ['presentation/algolia-event', 'preparation/website', 'workshop']) {
  test(`${folder} resolves its local plugin from a checkout`, () => {
    const config = require(`../${folder}/docusaurus.config.js`);
    const [pluginPath] = config.plugins;
    assert.ok(pluginPath.startsWith(join(__dirname, '..') + sep));
    assert.ok(require(pluginPath)().name);
  });
}

test('postBuild writes only unique pages in stable order and respects base paths', async t => {
  const outDir = await mkdtemp(join(tmpdir(), 'workshop-'));
  t.after(() => rm(outDir, {recursive: true, force: true}));
  const routesPaths = ['/docs/z/', '/docs/404.html', '/docs/', '/docs/z/', '/docs/a/'];
  await routeIndex().postBuild({outDir, routesPaths});
  const data = await readFile(join(outDir, 'pages.json'), 'utf8');
  assert.deepEqual(JSON.parse(data), ['/docs/', '/docs/a/', '/docs/z/']);
});
