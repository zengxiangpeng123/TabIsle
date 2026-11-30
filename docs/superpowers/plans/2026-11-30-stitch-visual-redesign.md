# TabIsle Stitch Visual Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the TabIsle high-fidelity prototype around the approved Stitch reference while keeping the first release focused on categorized website shortcuts.

**Architecture:** Keep the prototype as its existing self-contained HTML/CSS/vanilla-JS file. Replace the dark sunset visual layer with light blue-lavender surfaces, a narrow fixed category rail, a live clock/date and centered search area, then restyle shortcut tiles and the full-width settings view. Keep current interactions and mock data; do not import the Stitch Tailwind CDN or add widget data sources.

**Tech Stack:** HTML, CSS, vanilla JavaScript; no new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-11-30-stitch视觉适配设计.md`

## Global Constraints

- Keep first-release functionality limited to website add/edit/icon/category organization, search, and settings.
- Show exactly one category at a time; a category's overflow remains inside that category and cannot reveal the next category.
- Hide the right-side scrollbar and do not add right-side navigation or floating toolbars.
- Keep the current-category add tile, engine selector, organize mode, full-width settings, and the previously agreed bottom-right AI concept entry.
- Do not add weather, trending searches, calendar, notes, salary countdown, widget mode, or a bottom multi-tool dock.
- Use CSS/system font fallbacks; do not add Tailwind CDN or runtime dependencies.
- Do not create or run a test suite unless requested; use syntax checking and visual inspection of the prototype.

## Review Focus

- Short category has excess blank area: check that it remains a single full-view panel with no neighboring category visible.
- Long category overflows: check scrolling stays within that category before switching panels.
- Narrow viewport: check category rail, search, site grid, and settings do not create horizontal overflow.
- Browser font unavailable: check fallback stack retains readable hierarchy and Chinese glyph coverage.
- Existing modal, engine selector, settings, and AI concept controls: check styling changes preserve their current interactions.

---

### Task 1: Restyle the page shell and search header

**Files:**
- Modify: `docs/02-产品与交互设计/prototype/index.html`

**Interfaces:**
- Preserve the existing `#categoryNav`, `#searchForm`, `#engineTrigger`, `#engineMenu`, and `#editButton` IDs and their event wiring.
- Add a live clock/date display with stable IDs used only by the existing inline script.

- [x] Replace the dark wallpaper treatment with the reference's pale blue/lavender canvas, subtle ambient light fields, navy text, sky-blue primary controls, and restrained indigo accents. Use local/system font stacks headed by Plus Jakarta Sans and Space Grotesk.
- [x] Restyle the fixed left rail to approximately 68–76 px, with desktop icon-only navigation and hover names, narrow-screen horizontal category labels, separate add-category/settings actions, visible keyboard focus, and hidden rail overflow indicators.
- [x] Recompose the top content into a centered clock/date followed by a broad pill search field. Keep Google/Bing/Baidu selection and the organize action; omit weather, sync status, and hot-search chips.
- [x] Add local-time clock/date rendering and update the display once per minute without changing search behavior.
- [x] Manually inspect 1440×900, 1024×768, and 768×1024 previews; fix clipped category labels and search overlap.

### Task 2: Restyle category pages, website tiles, and settings

**Files:**
- Modify: `docs/02-产品与交互设计/prototype/index.html`

**Interfaces:**
- Preserve the existing `buildCategoryPages`, `renderCategorySites`, `setCategory`, `setActiveCategory`, website modal, settings controls, and assistant panel semantics.

- [x] Make the category viewport a vertical mandatory-snap container with each `.category-page` occupying exactly 100% of the viewport and stopping at each category boundary.
- [x] Give each category page its own vertical overflow for long site lists; hide both outer and inner scrollbars so no neighboring category appears within the current view.
- [x] Restyle site icons as larger, crisp rounded tiles on a light, low-contrast canvas; keep names legible and the add tile at the end of the current category.
- [x] Apply the same pale surface, fine borders, and subtle shadows to the website modal and full-width settings cards; retain icon preview, local wallpaper, profile, search, and category controls.
- [x] Keep the requested AI concept entry at the bottom-right and omit all other right-side floating controls and dashboard widgets.
- [x] Inspect short/long category and settings previews; confirm category isolation, hidden scrollbar, and no additional right navigation.

### Task 3: Align product design documentation

**Files:**
- Modify: `docs/02-产品与交互设计/README.md`
- Modify: `docs/02-产品与交互设计/02-低保真页面结构与原型说明.md`
- Modify: `docs/02-产品与交互设计/03-交互流程与异常状态.md`
- Modify: `docs/02-产品与交互设计/04-界面规格与设计验收.md`
- Modify: `docs/02-产品与交互设计/06-高保真视觉原型规范.md`
- Modify: `docs/02-产品与交互设计/prototype/README.md`

**Interfaces:**
- Documentation must match the final behavior and visual scope in the approved spec.

- [x] Describe the light glass visual system, narrow category rail, clock/search hierarchy, isolated category panels, hidden right scrollbar, and full-width settings.
- [x] Mark weather, hot searches, calendar, notes, widget mode, and dock tools as excluded from the current website-management release.
- [x] Keep the AI assistant and Markdown todo/site-organization workflow identified as future concept functionality.
- [x] Review linked prototype paths and remove conflicting claims about continuous mixed-category scrolling or the old dark sunset theme as the current direction.

## Final Verification

- Run `node --check` against the inline script extracted from `prototype/index.html`.
- Visually inspect the rendered prototype at 1440×900, 1024×768, and 768×1024 where the browser is available.
- Confirm existing IDs and controls remain present, no right-side scrollbar/navigation is visible, and category pages isolate neighboring content.
