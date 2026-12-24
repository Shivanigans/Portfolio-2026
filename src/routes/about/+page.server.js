// Gets the About page's "Lately" list ready. Because this file ends in .server.js, it only ever
// runs on Vercel's side, never in a visitor's browser. The reading and checking is in
// src/lib/lately.js.
import { getPosts } from '$lib/posts.js';
import { fetchNewestSheetRow, newestPost } from '$lib/lately.js';

// Every other page is made once when you deploy. This one is made by Vercel when someone visits,
// then kept for an hour (3600 seconds). After that, the next visit gets a freshly made copy,
// with any new rows from your sheet. On your own computer (npm run dev) it's made fresh every time.
export const prerender = false;
export const config = { isr: { expiration: 3600 } };

export async function load({ fetch }) {
	return {
		note: ['Floating images of work in progress drift around here.'],
		blog: newestPost(getPosts()),
		// null if the sheet can't be read or has nothing to show. The page then hides the row.
		instagram: await fetchNewestSheetRow(fetch)
	};
}
