<script>
  // The Revisual Labs comics and carousels page, /projects/revisual-carousels.
  // It uses the site's own fonts, colours, title and "← Projects" link, to match
  // /projects/ceew-wrapped. The site's menu and footer come from src/routes/+layout.svelte.
  import { onMount } from 'svelte';
  import Arrow from '$lib/components/Arrow.svelte';

  // To change text, links or slides, edit this list.
  // Slides live in static/projects/revisual-carousels/
  // In each list, the first slide is the cover, then the left one, then the right one.
  const folder = '/projects/revisual-carousels/';

  const carousels = [
    {
      title: 'Moments of Bonding',
      format: 'comic',
      text: 'A comic of conversations and highlights from our DesignUp 2024 meetup.',
      link: 'https://www.instagram.com/p/DCyfBZGyJ4V/',
      size: [1080, 1080],
      slides: [
        ['bonding-1.webp', 'Cover: what happens when a remote team finally meets in person? Moments of bonding from Revisual Labs’ first off-site, above six smiling teammates.'],
        ['bonding-2.webp', 'The team popping out of their Google Meet windows, waving and high-fiving, as the bond-o-meter starts to fill.'],
        ['bonding-3.webp', 'Six teammates crowd around a laptop at 2 am, admiring historic data visualisations. The bond-o-meter passes halfway.']
      ]
    },
    {
      title: 'Our Year in Numbers',
      format: 'carousel',
      text: 'The 2024 year-in-numbers campaign for Revisual Labs.',
      link: 'https://www.instagram.com/p/DEXVRYModQ8/',
      size: [1034, 1296],
      slides: [
        ['numbers-1.webp', 'Cover: 2024, our year in numbers, inside a dial with lines bursting outwards.'],
        ['numbers-2.webp', 'Types of products crafted for clients: 1 physical installation, 2 discovery, 2 publication and report design, 2 charts and infographics, 4 dashboards, 6 interactive stories.'],
        ['numbers-3.webp', '15 projects in 2024 spanning 7 domains, including health, the economy, media, climate and migration.']
      ]
    },
    {
      title: 'The Expert Exchange',
      format: 'explainer comic',
      text: 'An explainer comic on making stylescapes with Gabby Merite.',
      link: 'https://www.instagram.com/p/DHdIvvRBJte/',
      size: [1080, 1347],
      slides: [
        ['expert-1.webp', 'Cover: Aishwarya finds it hard to make the options clients choose look cohesive. Gabby asks: have you tried making stylescapes?'],
        ['expert-2.webp', 'Three separate circles become an unhappy Venn diagram: ideas that work individually may not feel cohesive together.'],
        ['expert-3.webp', 'A lens diagram: type, illustrations, colours, imagery and other elements meet as a stylescape.']
      ]
    }
  ];

  let page;

  // Opens and closes each stack: hover with a mouse, tap on a touch screen, Tab key on a keyboard.
  onMount(() => {
    const small = matchMedia('(max-width: 640px)');
    const off = new AbortController();
    const on = (el, name, fn) => el.addEventListener(name, fn, { signal: off.signal });

    for (const deck of page.querySelectorAll('.deck')) {
      const cards = [...deck.children];
      let timer;
      let touch = false;

      // Bring one slide forward. On phones, the cover moves to the place it left.
      const front = (n) => {
        cards.forEach((c, i) => c.classList.toggle('front', i === n));
        cards[0].dataset.at = n === 0 ? 'mid' : n === 1 ? 'left' : 'right';
        cards[1].dataset.at = n === 1 ? 'mid' : 'left';
        cards[2].dataset.at = n === 2 ? 'mid' : 'right';
      };
      const set = (open) => {
        clearTimeout(timer);
        deck.classList.toggle('open', open);
        deck.classList.remove('ready');
        front(0);
        cards[0].classList.remove('front');
        if (open) timer = setTimeout(() => deck.classList.add('ready'), 350);
      };
      set(false);

      on(deck, 'pointerenter', (e) => e.pointerType === 'mouse' && set(true));
      on(deck, 'pointerleave', (e) => e.pointerType === 'mouse' && set(false));
      on(deck, 'pointerdown', (e) => (touch = e.pointerType !== 'mouse'));
      on(deck, 'click', (e) => {
        if (!touch && !small.matches) return;
        const n = cards.indexOf(e.target.closest('.slide'));
        if (!deck.classList.contains('open')) {
          set(true);
          front(0);
        } else if (n < 0 || cards[n].classList.contains('front')) {
          if (touch) set(false);
        } else front(n);
      });
      on(document, 'pointerdown', (e) => {
        if (e.pointerType !== 'mouse' && !deck.contains(e.target)) set(false);
      });
      on(deck, 'focus', () => deck.matches(':focus-visible') && set(true));
      on(deck, 'blur', () => set(false));
    }
    return () => off.abort();
  });
</script>

<svelte:head>
  <title>Comics and carousels · shivanigans</title>
  <meta name="description" content="Selected comics and carousels Shivani developed for Revisual Labs’ socials." />
</svelte:head>

