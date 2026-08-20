---
slug: bct-tool-replica
status: approved
intent: clear
pending-action: completed plan generation
approach: Build a self-contained React/Tailwind/shadcn replica using the reference /tool/json dataset checked into the app, with the heatmap selection, filtering, tooltips, MoA detail modal, cell detail navigation, responsive horizontal scrolling, and Playwright verification.
---

# Draft: bct-tool-replica

## Components (topology ledger)
| id | outcome | status | evidence path |
|---|---|---|---|
| data | Local typed dataset reproduces the reference matrix and status metadata | active | reference /tool/json response |
| heatmap | 74 BCT rows × 26 MoA columns with status colors, labels, tooltips, and responsive scrolling | active | reference HTML/JS behavior |
| selection | Row/column plus controls, selected-state filtering, hide/show unselected, clear selection | active | reference compiled JS behavior |
| details | Cell details route and MoA detail modal with SOBC links or empty state | active | reference compiled JS and endpoint behavior |
| shell | Page header, hero, legend, footer, accessibility, responsive layout | active | reference HTML/CSS |
| qa | Automated interaction and viewport verification | active | Playwright evidence |


## Open assumptions (announced defaults)
<!-- Record any default you adopt instead of asking, so the user can veto it at the gate. -->
<!-- assumption | adopted default | rationale | reversible? -->

## Findings (cited - path:lines)
- Reference HTML: `/tool` contains header navigation, login popup triggers, hero title/subtitle, `#heatMapTool`, and footer links; fetched from `https://theoryandtechniquetool.humanbehaviourchange.org/tool` on 2026-08-20.
- Reference data endpoint: `/tool/json` returns `cell` (1924 entries), `moa` (26 entries), and `bct` (74 entries). Each cell includes `cellStatus.name/class`, link metadata, resource count, and detail URL.
- Reference behavior from compiled heatmap bundle: default prompt is “Select one cell you're interested in or make your own custom heat map by selecting ‘+’ on the columns and rows of interest”; selected rows/columns alter the active matrix; controls are “Hide Unselected/Show Unselected” and “Clear Selection”; header/row tooltips expose full title and description; MoA details load from `/tool/sobc/:id`; cell/detail links use `/tool/:id`; columns use responsive virtual paging and pinning.
- Repository state: the working tree currently contains only `.omo/` and `.omc/` state artifacts; no product source, package manifest, or test runner exists to extend.


## Decisions (with rationale)
- Treat this as a greenfield frontend bootstrap inside the current repository unless the executor discovers newly-created product files before implementation.
- Use React + TypeScript, Tailwind CSS, shadcn/ui primitives, and lucide-react icons; do not copy the reference site's Bulma/Vue implementation.
- Keep content/data separate from rendering and derive all visible matrix state from typed dataset + selection state.


## Scope IN
- Standalone page matching the reference tool's information architecture and interactions.
- Local data snapshot of the 74×26 matrix, including statuses, descriptions, and detail IDs.
- Accessible selection controls, keyboard/focus behavior, tooltips, modal, detail route, loading/empty/error states.
- Tailwind tokenized styling and shadcn/ui components.
- Browser QA at 375, 768, and 1280px.


## Scope OUT (Must NOT have)
- No real login, registration, password recovery, or user account persistence.
- No live dependency on the reference site's runtime or API in production.
- No invented scientific data; preserve the fetched snapshot and label uncertainty accurately.
- No unrelated redesign, marketing copy rewrite, backend, database, CMS, or analytics implementation.


## Open questions
- None blocking after adopting local JSON, tests-after, and no-auth defaults. The user may veto these defaults before plan approval.


## Approval gate
status: drafting
<!-- When exploration is exhausted and unknowns are answered, set status: awaiting-approval. -->
<!-- That durable record is the loop guard: on a later turn read it and resume at the gate instead of re-running exploration. -->
