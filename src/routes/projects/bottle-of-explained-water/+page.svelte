<script>
	// The Bottle of explained water case study, /projects/bottle-of-explained-water.
	//
	// Built by hand like the other CEEW pages, in the site's own fonts. The three water
	// colours and the grid line colour are set at the top of the styles below, for this page only.
	// The pictures are in static/projects/bottle-of-explained-water.
	//
	// The hero is drawn on a 1440 × 860 board that shrinks and grows with the window. Every size
	// and position on it is in the design's own pixels, times --u (one design pixel at the
	// current width). The falling blocks drop one square at a time, like the game.
	import ToTop from '$lib/components/ToTop.svelte';
	import { poojilLink } from '$lib/links.js';

	const base = '/projects/bottle-of-explained-water';

	// The block shapes, each as the squares it's made of: [column, row], counted from the top left
	const shapes = {
		lFoot: [[0, 0], [0, 1], [0, 2], [1, 2]], // L, stem up, foot to the right
		lArm: [[0, 0], [1, 0], [0, 1], [0, 2]], // L, arm along the top to the right
		bar: [[0, 0], [1, 0], [2, 0], [3, 0]], // flat bar of 4
		bumpRight: [[2, 0], [0, 1], [1, 1], [2, 1]], // 3 wide, bump at the top right
		bumpLeft: [[0, 0], [0, 1], [1, 1], [2, 1]], // 3 wide, bump at the top left
		upright: [[0, 0], [0, 1], [0, 2], [0, 3]], // upright bar of 4
		tDown: [[0, 0], [1, 0], [2, 0], [1, 1]], // T pointing down
		tUp: [[1, 0], [0, 1], [1, 1], [2, 1]], // T pointing up
		square: [[0, 0], [1, 0], [0, 1], [1, 1]],
		s: [[1, 0], [2, 0], [0, 1], [1, 1]]
	};

	// One shape as an SVG drawing: a 28px square for each of its squares, all in one path, so
	// no hairline shows where two squares meet
	const square = 28;
	function drawing(name) {
		const cells = shapes[name];
		const columns = Math.max(...cells.map(([c]) => c)) + 1;
		const rows = Math.max(...cells.map(([, r]) => r)) + 1;
		return {
			viewBox: `0 0 ${columns * square} ${rows * square}`,
			d: cells.map(([c, r]) => `M${c * square} ${r * square}h${square}v${square}h-${square}z`).join('')
		};
	}

	// The blocks already at the bottom, all green, standing still. x, y, w and h in design pixels.
	const landed = [
		{ shape: 'lFoot', x: 334.5, y: 601.5, w: 53, h: 81 },
		{ shape: 'lArm', x: 390.5, y: 601.5, w: 53, h: 81 },
		{ shape: 'bar', x: 418.5, y: 657.5, w: 109, h: 25 },
		{ shape: 'bumpRight', x: 885.5, y: 633.5, w: 81, h: 53 },
		{ shape: 'bumpLeft', x: 969.5, y: 633.5, w: 81, h: 53 },
		{ shape: 'upright', x: 1189.5, y: 573.5, w: 25, h: 109 }
	].map((block) => ({ ...block, colour: 'green', delay: null }));

	// The falling blocks. Each starts its drop at a different point in the beat (delay).
	const falling = [
		{ shape: 'upright', colour: 'grey', x: 279.5, y: 296.5, w: 25, h: 109, delay: '0s' },
		{ shape: 'tDown', colour: 'blue', x: 445, y: 407, w: 84, h: 56, delay: '-1.2s' },
		{ shape: 'tUp', colour: 'blue', x: 995.5, y: 49.5, w: 81, h: 53, delay: '-2.4s' },
		{ shape: 'square', colour: 'grey', x: 927.5, y: 381.5, w: 53, h: 53, delay: '-0.6s' },
		{ shape: 's', colour: 'green', x: 1067.5, y: 269.5, w: 81, h: 53, delay: '-1.8s' }
	];

	// A thing's place on the board, as the style its CSS reads
	const at = ({ x, y, w, h }) => `--x: ${x}; --y: ${y}; --w: ${w}; --h: ${h}`;

	// The three waters, in the order they sit on the grid
	const waters = [
		{
			name: 'Grey water',
			colour: 'grey',
			place: 'top-left',
			text: 'Grey is the water discarded from kitchens, baths, and sinks, with massive potential to be reused.'
		},
		{
			name: 'Green water',
			colour: 'green',
			place: 'middle-right',
			text: '60% of all freshwater received from rainfall is green water. It is embedded in soils, and sustains agriculture and forests.'
		},
		{
			name: 'Blue water',
			colour: 'blue',
			place: 'bottom-left',
			text: 'Blue water flows through rivers, lakes and aquifers.'
		}
	];

	// Process and BTS: three rows of three, read left to right. A { note } is one of the notes
	// written out in the markup below. On phones it's two columns, with each note across both.
	const process = [
		{
			src: 'glass.jpg',
			alt: 'A hand holding up a clear, empty glass bottle with a steel cap, in a shop with shelves of flasks and gift sets behind it.'
		},
		{
			src: 'metal.jpg',
			alt: 'A hand holding a plain cream metal bottle with a loop on its lid, in front of a rack of felt bags.'
		},
		{ note: 'material' },
		{ note: 'colours' },
		{
			src: 'prototype-1.jpg',
			alt: 'An early prototype on a white metal bottle: a grey band over a green band, with a fill scale from 0% to 100% and the word PAANI.'
		},
		{
			src: 'prototype-2.jpg',
			alt: 'An early prototype on a glass bottle with a bamboo lid: blue and green bands with wavy patterns, a fill scale and the word PAANI.'
		},
		{
			src: 'prototype-3.jpg',
			alt: 'Two hands turning an early glass prototype with a black lid, wrapped in bands of blue and green.'
		},
		{
			src: 'prototype-4.jpg',
			alt: 'A glass prototype with the falling blocks print and the line: 65% of rainfall is green water, embedded in soils and feeding agriculture, water and forestry. A white metal version stands behind it.'
		},
		{ note: 'blocks' }
	];
