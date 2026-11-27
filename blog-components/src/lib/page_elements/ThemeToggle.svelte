<script lang="ts">
  import { onMount } from "svelte";

  type ThemePref = "light" | "dark" | "auto";
  type ResolvedTheme = "light" | "dark";

  const defaultThemeConfig = {
    storageKey: "theme-preference",
    mediaQuery: "(prefers-color-scheme: dark)",
    resolveTheme: (p: ThemePref): ResolvedTheme =>
      p === "dark" ? "dark" : "light",
    applyTheme: () => {},
  };

  const themeConfig =
    // @ts-ignore
    typeof window !== "undefined" && window.__THEME_CONFIG__
      ? // @ts-ignore
        window.__THEME_CONFIG__
      : defaultThemeConfig;

  const validThemes: ThemePref[] = ["light", "dark", "auto"];

  let preference = $state<ThemePref>("auto");
  let resolvedTheme = $state<ResolvedTheme>("light");

  let preferenceIndex = $derived(validThemes.indexOf(preference));
  let nextIndex = $derived((preferenceIndex + 1) % validThemes.length);

  onMount(() => {
    const savedPref = localStorage.getItem(
      themeConfig.storageKey,
    ) as ThemePref | null;

    if (savedPref && validThemes.includes(savedPref)) {
      preference = savedPref;
    }
  });

  // React to user preference changes
  $effect(() => {
    resolvedTheme = themeConfig.resolveTheme(preference);
    themeConfig.applyTheme(resolvedTheme);
    localStorage.setItem(themeConfig.storageKey, preference);
  });

  // Listen for OS theme changes
  $effect(() => {
    const mediaQuery = window.matchMedia(themeConfig.mediaQuery);

    const onOsThemeChange = () => {
      // Only react to OS changes if the user is in 'auto' mode
      if (preference === "auto") {
        resolvedTheme = themeConfig.resolveTheme("auto");
        themeConfig.applyTheme(resolvedTheme);
      }
    };

    mediaQuery.addEventListener("change", onOsThemeChange);

    return () => mediaQuery.removeEventListener("change", onOsThemeChange);
  });

  function cyclePreference() {
    preference = validThemes[nextIndex];
  }
</script>

<button
  class="theme-toggle"
  onclick={cyclePreference}
  aria-label="Theme preference: {preference}"
  title="Theme: {preference}"
>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    {#if preference === "light"}
      <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
    {:else if preference === "dark"}
      <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286" />
    {:else}
      <path d="M8 15A7 7 0 1 0 8 1zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16" />
    {/if}
  </svg>
</button>

<style>
  .theme-toggle {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 0;
    cursor: pointer;
    padding: 4px 6px;
    font-size: 16px;
    line-height: 1;
    color: var(--text-ui, inherit);
    transition: color 0.15s ease;
  }

  @media (min-width: 576px) {
    /* Extend the hit area into the masthead padding. */
    .theme-toggle::after {
      content: "";
      position: absolute;
      inset-inline-start: -6px;
      top: 50%;
      width: 44px;
      height: 44px;
      transform: translateY(-50%);
    }
  }

  @media (max-width: 575.98px) {
    .theme-toggle {
      width: 44px;
      height: 44px;
      padding: 0;
    }
  }

  .theme-toggle:hover {
    color: var(--accent, currentColor);
  }
</style>
