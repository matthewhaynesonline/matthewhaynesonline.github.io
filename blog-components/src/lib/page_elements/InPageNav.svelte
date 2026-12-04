<script lang="ts">
  import ControlIcon from "../ui/ControlIcon.svelte";
  import BackToTop from "./BackToTop.svelte";

  interface Heading {
    id: string;
    text: string | null;
    level: string;
  }

  let {
    contentSelector = "#main-content",
    headingsToTarget = "h2",
    title = "On this page",
  } = $props();

  let headings = $state<Heading[]>([]);
  let activeId = $state("");
  let detailsElement: HTMLDetailsElement | null = $state(null);

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -60% 0px",
    threshold: 1.0,
  };

  $effect(() => {
    const contentContainer = document.querySelector(contentSelector);

    if (!contentContainer) return;

    const headingNodes = Array.from(
      contentContainer.querySelectorAll(headingsToTarget),
    );

    if (headingNodes.length === 0) return;

    const parsedHeadings: Heading[] = [];

    headingNodes.forEach((heading, index) => {
      if (!heading.id) {
        const slug = generateSlug(heading.textContent || "");
        heading.id = `${slug}-${index}`;
      }

      parsedHeadings.push({
        id: heading.id,
        text: heading.textContent,
        level: heading.tagName.charAt(1),
      });
    });

    headings = parsedHeadings;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeId = entry.target.id;
        }
      });
    }, observerOptions);

    headingNodes.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  });

  function reset(): void {
    activeId = "";
    closeDetailsElement();
  }

  function handleMobileLinkClick(): void {
    closeDetailsElement();
  }

  function closeDetailsElement(): void {
    if (detailsElement) {
      detailsElement.removeAttribute("open");
    }
  }

  function generateSlug(input: string): string {
    return input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }
</script>

{#if headings.length > 0}
  <nav class="in-page-nav-wrapper d-none d-xl-block" aria-label={title}>
    {#if title}
      <div class="in-page-nav-title">{title}</div>
    {/if}

    <ul class="in-page-nav-list">
      {#each headings as { id, text, level }}
        <li class="nav-item level-{level}">
          <a href="#{id}" class="nav-link" class:active={activeId === id}>
            {text}
          </a>
        </li>
      {/each}
    </ul>

    <BackToTop scrollToTopCallback={reset} />
  </nav>

  <div class="mobile-toc d-block d-xl-none">
    <details bind:this={detailsElement}>
      <summary>
        <span class="in-page-nav-title mobile-nav-title">{title}</span>
        <span class="mobile-nav-icon"><ControlIcon name="sortDown" /></span>
      </summary>

      <div class="mobile-nav-dropdown">
        <ul class="in-page-nav-list">
          {#each headings as { id, text, level }}
            <li class="nav-item level-{level}">
              <a
                href="#{id}"
                class="nav-link"
                class:active={activeId === id}
                onclick={handleMobileLinkClick}
              >
                {text}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </details>
  </div>
{/if}

<style>
  /* Quiet rail: serif label, small sans items on a hairline track. No
     opacity dimming; the muted ink alone has to clear 4.5:1. */
  .in-page-nav-title {
    font-family: var(--font-display, serif);
    font-size: 15px;
    color: var(--text-muted, #5f6468);
    margin-bottom: 10px;
  }

  .in-page-nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .in-page-nav-wrapper .in-page-nav-list {
    border-left: 1px solid var(--border-hairline, #dddad2);
  }

  .nav-item.level-3 {
    padding-left: 1rem;
  }
  .nav-item.level-4 {
    padding-left: 2rem;
  }

  .nav-link {
    display: block;
    margin-left: -1px;
    font-size: 13.5px;
    line-height: 1.35;
    padding: 5px 0 5px 14px;
    border-left: 2px solid transparent;
    color: var(--text-muted, #5f6468);
    text-decoration: none;
    transition:
      color 0.15s ease,
      border-color 0.15s ease;
  }

  .nav-link:hover {
    color: var(--accent, #c42b3a);
  }

  .nav-link.active {
    color: var(--accent, #c42b3a);
    border-left-color: var(--accent, #c42b3a);
  }

  /* Same 2px accent outline as the summary. Bootstrap's faint 25% shadow
     is under 3:1, so drop it. The outline sits inside the link box because
     the mobile dropdown's overflow would clip an outer one. */
  .nav-link:focus-visible {
    outline: 2px solid var(--accent, #c42b3a);
    outline-offset: -2px;
    box-shadow: none;
  }

  /* The rail's -1px margin overlays its hairline track. The dropdown has no
     track and clips at its own left edge, so that 1px would cut the inset
     focus outline. Pull the margin and give the 1px back to the padding so
     the text stays put; the active marker moves 1px right. */
  .mobile-nav-dropdown .nav-link {
    margin-left: 0;
    padding-left: 13px;
  }

  /* --- Mobile: tap-to-open disclosure --- */
  .mobile-toc {
    border: 1px solid var(--border-hairline, #dddad2);
    border-radius: 9px;
    padding: 14px 16px;
  }

  summary {
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
  }

  summary:focus-visible {
    outline: 2px solid var(--accent, #c42b3a);
    outline-offset: 4px;
    border-radius: 4px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  .mobile-nav-title {
    color: var(--text-ui, #5f6468);
    margin-bottom: 0;
  }

  .mobile-nav-icon {
    display: inline-block;
    color: var(--text-faint, #63686c);
    font-size: 13px;
    transition: transform 0.2s ease-in-out;
  }

  details[open] .mobile-nav-icon {
    transform: rotate(180deg);
  }

  .mobile-nav-dropdown {
    text-align: left;
    margin-top: 0.75rem;
    max-height: 60vh;
    overflow-y: auto;
  }
</style>
