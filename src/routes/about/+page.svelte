<script>
	// About: the hello and a few words, with the drawing beside them, then "Lately". The drawing
	// is in src/lib/about.js. The "Lately" items come from +page.server.js next to this file.
	import Media from '$lib/components/Media.svelte';
	import { drawing, drawingAlt } from '$lib/about.js';

	let { data } = $props();

	// The rows to show. A missing item (say the sheet didn't load) is simply left out.
	const lately = $derived(
		[
			{ label: 'Blog', item: data.blog, external: false },
			{ label: 'Instagram', item: data.instagram, external: true }
		].filter((row) => row.item)
	);
</script>

<svelte:head>
	<title>About · shivanigans</title>
</svelte:head>

<div class="top">
	<div class="intro">
		<h1>Hello, I’m Shivani</h1>
		<p>
			I’m all about making things – especially if they’re thoughtful, human and driven by impact.
		</p>
		<p>I enjoy a good visual pun. I try to take my stupid seriously and my serious, seriously.</p>
	</div>

	<div class="drawing">
		<Media src={drawing} alt={drawingAlt} />
	</div>
</div>

<!-- Lately: what it is on the left, the title in the middle, the date on the right.
     {row.item.title} always shows as plain text, never as code, whatever the sheet says. -->
{#if lately.length}
	<section class="lately" aria-labelledby="lately-heading">
		<h2 id="lately-heading">Lately</h2>
		<ul>
			{#each lately as row (row.label)}
				<li>
					<span class="kind">{row.label}</span>
					{#if row.item.href}
						<a
							class="title"
							href={row.item.href}
							target={row.external ? '_blank' : undefined}
							rel={row.external ? 'noopener noreferrer' : undefined}>{row.item.title}</a
						>
					{:else}
						<span class="title">{row.item.title}</span>
					{/if}
					<time datetime={row.item.day}>{row.item.date}</time>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<style>
	/* The hello and its words on the left, the drawing on the right */
	.top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 16rem;
		gap: 2rem;
		align-items: start;
	}

	h1 {
		margin-bottom: 1.25rem;
	}

	.intro p {
		max-width: 48ch;
		margin: 0;
		font-size: var(--type-body);
		line-height: 1.7;
	}

	.intro p + p {
		margin-top: 0.85rem;
	}

	.drawing {
		aspect-ratio: 1;
		overflow: hidden;
		/* The page grey behind the drawing, for the multiply below to blend into */
		background: var(--desk);
	}

	.drawing :global(img),
	.drawing :global(.placeholder) {
		width: 100%;
		height: 100%;
		aspect-ratio: auto;
		object-fit: contain; /* the whole drawing, tilted frame and all */
		/* The drawing is black ink on a white square. Multiply drops that white into the page,
		   so the drawing sits straight on the grey with no box round it. */
		mix-blend-mode: multiply;
	}

	/* Lately: a heading, then the rows between thin text-colour lines. The footer's socials
	   below keep their lighter lines. */
	.lately {
		margin-top: 3rem;
	}

	.lately h2 {
		margin: 0 0 1rem;
		font-size: 1.5rem; /* 24px */
		line-height: 1.2;
	}

	.lately ul {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--text);
	}

	/* Each row: label, title, date */
	.lately li {
		display: grid;
		grid-template-columns: 6rem minmax(0, 1fr) auto; /* the title starts 120px in */
		gap: 0.25rem 1.5rem;
		align-items: baseline;
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--text);
	}

	/* BLOG, INSTAGRAM: small spaced-out capitals. Called "kind", not "label": app.css already
	   has a .label style for section labels, with big gaps above and below. */
	.kind {
		font-size: var(--type-meta);
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.title {
		font-size: var(--type-body);
		line-height: 1.7;
		overflow-wrap: anywhere; /* a very long word can't push the page wider */
	}

	a.title {
		color: var(--text);
		text-decoration: none;
		transition: color 0.15s ease;
	}

	/* The same pink as the tabs when you point at them */
	a.title:hover,
	a.title:focus-visible {
		color: var(--pink-hover);
	}

	/* A clear outline for anyone moving through the page with the keyboard */
	a.title:focus-visible {
		outline: 2px solid var(--text);
		outline-offset: 3px;
	}

	time {
		font-size: var(--type-caption);
		color: var(--muted);
		white-space: nowrap;
	}

	@media (max-width: 40rem) {
		.top {
			grid-template-columns: minmax(0, 1fr);
		}

		.drawing {
			max-width: 16rem;
		}

		/* Phones: the label on its own line, the title and date underneath */
		.lately li {
			grid-template-columns: minmax(0, 1fr) auto;
		}

		.kind {
			grid-column: 1 / -1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		a.title {
			transition: none;
		}
	}
</style>
