// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebaseAdminProjectId: 'pushback-fb760',
    public: {
      authSessionEndpoint: '/api/auth/session',
      firebase: {
        apiKey: 'AIzaSyDqKLMgAxMlGr1_hM88uD1j_udxNjOivqE',
        authDomain: 'pushback-fb760.firebaseapp.com',
        projectId: 'pushback-fb760',
        storageBucket: 'pushback-fb760.firebasestorage.app',
        messagingSenderId: '708908759668',
        appId: '1:708908759668:web:d660eb16984abf90562f21',
        measurementId: 'G-2P7LD3ZVF7'
      }
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: 'allman',
        quotes: 'single',
        indent: 12
      }
    }
  }
})
