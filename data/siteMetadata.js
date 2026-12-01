/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Jacek Smolak Blog',
  author: 'Jacek Smolak',
  headerTitle: 'Jacek Smolak Blog',
  description:
    'I write about programming and stuff. What I do, how I do it, what I think about it.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://jaceksmolak.dev',
  siteRepo: 'https://github.com/smolak/blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  // mastodon: 'https://mastodon.social/@mastodonuser',
  email: 'jacek.smolak@gmail.com',
  github: 'https://github.com/smolak',
  x: 'https://x.com/jacek_smolak',
  // twitter: 'https://twitter.com/Twitter',
  // facebook: 'https://facebook.com',
  // youtube: 'https://youtube.com',
  linkedin: 'https://www.linkedin.com/in/jacek-smolak',
  // threads: 'https://www.threads.net',
  // instagram: 'https://www.instagram.com',
  // medium: 'https://medium.com',
  // bluesky: 'https://bsky.app/',
  locale: 'en-US',
  // set to true if you want a navbar fixed to the top
  stickyNav: false,
  search: {
    provider: 'kbar', // kbar or algolia
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`, // path to load documents to search
    },
    // provider: 'algolia',
    // algoliaConfig: {
    //   // The application ID provided by Algolia
    //   appId: 'R2IYF7ETH7',
    //   // Public API key: it is safe to commit it
    //   apiKey: '599cec31baffa4868cae4e79f180729b',
    //   indexName: 'docsearch',
    // },
  },
}

module.exports = siteMetadata
