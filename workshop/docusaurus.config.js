module.exports = {
  title: 'Documentation Made Easy',
  tagline: 'From a Markdown file to a searchable list of pages',
  url: 'https://dmitryvinn.github.io',
  baseUrl: '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  presets: [
    ['classic', {
      blog: false,
      docs: {
        routeBasePath: '/',
        sidebarPath: require.resolve('./sidebars.js'),
        editUrl: 'https://github.com/dmitryvinn/algolia-docusaurus-event/edit/master/workshop/',
      },
    }],
  ],
  plugins: [require.resolve('./route-index')],
  themeConfig: {
    navbar: {
      title: 'Docusaurus workshop',
      items: [
        {href: 'https://github.com/dmitryvinn/algolia-docusaurus-event', label: 'Source', position: 'right'},
      ],
    },
  },
};
