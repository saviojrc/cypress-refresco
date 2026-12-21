const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Página de prática publicada no GitHub Pages.
    // Para rodar contra a cópia local: npm run serve
    // e depois: npx cypress run --config baseUrl=http://localhost:3000
    baseUrl: 'https://saviojrc.github.io/cypress-refresco/',
    video: false,
    screenshotOnRunFailure: true,
  },
})
