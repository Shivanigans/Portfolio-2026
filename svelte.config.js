import adapter from '@sveltejs/adapter-vercel';
import { mdsvex } from 'mdsvex';
import { numberedItems } from './src/lib/numbered-items.js';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Lets .md files (your blog posts) work like pages
	extensions: ['.svelte', '.md'],
	// numberedItems marks a post's "**1. ...**" items, so they can be spaced out
	preprocess: [mdsvex({ extensions: ['.md'], remarkPlugins: [numberedItems] })],
	kit: {
		// Builds the site for Vercel. Most pages are still made once, as plain files, when you
		// deploy (see src/routes/+layout.js). The About page is the exception: Vercel remakes it
		// about once an hour, so new rows in your Google Sheet show up without a redeploy.
		adapter: adapter()
	}
};

export default config;