</script>

<svelte:head>
	<title>Bottle of explained water · shivanigans</title>
	<meta
		name="description"
		content="A glass bottle that explains the three kinds of water, made as a souvenir for a CEEW book launch."
	/>
</svelte:head>

<article class="explained-water">
	<h1>Bottle of explained water</h1>

	<!-- a. Context and role, side by side (one under the other on phones) -->
	<div class="intro">
		<section>
			<h2>Context</h2>
			<p class="text">
				Bottle of explained water is a data physicalisation souvenir made for CEEW in 2026, for
				the launch of Water, Nature, Progress: Solutions for a New India by Arunabha Ghosh,
				Parameswaran Iyer and Richard Damania.
			</p>
		</section>
		<section>
			<h2>Role</h2>
			<p class="text">
				Led the project end to end, from conceptualisation of design to field visits and vendor
				coordination.
			</p>
		</section>
	</div>

	<!-- b. The hero: the bottle on a grid, with blocks falling around it. The full width of the
	     window. Only the bottle is read out; the grid and blocks are decoration. -->
	<div class="hero">
		<div class="board">
			<div class="grid-lines hero-grid" style={at({ x: 164, y: 131, w: 1106, h: 555 })} aria-hidden="true"></div>
			<div class="floor" style={at({ x: 179, y: 684.5, w: 1119, h: 2 })} aria-hidden="true"></div>

			<img
				class="hero-bottle"
				src="{base}/hero-bottle.png"
				alt="The glass bottle, printed with green, blue and grey interlocking blocks and the line: This is a bottle of explained water"
				style={at({ x: 624.5, y: 131, w: 0, h: 701 })}
				fetchpriority="high"
			/>

			{#each [...landed, ...falling] as block}
				{@const art = drawing(block.shape)}
				<svg
					class="block"
					class:falling={block.delay}
					viewBox={art.viewBox}
					preserveAspectRatio="none"
					style="{at(block)}; color: var(--water-{block.colour}){block.delay ? `; animation-delay: ${block.delay}` : ''}"
					aria-hidden="true"
					focusable="false"
				>
					<path d={art.d} fill="currentColor" />
				</svg>
			{/each}
		</div>
	</div>

	<!-- c. The brief -->
	<div class="section brief">
		<p>How do we steal a brief moment of attention from our audience to talk about water?</p>
		<p>
			We wanted a souvenir that would keep the conversation going after the event. While balancing
			use value and messaging, we landed on a water bottle.
		</p>
	</div>

	<!-- d. Reading the bottle: the bottle standing on a grid, with a note for each water.
	     On phones: the bottle, then the three notes one under another. -->
	<section class="section reading" aria-label="Reading the bottle">
		<div class="panel">
			<img
				class="tag-bottle"
				src="{base}/bottle-with-tag.png"
				alt="The glass bottle with a hang tag tied round its neck with twine. The tag reads: Water is India’s weakest link and greatest untapped opportunity. A bottle that tells the story of water."
				width="1086"
				height="1448"
				loading="lazy"
			/>
			{#each waters as water}
				<div class="water {water.place}" style="--water: var(--water-{water.colour})">
					<p class="water-name">{water.name}</p>
					<p class="water-text">{water.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- e. Process and BTS: photos on a three-column grid, over faint grid lines -->
	<section class="section process">
		<h2>Process and BTS</h2>
		<div class="process-grid">
			{#each process as cell}
				{#if cell.note === 'material'}
					<div class="process-note note-material">
						<p class="process-heading">Glass vs metal:<br />Stability vs statement</p>
						<p>Metal is sturdier, but the message would only ever sit on its surface.</p>
						<p>Glass let the message be seen through, the water itself becomes part of the visualisation.</p>
					</div>
				{:else if cell.note === 'colours'}
					<div class="process-note note-colours">
						<p>
							Due to printing technicalities we could only work with 3-4 colors. Blue and green
							pulled directly from CEEW’s palette, a deliberate brand callback.
						</p>
					</div>
				{:else if cell.note === 'blocks'}
					<div class="process-note note-blocks">
						<p>
							The Tetris-inspired blocks were chosen, the interlocking pieces and falling blocks
							double as a visual echo of the water cycle.
						</p>
					</div>
				{:else}
					<img class="photo" src="{base}/{cell.src}" alt={cell.alt} loading="lazy" />
				{/if}
			{/each}
		</div>
	</section>

	<!-- f. The book launch: two photos side by side (one under the other on phones) -->
	<section class="section launch">
		<h2>Book Launch</h2>
		<div class="launch-grid">
			<figure>
				<img
					class="photo"
					src="{base}/launch-panel.jpg"
					alt="A speaker at a podium beside a large Water, Nature, Progress book cover, with four panellists seated on stage under the HarperCollins banner."
					loading="lazy"
				/>
				<figcaption>The launch of Water, Nature, Progress.</figcaption>
			</figure>
			<figure>
				<img
					class="photo"
					src="{base}/launch-on-stage.jpg"
					alt="Arunabha Ghosh, seated with a microphone, holding up the bottle and its hang tag."
					loading="lazy"
				/>
				<figcaption>
					Arunabha Ghosh, ex-CEO of CEEW and co-author of Water, Nature, Progress, holding the
					bottle on stage at the book launch.
				</figcaption>
			</figure>
		</div>
	</section>

	<!-- g. The closing lines, then a line across the column and the thanks -->
	<div class="section closing">
		<p class="closing-lines">
			Some data lives in a report.<br />This one lives on a desk, in a bag, in a hand.
		</p>
		<p class="closing-text">
			It tells the story of a resource discarded every day as grey water, with massive potential
			to be reused.
		</p>
		<p class="thanks">
			Thanks to my teammates: Dhruv, for the idea and assistance, and <a
				href={poojilLink}
				target="_blank"
				rel="noopener">Poojil<span class="visually-hidden"> (opens in a new tab)</span></a
			> and Neera, for their support and guidance in experimenting and trying new things.
		</p>
	</div>
</article>

<!-- Back to top, on pages at least two screens long -->
<ToTop screens={2} />

<style>
	/* This page's own colours: the three waters and the grid lines */
	.explained-water {
		--water-green: #8db436;
		--water-blue: #1f7fd6;
		--water-grey: #7a8794;
		--grid-line: #d9d9d9;
	}

	/* The hero runs the full width of the window, which on Windows includes the scrollbar.
	   Clipping sideways on this page only stops those few pixels making the page scroll sideways. */
	:global(html:has(.explained-water)) {
		overflow-x: clip;
	}

	/* ---- Text ---- */
	h1 {
		margin-bottom: 1.5rem;
	}

	.text {
		margin: 0;
		font-size: var(--type-caption); /* 14px */
		font-weight: 500; /* Paper Mono Medium */
		line-height: 1.7;
	}

	/* About 120px between sections */
	.section {
		margin-top: 7.5rem;
	}

	/* The centred headings: Process and BTS, Book Launch */
	.process h2,
	.launch h2 {
		margin-bottom: 2.5rem;
		text-align: center;
		color: var(--muted);
	}

	/* ---- a. Context and role ---- */
	.intro {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2.5rem;
	}

	.intro h2 {
		margin-bottom: 0.75rem;
	}

	/* ---- The grid lines, as on the hero: 2px lines in squares, faded out at the sides ---- */
	.grid-lines {
		background-image:
			linear-gradient(to right, var(--grid-line) var(--line), transparent var(--line)),
			linear-gradient(to bottom, var(--grid-line) var(--line), transparent var(--line));
		background-size: var(--cell) var(--cell);
		mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
	}

	/* ---- b. The hero ---- */
	/* The full width of the window. Its width is what the board measures itself against.
	   No gap of its own above it: the board already starts with 131 design pixels of space
	   above the grid, which on its own is half the old gap. */
	.hero {
		width: 100vw;
		max-width: none;
		margin: 0 calc(50% - 50vw);
		container-type: inline-size;
	}

	/* The 1440 × 860 board. --u is one design pixel at the current width. */
	.board {
		--u: calc(100cqw / 1440);
		position: relative;
		height: calc(860 * var(--u));
	}

	.board > * {
		position: absolute;
		left: calc(var(--x) * var(--u));
		top: calc(var(--y) * var(--u));
		width: calc(var(--w) * var(--u));
		height: calc(var(--h) * var(--u));
	}

	/* As in the prototype: the lines nudged into place, and faded out towards the top as well
	   as at the sides */
	.hero-grid {
		--cell: calc(55.4 * var(--u));
		--line: max(1px, 2 * var(--u)); /* never thinner than a pixel, so it shows on phones */
		background-position: calc(55 * var(--u)) calc(-0.4 * var(--u));
		mask-image:
			linear-gradient(to right, transparent, #000 12%, #000 88%, transparent),
			linear-gradient(to bottom, transparent, #000 18%);
		mask-composite: intersect;
	}

	.floor {
		background: var(--grid-line);
	}

	/* The bottle keeps its own shape: only its height is set. It stands in front of the floor
	   line and runs on below it. */
	.board .hero-bottle {
		width: auto;
		max-width: none;
		filter: drop-shadow(0 calc(10 * var(--u)) calc(14 * var(--u)) rgb(65 60 60 / 0.18));
	}

	.block {
		display: block;
		overflow: visible;
	}

	/* The drop: down one square, then another, then another, on a 0.6s beat. No sliding in
	   between: each step holds until the next one jumps. Then it waits, fades out, and comes
	   back at the top. */
	.falling {
		--s: calc(28 * var(--u));
		animation: drop 3.6s linear infinite;
	}

	@keyframes drop {
		0%,
		16.66% {
			transform: translateY(0);
			opacity: 1;
		}
		16.67%,
		33.32% {
			transform: translateY(var(--s));
		}
		33.33%,
		49.99% {
			transform: translateY(calc(2 * var(--s)));
		}
		50%,
		75% {
			transform: translateY(calc(3 * var(--s)));
			opacity: 1;
		}
		83.32% {
			transform: translateY(calc(3 * var(--s)));
			opacity: 0;
		}
		83.33% {
			transform: translateY(0);
			opacity: 0;
		}
		100% {
			transform: translateY(0);
			opacity: 1;
		}
	}

	/* ---- c. The brief ---- */
	.brief {
		max-width: 600px;
		margin-inline: auto;
		text-align: center;
	}

	.brief p {
		margin: 0;
		font-family: var(--display);
		font-size: var(--type-section); /* 28px */
		font-weight: 500;
		letter-spacing: var(--display-spacing);
		line-height: 1.4;
		color: var(--muted);
		text-wrap: balance;
	}

	/* A blank line between the two paragraphs */
	.brief p + p {
		margin-top: 1.4em;
	}

	/* ---- Wider than the column: out to a set width, never closer than 24px to the window's
	   edges. --wide is set on each. ---- */
	.panel,
	.process,
	.launch-grid {
		width: var(--wide);
		max-width: none;
		margin-inline: calc((100% - var(--wide)) / 2);
	}

	/* ---- d. Reading the bottle ---- */
	.panel {
		--wide: min(1110px, 100vw - 48px);
		--cell: 55.4px;
		--line: 2px;
		position: relative;
		isolation: isolate;
	}

	/* The grid behind, faded out at the sides like the hero's. A line always runs down the
	   exact middle, so the grid stays centred under the bottle at every width. */
	.panel::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background-image:
			linear-gradient(to right, var(--grid-line) var(--line), transparent var(--line)),
			linear-gradient(to bottom, var(--grid-line) var(--line), transparent var(--line));
		background-size: var(--cell) var(--cell);
		background-position: calc(var(--wide) / 2 - var(--line) / 2) 0;
		mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
	}

	/* A note for each water: a 2px border in its colour, the same thickness as the grid's lines,
	   on the page grey */
	.water {
		box-sizing: border-box;
		padding: 18px;
		border: 2px solid var(--water);
		background: var(--desk);
	}

	.water p {
		margin: 0;
	}

	.water-name {
		font-size: var(--type-label);
		font-weight: 600; /* Paper Mono SemiBold */
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #000;
	}

	.water .water-text {
		margin-top: 0.5rem;
		font-size: var(--type-footer); /* 15px */
		line-height: 1.6;
		color: var(--text);
	}

	/* Wide windows: the grid is 10 squares tall (556px). The bottle stands on its bottom edge,
	   in the middle, its cap rising about 240px above it, and the notes sit on the grid around it.
	   The picture is 1086 × 1448 with the cap 6.6% down from its top, so at 852px tall the cap
	   sits 240px above the grid. The bottle is 45% of the way across the picture (the tag hangs
	   off to the right), so it's that point that's centred. */
	@media (min-width: 64rem) {
		.reading {
			padding-top: 240px;
		}

		.panel {
			height: 556px;
		}

		.tag-bottle {
			position: absolute;
			bottom: 0;
			left: 50%;
			z-index: 1;
			width: auto;
			max-width: none;
			height: 852px;
			transform: translateX(-45%);
		}

		/* Each note sits exactly on the grid: placed by its column and row (--col, --row) and
		   sized in whole squares (--cols wide, --rows tall). The extra 2px covers the far line,
		   so all four borders sit on top of grid lines. Columns count from the grid's left edge
		   at full width (column 10 is the middle line), measured from the middle, so they stay
		   on the lines however wide the grid is. */
		.water {
			position: absolute;
			z-index: 2;
			left: calc(50% - var(--line) / 2 + (var(--col) - 10) * var(--cell));
			top: calc(var(--row) * var(--cell));
			width: calc(var(--cols) * var(--cell) + var(--line));
			height: calc(var(--rows) * var(--cell) + var(--line));
		}

		/* Up against the left of the bottle */
		.top-left {
			--col: 3;
			--row: 2;
			--cols: 5;
			--rows: 3;
		}

		/* Over the bottom of the tag, to the right of the bottle */
		.middle-right {
			--col: 13;
			--row: 4;
			--cols: 5;
			--rows: 4;
		}

		/* On the bottom line of the grid */
		.bottom-left {
			--col: 2;
			--row: 8;
			--cols: 5;
			--rows: 2;
		}
	}

	/* Narrower windows: the bottle, then the three notes one under another */
	@media (max-width: 63.99rem) {
		.panel {
			display: flex;
			flex-direction: column;
			gap: 1rem;
			padding: 2rem 0 0;
		}

		.tag-bottle {
			align-self: center;
			width: auto;
			max-width: 100%;
			max-height: 520px;
			margin-bottom: 1rem;
		}
	}

	/* ---- e. Process and BTS ---- */
	.process {
		--wide: min(1110px, 100vw - 48px);
	}

	/* Faint grid lines behind the photos, starting under the heading, as in the design */
	.process-grid {
		position: relative;
		isolation: isolate;
	}

	.process-grid::before {
		content: '';
		position: absolute;
		inset: -1.5rem 0;
		z-index: -1;
		background-image:
			linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
			linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
		background-size: 55.4px 55.4px;
		opacity: 0.6;
		mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
	}

	.process-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 295px));
		justify-content: center;
		gap: 48px;
	}

	/* Every photo: cropped to fill its box, with rounded corners */
	.photo {
		display: block;
		width: 100%;
		height: auto;
		object-fit: cover;
		border-radius: 8px;
		background: var(--greige); /* shows while it loads */
	}

	.process-grid .photo {
		aspect-ratio: 295 / 395;
	}

	.process-note {
		align-self: center;
		font-size: var(--type-caption); /* 14px */
		line-height: 1.7;
		color: var(--muted);
	}

	.process-note p {
		margin: 0;
	}

	.process-note p + p {
		margin-top: 1rem;
	}

	.process-heading {
		font-weight: 600;
		text-transform: uppercase;
	}

	/* Each note set in from its column and wrapped to short lines, as in the design, so the
	   three read as narrow blocks sitting in their squares rather than filling them */
	.note-material {
		padding-left: 8px;
		max-width: calc(24ch + 8px);
	}

	.note-colours {
		padding-left: 17px;
		max-width: calc(22ch + 17px);
	}

	/* A little above the middle of its row */
	.note-blocks {
		padding-left: 31px;
		max-width: calc(20ch + 31px);
		margin-bottom: 76px;
	}

	/* ---- f. The book launch ---- */
	.launch-grid {
		--wide: min(1095px, 100vw - 48px);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 35px;
	}

	figure {
		margin: 0;
	}

	.launch-grid .photo {
		aspect-ratio: 530 / 352;
	}

	figcaption {
		margin-top: 0.75rem;
		font-size: var(--type-caption); /* 14px */
		line-height: 1.6;
		color: var(--muted);
		text-wrap: pretty;
	}

	/* ---- g. Closing ---- */
	.closing {
		text-align: center;
	}

	.closing p {
		margin: 0;
		color: var(--muted);
	}

	.closing-lines {
		font-family: var(--display);
		font-size: var(--type-section); /* 28px */
		font-weight: 500;
		letter-spacing: var(--display-spacing);
		line-height: 1.4;
		text-wrap: balance;
	}

	.closing .closing-text {
		margin-top: 1.25rem;
		font-size: var(--type-footer); /* 15px */
		line-height: 1.6;
	}

	/* A thin line across the column, 56px under the words */
	/* The thanks, in a box in the deep pink, with a 2px border like the water notes.
	   56px above it, the gap the grey line used to sit in. */
	.closing .thanks {
		margin-top: 56px;
		padding: 18px;
		border: 2px solid var(--pink-deep);
		font-size: var(--type-caption); /* 14px */
		line-height: 1.6;
		text-align: left;
		color: var(--pink-deep);
	}

	.thanks a {
		color: inherit;
		text-underline-offset: 3px;
	}

	a:focus-visible {
		outline: 2px solid var(--text);
		outline-offset: 3px;
	}

	/* ---- Tablets and phones ---- */
	@media (max-width: 48rem) {
		.section {
			margin-top: 4.5rem;
		}

		/* Half the old gap on phones too, counting the board's own space above the grid */
		.hero {
			margin-top: 1.25rem;
		}

		/* Two columns, each note across both, in reading order */
		.process-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 1rem;
		}

		/* On phones the notes run the full width, with no indent */
		.process-note {
			grid-column: 1 / -1;
			max-width: none;
			margin: 0.5rem 0;
			padding-left: 0;
		}

		.launch-grid {
			grid-template-columns: minmax(0, 1fr);
			gap: 2rem;
		}
	}

	@media (max-width: 40rem) {
		.intro {
			grid-template-columns: minmax(0, 1fr);
			gap: 2rem;
		}
	}

	/* For anyone who has asked their device for less motion, the blocks stay where they start */
	@media (prefers-reduced-motion: reduce) {
		.falling {
			animation: none;
		}
	}
</style>
