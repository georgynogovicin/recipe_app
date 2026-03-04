// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

const tw = tailwindcss();

export default defineNuxtConfig({
  compatibilityDate: '2026-03-04',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
  ],

  typescript: {
    strict: true,
    tsConfig: {
      compilerOptions: {
        paths: {
          '@recipe-app/types': ['../../packages/types/src/index.ts'],
        },
        baseUrl: '.',
      },
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.VITE_API_URL || 'http://localhost:3000',
    },
  },

  vite: {
    // @ts-expect-error Vite plugin type mismatch between @tailwindcss/vite and Nuxt's bundled Vite
    plugins: [tw],
  },

  css: ['~/assets/css/main.css'],

  alias: {
    '@recipe-app/types': '../../packages/types/src/index.ts',
  },
});