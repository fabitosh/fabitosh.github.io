/*!
 * fabio.earth — Site chrome interactions (theme switcher, mobile nav,
 * playful brand dot telemetry, and Notes index tag filtering).
 * All behaviors are progressive enhancements encapsulated outside article prose.
 */

(function () {
  "use strict";

  /* 1. Theme switcher (light / dark, persisted to localStorage) */
  const THEME_KEY = "theme";
  const LEGACY_KEY = "picoPreferredColorScheme";
  const root = document.documentElement;
  const themeBtn = document.getElementById("themetoggle");

  function currentTheme() {
    const attr = root.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
      window.localStorage.removeItem(LEGACY_KEY);
    } catch (_) {
      // ignore storage errors in restricted contexts
    }
    if (themeBtn) {
      const next = theme === "dark" ? "light" : "dark";
      themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
      themeBtn.setAttribute("title", `Switch to ${next} theme`);
    }
  }

  applyTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* 2. Accessible mobile menu toggle */
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* 3. Playful encapsulated fabio.earth dot easter egg */
  const brandDot = document.getElementById("brand-dot");
  const telemetry = document.getElementById("brand-telemetry");

  if (brandDot && telemetry) {
    brandDot.addEventListener("click", () => {
      brandDot.classList.remove("is-popping");
      // Force reflow so rapid clicks replay the tiny hop
      void brandDot.offsetWidth;
      brandDot.classList.add("is-popping");

      const visible = telemetry.classList.toggle("is-visible");
      brandDot.setAttribute("aria-expanded", String(visible));
      telemetry.setAttribute("aria-hidden", String(!visible));
      telemetry.setAttribute("tabindex", visible ? "0" : "-1");
    });
  }

  /* 4. Notes index tag filter (with ?tag= URL sync) */
  const notesTable = document.getElementById("notes-table");
  if (notesTable) {
    const rows = Array.from(notesTable.querySelectorAll(".note-row"));
    const filterButtons = Array.from(document.querySelectorAll("[data-filter-tag]"));
    const inlineTags = Array.from(notesTable.querySelectorAll("[data-inline-tag]"));
    const countEl = document.getElementById("notes-count");
    const emptyEl = document.getElementById("notes-empty");
    const totalCount = rows.length;

    function setActiveTag(tag, updateUrl) {
      const normalized = tag || "";
      let visible = 0;

      for (const row of rows) {
        const raw = row.getAttribute("data-tags") || "";
        const rowTags = raw ? raw.split("|") : [];
        const match = !normalized || rowTags.includes(normalized);
        row.hidden = !match;
        if (match) visible += 1;
      }

      for (const btn of filterButtons) {
        const btnTag = btn.getAttribute("data-filter-tag") || "";
        btn.setAttribute("aria-pressed", String(btnTag === normalized));
      }

      if (countEl) {
        countEl.textContent = normalized
          ? `${visible} of ${totalCount} entries`
          : `${totalCount} entries`;
      }

      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }

      if (updateUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        if (normalized) {
          url.searchParams.set("tag", normalized);
        } else {
          url.searchParams.delete("tag");
        }
        window.history.replaceState({}, "", url);
      }
    }

    for (const btn of filterButtons) {
      btn.addEventListener("click", () => {
        const tag = btn.getAttribute("data-filter-tag") || "";
        const currentlyActive = btn.getAttribute("aria-pressed") === "true";
        setActiveTag(currentlyActive && tag ? "" : tag, true);
      });
    }

    for (const tagBtn of inlineTags) {
      tagBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const tag = tagBtn.getAttribute("data-inline-tag") || "";
        setActiveTag(tag, true);
      });
    }

    const initialTag = new URLSearchParams(window.location.search).get("tag");
    if (initialTag) {
      const valid = filterButtons.some((b) => b.getAttribute("data-filter-tag") === initialTag);
      if (valid) setActiveTag(initialTag, false);
    }
  }
})();
