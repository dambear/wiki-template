import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '🐳 SynerFLow',
  description: 'A wiki built with VitePress and Bun',
  // head entries previously in config.js
  head: [
    // Load both Inter (fallback) and JetBrains Mono from Google Fonts
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap' }]
  ],
  themeConfig: {
    sidebar: {
      '/': [
        {
          text: 'Pages', items: [
            { text: 'Home', link: '/' },
            { text: 'Introduction', link: '/intro' },
            { text: 'Whale', link: '/whale' },
            { text: 'Whale Test', link: '/whale-test' }
          ]
        }
      ]
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/intro' }
    ]
  }
})
