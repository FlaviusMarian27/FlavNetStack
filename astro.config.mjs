// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://flaviusmarian27.github.io',
  base: '/FlavNetStack',
  vite: {
    plugins: [tailwindcss()],
  },
});
