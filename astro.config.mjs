import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://aeoncorex-lab.github.io',
  base: '/torkengine-website',
  integrations: [react()],
});