<article class="rvl" bind:this={page}>
  <div class="column">
    <a class="back" href="/projects"><Arrow dir="left" /> Projects</a>
    <h1>Comics and carousels</h1>
    <p class="intro">Selected comics and carousels I developed during my stint with Revisual Labs for their socials.</p>
  </div>

  {#each carousels as c}
    <section>
      <div class="column head">
        <!-- The title line: name and type, a "|", then the Instagram link -->
        <div class="title-line">
          <h2><b>{c.title}, {c.format}</b></h2>
          <span class="sep" aria-hidden="true">|</span>
          <a class="out" href={c.link} target="_blank" rel="noopener" aria-label={`View ${c.title} on Instagram (opens in a new tab)`}>
            <span><span class="wide">{'View on '}</span>Instagram</span>
            <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 10 10 2M3.5 2H10v6.5" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
          </a>
        </div>
        <p>{c.text}</p>
      </div>

      <!-- svelte-ignore a11y_no_noninteractive_tabindex a11y-no-noninteractive-tabindex -->
      <div class="deck" tabindex="0" role="group" aria-label={`${c.title}: three highlight slides`}>
        {#each c.slides as [file, alt]}
          <div class="slide"><img src={folder + file} {alt} width={c.size[0]} height={c.size[1]} /></div>
        {/each}
      </div>
    </section>
  {/each}
</article>

<style>
  /* The page sits in the site's reading column (set in src/routes/+layout.svelte), in the
     site's own fonts and colours from src/app.css. Only the peach is this page's own. */
  .rvl {
    --peach: #f86c69; /* the carousel titles */
    padding-bottom: 84px; /* the room the last stack used to have above the footer (60px + 24px) */
  }
  p { margin: 0; }
  .intro { max-width: 60ch; }

  /* "← Projects" and the title match /projects/ceew-wrapped */
  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    margin-bottom: 1.25rem;
    font-size: var(--type-meta);
    color: var(--pink-deep);
    text-decoration: none;
  }
  h1 { margin-bottom: 1.5rem; }

  /* The words, in Paper Mono Medium, like the captions on /projects/ceew-wrapped */
  .intro, .head p, .out {
    font-size: var(--type-caption);
    font-weight: 500;
    line-height: 1.7;
  }

  /* The spacing. Each gap is set in one place only, so no margins overlap:
     intro → first title: the first section's margin-top
     one closed stack → the next title: margin-top on every section after the first
     title line → description: the gap in .head
     description → slides: the deck's margin-top (the deck has no bottom margin) */
  section { margin-top: 104px; }
  section + section { margin-top: 150px; }
  .head { display: grid; row-gap: 12px; }

  /* The title line: name and type, "|", then the link, on one line, all on a shared baseline */
  .title-line { display: flex; flex-wrap: wrap; align-items: baseline; }
  .sep { margin-inline: 12px; font-size: var(--type-caption); }
  h2 { margin: 0; font-family: var(--display); font-size: var(--type-body); font-weight: 600; line-height: 1.3; text-transform: uppercase; }
  /* National Park ExtraBold (800), added in src/app.css for these titles */
  h2 b { font-weight: 800; color: var(--peach); }

  .out { display: inline-flex; align-items: baseline; gap: 7px; color: inherit; text-decoration: none; white-space: nowrap; }
  .out .wide { white-space: pre; }
  .out svg { transition: transform 0.2s; }
  .out:hover, .out:focus-visible { color: var(--pink-hover); }
  .out:hover svg { transform: translate(2px, -2px); }
  .rvl a:focus-visible { outline: 2px solid var(--text); outline-offset: 3px; }
  .deck:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }

  /* The stack. The script adds the classes open, ready and front.
     Wider than the reading column, so it's centred on the column with equal overhang each side.
     It's never wider than the window, so it never scrolls sideways. */
  .deck {
    --w: min(352px, (100vw - 64px) / 3.2);
    display: grid;
    justify-content: center;
    align-items: start;
    width: calc(var(--w) * 3.1);
    max-width: none;
    margin: 84px calc((100% - var(--w) * 3.1) / 2) 0;
    pointer-events: none;
  }
  .slide {
    grid-area: 1 / 1;
    width: var(--w);
    pointer-events: auto;
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0 1px 7px rgb(65 60 60 / 0.22);
    transition: transform 0.6s cubic-bezier(0.2, 0.9, 0.25, 1.04);
  }
  .slide img { display: block; width: 100%; max-width: none; height: auto; }
  .slide:nth-child(1) { z-index: 3; transform: rotate(2deg); }
  .slide:nth-child(2) { z-index: 2; }
  .slide:nth-child(3) { z-index: 1; transform: rotate(-1.4deg); }

  .rvl :global(.deck.open) { pointer-events: auto; }
  .rvl :global(.deck.open .slide:nth-child(2)) { transform: translateX(-98%) rotate(-8deg); }
  .rvl :global(.deck.open .slide:nth-child(3)) { transform: translateX(98%) rotate(9deg); }
  @media (hover: hover) {
    .rvl :global(.deck.ready .slide:hover) { z-index: 4; }
  }
  .rvl :global(.deck.open .slide.front) { z-index: 5; }

  @media (max-width: 640px) {
    .out .wide { display: none; }
    /* Out to the window's edges (the column has 24px each side), and anything past them is cut
       off, so a side slide never makes the page scroll sideways */
    .deck { --w: 68vw; width: calc(100% + 48px); margin: 44px -24px 0; overflow-x: clip; pointer-events: auto; }
    .rvl { padding-bottom: 68px; } /* the room the last stack used to have above the footer here (44px + 24px) */
    section { margin-top: 80px; }
    section + section { margin-top: 128px; }
    /* No "|": the link goes on its own line under the title */
    .sep { display: none; }
    .title-line { row-gap: 4px; }
    .title-line .out { flex-basis: 100%; }
    .rvl :global(.deck.open .slide[data-at='mid']) { transform: none; z-index: 5; }
    .rvl :global(.deck.open .slide[data-at='left']) { transform: translateX(-19vw) rotate(-7deg) scale(0.82); z-index: 2; }
    .rvl :global(.deck.open .slide[data-at='right']) { transform: translateX(19vw) rotate(7deg) scale(0.82); z-index: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    .slide { transition: none; }
  }
</style>
