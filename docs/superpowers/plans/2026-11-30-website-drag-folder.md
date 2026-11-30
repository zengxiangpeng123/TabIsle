# Website Drag and Folder Prototype Plan

> **For agentic workers:** Execute each checked step in order; keep prototype interactions self-contained.

**Goal:** Make website cards reorderable and groupable into folders in the existing TabIsle prototype.

**Architecture:** Keep the one-file HTML/CSS/vanilla-JS prototype. Parse the sample sites once into per-category in-memory arrays, represent a folder as a non-nested item containing site entries, and use native drag events for edge reorder versus center grouping.

**Tech Stack:** HTML, CSS, vanilla JavaScript; no dependencies.

**Spec:** `docs/superpowers/specs/2026-11-30-网站拖拽与文件夹设计.md`

## Constraints

- Drag and drop stays within the current category and is enabled only in organize mode.
- Edge drop reorders; center drop creates or fills a folder.
- Folders support rename, contained-site reorder, and removing a site.
- This remains a session-only prototype; no extension storage is added.
- Do not add or run a test suite unless requested; use syntax checking and UI inspection.

## Files

- Modify `docs/02-产品与交互设计/prototype/index.html`: card model, native drag behavior, folder dialog, visual states.
- Modify `docs/02-产品与交互设计/{02-低保真页面结构与原型说明.md,03-交互流程与异常状态.md,04-界面规格与设计验收.md,README.md}` and `prototype/README.md` to match behavior.

## Steps

- [x] Add folder data model and category-local drag reordering.
- [x] Distinguish card-edge reorder from card-center folder grouping.
- [x] Add folder preview and dialog with rename, internal reorder, and remove actions.
- [x] Update interaction, acceptance, and prototype usage documentation.
- [x] Check inline JavaScript syntax and open the prototype to inspect organize, reorder, folder creation, and folder editing states.
