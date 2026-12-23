<script>
	// "← Back to projects", at the end of every project page, just before the socials list.
	// It's placed once, in src/routes/+layout.svelte, so every page under /projects/ gets it
	// without a copy of its own.
	//
	// A 1px line across the content column, then the link on the left, 16px under the line.
	// 80px from the page's content to the line. The footer list already has 80px above it
	// (src/lib/components/SiteFooter.svelte), so 8px more here makes 88px from the link to it.
	// Only the words and the arrow are the link, not the whole row.
	import Arrow from '$lib/components/Arrow.svelte';
</script>

<div class="back-row">
	<a href="/projects"><Arrow dir="left" /> Back to projects</a>
</div>

<style>
	.back-row {
		display: flex;
		justify-content: flex-start;
		margin: 80px 0 8px;
		padding-top: 16px;
		border-top: 1px solid #d9d5d0; /* the same line as under "Currently, I'm" on Home */
	}

	/* Paper Mono at 15px, in capitals, in the deep pink the old top link used */
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		font-size: var(--type-footer);
		text-transform: uppercase;
		color: var(--pink-deep);
		text-decoration: none;
		text-underline-offset: 3px;
	}

	a:hover {
		text-decoration: underline;
	}

	a:focus-visible {
		outline: 2px solid var(--text);
		outline-offset: 3px;
	}
</style>
