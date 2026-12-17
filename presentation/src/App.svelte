<script>
  import { tick } from 'svelte';
  import { columns } from './slides.js';

  let point = $state(0);
  let rows = $state(columns.map(() => 0));
  let vertical = $state(false);
  let row = $derived(rows[point]);
  let lastRow = $derived(columns[point].length - 1);
  let activeSlide = $derived(columns[point][row]);
  let detailLabel = $derived(columns[point][0].detailLabel ?? 'Verktyg');
  let downLabel = $derived(detailLabel === 'Verktyg' ? 'Nästa verktygsbild' : 'Nästa bild om avgränsningar');
  const slideElements = columns.map(() => []);
  let exampleDialog;
  const statuses = {
    verified: { symbol: '✓', label: 'Verifierat' },
    regression: { symbol: '×', label: 'Regression' },
    accepted: { symbol: '!', label: 'Accepterad avvikelse' },
    pending: { symbol: '–', label: 'Ej implementerat' },
  };

  async function goTo(nextPoint, nextRow = 0) {
    if (!columns[nextPoint]?.[nextRow] || (nextPoint === point && nextRow === row)) return;

    const slideHadFocus = slideElements[point][row]?.contains(document.activeElement);
    vertical = nextPoint === point;
    rows[nextPoint] = nextRow;
    point = nextPoint;

    if (slideHadFocus) {
      await tick();
      slideElements[point][rows[point]].focus({ preventScroll: true });
    }
  }

  function handleKey(event) {
    if (exampleDialog?.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const slide = slideElements[point][row];
    if (activeSlide.table && ['PageUp', 'PageDown'].includes(event.key)) {
      slide.scrollBy(0, slide.clientHeight * (event.key === 'PageDown' ? .85 : -.85));
      event.preventDefault();
      return;
    }

    if (event.target === slide && slide.scrollHeight > slide.clientHeight &&
        [' ', 'PageUp', 'PageDown'].includes(event.key)) return;

    if (event.target instanceof HTMLElement &&
        event.target.closest('button, a, input, select, textarea, [contenteditable="true"]') &&
        (event.key === ' ' || event.key === 'Enter')) return;

    switch (event.key) {
      case 'ArrowDown':
        goTo(point, row + 1);
        break;
      case 'ArrowUp':
        goTo(point, row - 1);
        break;
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        goTo(point + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        goTo(point - 1);
        break;
      case 'Home':
        goTo(0);
        break;
      case 'End':
        goTo(columns.length - 1);
        break;
      default:
        return;
    }

    event.preventDefault();
  }
</script>

<svelte:window onkeydown={handleKey} />

{#snippet requirementList(requirements)}
  <span class="requirement-list" role="list">
    {#each requirements as [requirement, status]}
      <span class="requirement-row" role="listitem">
        <span class={`status-icon ${status}`} aria-hidden="true">{statuses[status].symbol}</span>
        <span>
          <strong>{requirement}</strong>
          <span class="requirement-status">{statuses[status].label}</span>
        </span>
      </span>
    {/each}
  </span>
{/snippet}

<main class="deck">
  <header class="masthead">
    <span class="brand"><span class="mark" aria-hidden="true"></span>Agentic Mob Programming</span>
    <div class="count">
      <strong>{String(point + 1).padStart(2, '0')}</strong> / {columns.length}
      {#if row > 0}<span class="tool-count">{detailLabel} {row} / {lastRow}</span>{/if}
    </div>
  </header>

  <div class="viewport">
    <div class="track" style:--slide={point}>
      {#each columns as column, x}
        <div class="stack" class:vertical={vertical && x === point} style:--row={rows[x]}>
          {#each column as slide, y}
            {@const titleId = `title-${x}-${y}`}
            <!-- svelte-ignore a11y_no_noninteractive_tabindex (Allow keyboard users to scroll tall slides.) -->
            <section
              bind:this={slideElements[x][y]}
              class="slide"
              class:cover={x === 0 && y === 0}
              class:closing={x === columns.length - 1 && y === 0}
              class:tool-slide={y > 0 && !slide.table}
              class:table-slide={slide.table}
              aria-labelledby={titleId}
              inert={point !== x || row !== y}
              tabindex="0"
            >
              {#if slide.table}
                <p class="label">{column[0].detailLabel}</p>
                <h2 id={titleId}>{slide.title}</h2>
                <table aria-labelledby={titleId}>
                  <thead>
                    <tr>
                      {#each slide.table.headers as header}
                        <th scope="col">{header}</th>
                      {/each}
                    </tr>
                  </thead>
                  <tbody>
                    {#each slide.table.rows as cells}
                      <tr>
                        {#each cells as cell, index}
                          {#if index === 0 && cells.length > 1}
                            <th scope="row">{cell}</th>
                          {:else}
                            <td>{cell}</td>
                          {/if}
                        {/each}
                      </tr>
                    {/each}
                  </tbody>
                </table>
                {#each slide.prose ?? [] as paragraph}
                  <p class="note">{paragraph}</p>
                {/each}
              {:else}
                <div class="copy">
                  <p class="label">
                    {#if y > 0}<span class="tool-label">Verktygsstöd</span>{/if}
                    {column[0].label}
                  </p>
                  {#if x === 0 && y === 0}
                    <h1 id={titleId}>{slide.title}</h1>
                  {:else}
                    <h2 id={titleId}>{slide.title}</h2>
                  {/if}
                  <p class="body">{slide.body}</p>
                  {#if slide.note}<p class="note">{slide.note}</p>{/if}
                </div>
                {#if slide.cucumber || slide.requirements}
                  <div class="panel">
                    <button class="example-card" type="button" aria-haspopup="dialog" onclick={() => exampleDialog.showModal()}>
                      {#if slide.requirements}
                        <span class="example-heading">Krav och status</span>
                        {@render requirementList(slide.requirements)}
                      {:else}
                        <span class="example-heading">Cucumber · Gherkin</span>
                        <code>{slide.cucumber}</code>
                      {/if}
                      <span class="expand-example">Visa större <span aria-hidden="true">↗</span></span>
                    </button>
                  </div>
                {:else if slide.symbol}
                  <div class="panel symbol-panel" aria-hidden="true">
                    <span class="slide-symbol">{slide.symbol}</span>
                  </div>
                {:else}
                  <div class="panel">
                    <dl class="diagram">
                      {#each slide.rows as [term, detail]}
                        <div class="node">
                          <dt>{term}</dt>
                          <dd>{detail}</dd>
                        </div>
                      {/each}
                    </dl>
                  </div>
                {/if}
              {/if}
            </section>
          {/each}
        </div>
      {/each}
    </div>
  </div>

  <footer class="toolbar">
    <nav class="progress" aria-label="Välj huvudbild" style:--slide-count={columns.length}>
      {#each columns as [mainSlide], index}
        {@const name = mainSlide.symbol ? mainSlide.title : mainSlide.label}
        <button
          type="button"
          class:visited={index < point}
          aria-label={`Bild ${index + 1} av ${columns.length}. ${name}`}
          aria-current={index === point ? 'step' : undefined}
          title={name}
          onclick={() => goTo(index)}
        ></button>
      {/each}
    </nav>
    <div class="controls" role="group" aria-label="Bildnavigering">
      <button type="button" class="previous" aria-label="Föregående huvudbild" title="Föregående huvudbild" aria-disabled={point === 0} onclick={() => goTo(point - 1)}>
        <span aria-hidden="true">←</span> <span class="horizontal-text">Föregående</span>
      </button>
      <button type="button" class="previous" aria-label="Upp till föregående nivå" title="Upp till föregående nivå" aria-disabled={row === 0} onclick={() => goTo(point, row - 1)}>
        <span aria-hidden="true">↑</span>
      </button>
      <button type="button" class="tool-next" aria-label={downLabel} title={downLabel} aria-disabled={row === lastRow} onclick={() => goTo(point, row + 1)}>
        <span aria-hidden="true">↓</span> <span>{detailLabel}</span>
      </button>
      <button type="button" class="next" aria-label="Nästa huvudbild" title="Nästa huvudbild" aria-disabled={point === columns.length - 1} onclick={() => goTo(point + 1)}>
        <span class="horizontal-text">Nästa</span> <span aria-hidden="true">→</span>
      </button>
    </div>
  </footer>

  <span class="sr-only" role="status">
    Huvudbild {point + 1} av {columns.length}.
    {#if row > 0}{detailLabel} {row} av {lastRow}.{/if}
    {activeSlide.title}
  </span>

  <dialog class="example-dialog" bind:this={exampleDialog} aria-labelledby="example-title">
    <header>
      <h2 id="example-title">{activeSlide.requirements ? 'Krav och status' : 'Cucumber-exempel'}</h2>
      <form method="dialog">
        <button type="submit">Stäng</button>
      </form>
    </header>
    {#if activeSlide.requirements}
      {@render requirementList(activeSlide.requirements)}
    {:else if activeSlide.cucumber}
      <pre><code>{activeSlide.cucumber}</code></pre>
    {/if}
  </dialog>
</main>
