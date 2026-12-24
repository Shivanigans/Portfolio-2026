# Portfolio (SvelteKit)

## First time setup

1. Unzip this folder somewhere, then open it in VS Code (File → Open Folder).
2. Open the terminal in VS Code (View → Terminal).
3. Type `npm install` and press Enter. This downloads the tools the site needs. Takes a minute.

## Add the Array font

Copy `Array-Regular.woff2` from the walks from life project into `static/fonts`. Until you do, headings fall back to a plain monospace font.

The font's licence doesn't allow sharing the files publicly, so `static/fonts` is kept out of git. If the repo ever goes public, the font still won't be uploaded.

## See the site on your computer

1. In the terminal, type `npm run dev` and press Enter.
2. Open the link it shows (usually http://localhost:5173/blog) in your browser.
3. Leave it running. Changes you save show up in the browser straight away.
4. To stop it, click the terminal and press Ctrl + C.

## Write a new blog post

1. Go to `src/posts`.
2. Make a new file ending in `.md`. The file name becomes the web address, so `water-maps.md` becomes `/blog/water-maps`. Use lowercase and hyphens, no spaces.
3. Start it with the details block, then write below it:

```
---
title: Your post title
date: 2026-11-01
summary: One line that shows in the blog list.
---

Your first paragraph.
```

4. Put images or exported charts in `static/blog`, then add them with `![description](/blog/your-image.png)`.
5. Not ready to publish? Add `draft: true` inside the details block and it stays hidden.

Open `src/posts/sample-post.md` for a cheat sheet of formatting. Delete both placeholder posts when your first real one is ready.

## The "Lately" list on the About page

It shows two things, each with its date:

- **Blog**: your newest post. It updates when you publish a post. Nothing else to do.
- **Instagram**: the newest row in your Google Sheet. Add a row with `date` (written `2026-12-19`), `line` (the words to show) and `link` (the post's address). It appears on the live site within about an hour, with no redeploy.

If a new row doesn't show:

1. Wait an hour, then refresh. Vercel keeps each copy of the About page for an hour.
2. Check the date is written `YYYY-MM-DD` and isn't in the future. Rows with other dates are skipped.
3. Check the link starts with `https://`. If it doesn't, the words show without a link.

If the sheet ever can't be read, the Instagram row hides itself and the rest of the page carries on. The sheet's address is at the top of `src/lib/lately.js`.

`npm run build` stops with an `EPERM ... symlink` error on Windows unless Developer Mode is on (Settings → System → For developers). That's fine: Vercel builds the site itself, and `npm run dev` works either way.

## Where things live

- `src/posts` your blog posts
- `static/blog` blog images
- `src/app.css` colours and fonts (placeholders for now)
- `src/routes/+layout.svelte` nav, monogram and resume link
- `src/routes/blog` blog list and post page layouts
- `src/routes/about` the About page, and `+page.server.js`, which gets "Lately" ready
- `src/lib/lately.js` reads the Google Sheet and picks the newest items
