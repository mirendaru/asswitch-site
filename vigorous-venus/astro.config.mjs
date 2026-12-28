// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://asswitch.studio',
	devToolbar: { enabled: false },
	integrations: [mdx(), sitemap()],
	// Astro 7 defaults to JSX-style whitespace collapsing, which eats spaces in these pages.
	compressHTML: true,
	// Vite 8 minifies CSS for very new browsers by default and drops prefix pairs.
	vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
});
