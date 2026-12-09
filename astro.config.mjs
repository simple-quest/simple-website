import { defineConfig } from 'astro/config';

// Staging : https://simple-quest.github.io/simple-website/
// Dev     : https://simple-quest.github.io/simple-website/dev/  (ASTRO_BASE=/simple-website/dev)
export default defineConfig({
  site: 'https://simple-quest.github.io',
  base: process.env.ASTRO_BASE ?? '/simple-website',
});
