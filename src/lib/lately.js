// The "Lately" list on the About page: your newest blog post and your newest Instagram line.
// The page itself is in src/routes/about. This file does the reading and checking.
//
// Your Google Sheet, published as a CSV file (File → Share → Publish to web → CSV).
// It needs three columns, with these names in the first row:
//   date   the day it went up, written YYYY-MM-DD, e.g. 2026-12-19
//   line   the words to show, exactly as you want them
//   link   the address it goes to. Only https:// addresses become links.
export const sheetUrl =
	'https://docs.google.com/spreadsheets/d/e/2PACX-1vSdaFn7whVXUF-TA8sXcxK44EL0HpjMOhhB8N8DwTdLFdvVLiMiPz58drVc0d3vnZR057V6rp-w3KaO/pub?output=csv';

// Splits CSV text into rows of cells. It understands commas and line breaks inside "quoted"
// text, and "" meaning one quote mark, which is how sheets save text like: she said "hi", then
export function parseCsv(text) {
	const rows = [];
	let row = [];
	let cell = '';
	let quoted = false;

	// A sheet saved with a hidden marker at the very start: drop it
	text = text.replace(/^﻿/, '');

	for (let i = 0; i < text.length; i++) {
		const char = text[i];

		if (quoted) {
			if (char === '"' && text[i + 1] === '"') {
				cell += '"'; // "" inside quotes is one real quote mark
				i++;
			} else if (char === '"') {
				quoted = false; // the closing quote
			} else {
				cell += char; // anything else, commas and line breaks included, is just text
			}
		} else if (char === '"') {
			quoted = true;
		} else if (char === ',') {
			row.push(cell);
			cell = '';
		} else if (char === '\n' || char === '\r') {
			if (char === '\r' && text[i + 1] === '\n') i++; // Windows line endings are two characters
			row.push(cell);
			rows.push(row);
			row = [];
			cell = '';
		} else {
			cell += char;
		}
	}

	// The last row, if the file doesn't end with a line break
	if (cell !== '' || row.length) {
		row.push(cell);
		rows.push(row);
	}

	return rows;
}

// Turns "2026-12-19" into the same tidy "2026-12-19". Blog post dates arrive with a time on
// the end, like "2026-12-19T00:00:00.000Z", so that's allowed and dropped.
// Anything that isn't a real day, like "2026-02-31" or "next week", gives null.
export function toDayKey(value) {
	if (value instanceof Date) {
		return isNaN(value) ? null : value.toISOString().slice(0, 10);
	}

	const match = /^(\d{4})-(\d{2})-(\d{2})(?:T[\d:.]+Z?)?$/.exec(String(value ?? '').trim());
	if (!match) return null;

	const [year, month, day] = match.slice(1, 4).map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	const real =
		date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;

	return real ? match[0].slice(0, 10) : null;
}

// Today, as "2026-12-24". It uses the first time zone on earth to reach each new day, so a row
// you date today always counts as today, wherever you are. Only tomorrow onwards is "future".
export function todayKey() {
	return new Date().toLocaleDateString('en-CA', { timeZone: 'Pacific/Kiritimati' });
}

// "2026-12-19" becomes "19 December 2026"
export function formatLongDate(dayKey) {
	const [year, month, day] = dayKey.split('-').map(Number);
	return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
}

// Only addresses that start with https:// are allowed. Anything else gives null, and the
// line shows without a link.
export function safeLink(value) {
	const text = String(value ?? '').trim();
	if (!text.toLowerCase().startsWith('https://')) return null;

	try {
		const url = new URL(text);
		return url.protocol === 'https:' ? url.href : null;
	} catch {
		return null; // not a proper address
	}
}

// From the sheet's CSV text, the newest row that's ready to show, or null if there isn't one.
// Rows with no words, a missing or wrong date, or a date in the future are skipped.
export function newestSheetRow(csvText) {
	const [header, ...rows] = parseCsv(csvText);
	if (!header) return null;

	// Find each column by its name, so the columns can be in any order
	const names = header.map((name) => name.trim().toLowerCase());
	const dateColumn = names.indexOf('date');
	const lineColumn = names.indexOf('line');
	const linkColumn = names.indexOf('link');
	if (dateColumn === -1 || lineColumn === -1) return null;

	const today = todayKey();
	let newest = null;

	for (const row of rows) {
		const day = toDayKey(row[dateColumn]);
		const line = row[lineColumn] ?? '';

		if (!day || day > today || !line.trim()) continue;

		// On the same day, the row further down the sheet wins: it was probably added later
		if (!newest || day >= newest.day) {
			newest = { day, title: line, href: safeLink(row[linkColumn]) };
		}
	}

	return newest && { ...newest, date: formatLongDate(newest.day) };
}

// Fetches the sheet and returns its newest row, or null if anything goes wrong: no internet,
// the sheet's link has changed, Google is slow, or the sheet is empty. It never throws, so
// the About page always loads.
export async function fetchNewestSheetRow(fetch) {
	try {
		const response = await fetch(sheetUrl, { signal: AbortSignal.timeout(5000) }); // 5 seconds at most
		if (!response.ok) return null;
		return newestSheetRow(await response.text());
	} catch {
		return null;
	}
}

// Your newest blog post that has a real date that isn't in the future, or null
export function newestPost(posts) {
	const today = todayKey();

	const dated = posts
		.map((post) => ({ post, day: toDayKey(post.date) }))
		.filter(({ day }) => day && day <= today)
		.sort((a, b) => (a.day < b.day ? 1 : -1)); // newest first

	if (!dated.length) return null;

	const { post, day } = dated[0];
	return { day, title: post.title, href: `/blog/${post.slug}`, date: formatLongDate(day) };
}
