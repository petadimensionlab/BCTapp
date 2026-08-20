# bct-tool-replica - Work Plan

## TL;DR (For humans)
<!-- Fill this LAST, after the detailed plan below is written, so it summarizes the REAL plan. -->
<!-- Plain English for a non-engineer: NO file paths, NO todo numbers, NO wave/agent/tool names. -->

**What you'll get:** A standalone React page that reproduces the reference Theory & Techniques Tool: the 74×26 BCT/MoA heatmap, selection filters, tooltips, detail modal, detail navigation, responsive scrolling, and accessible loading/error states.

**Why this approach:** The reference dataset is bundled locally from `/tool/json`, so the replica is deterministic and does not depend on CORS or remote uptime. Tailwind tokens and shadcn/ui primitives provide the requested implementation style while keeping data, state, and rendering separate.

**What it will NOT do:** It will not implement real authentication, backend persistence, CMS features, or a live production dependency on the reference API. It will not invent or alter scientific data.

**Effort:** Large
**Risk:** Medium - greenfield bootstrap plus a dense, interaction-heavy matrix and responsive browser behavior.
**Decisions to sanity-check:** Local snapshot versus live API (local snapshot chosen); no-auth scope; detail routing convention.

Your next move: start implementation from this plan. Full execution detail follows below.

---

> TL;DR (machine): Large/medium-risk greenfield React replica with local 74×26 dataset, shadcn/Tailwind heatmap interactions, detail modal/route, and browser QA.

## Scope
### Must have
- Greenfield React + TypeScript application structure if no app exists at execution time.
- Tailwind CSS with a project-level DESIGN.md token contract before UI components.
- shadcn/ui components for buttons, dialogs, tooltips, badges, and scroll/overlay primitives where applicable.
- Local typed dataset matching the fetched `/tool/json` response: 74 BCTs, 26 MoAs, 1,924 cells, cell status and detail metadata.
- Reference page shell: navigation, hero/title/subtitle, heatmap area, legend, explanatory note, and footer.
- Heatmap interaction: BCT/MoA row/column plus selection, active highlighting, filtered matrix, hide/show unselected, clear selection, cell tooltips, MoA tooltip/detail modal, and cell detail navigation.
- Responsive behavior at 375, 768, and 1280px, including horizontal matrix scrolling/visible-column paging without clipped controls.
- Component/unit tests for selection/filtering/status mapping and browser tests for the end-to-end interactions.
### Must NOT have (guardrails, anti-slop, scope boundaries)
- No real login/register/password recovery or account persistence.
- No live runtime request to the reference site in the shipped page.
- No backend, database, CMS, analytics, or unrelated routes.
- No invented data, altered scientific labels, or unsupported evidence claims.
- No emoji icons; use lucide/Radix-compatible SVG icons.
- No UI component written before DESIGN.md and token mapping exist.

## Verification strategy
> Zero human intervention - all verification is agent-executed.
- Test decision: tests-after + the repository's test runner, Vitest/React Testing Library for stateful units, and Playwright for real-browser behavior.
- Static verification: TypeScript check, lint, production build, and zero LSP errors.
- Browser verification: Playwright at 375/768/1280px; exercise initial loading, cell selection, row/column selection, hide/show, clear, tooltips, modal open/close, detail navigation, keyboard focus, and error/empty states.
- Evidence: `.omo/evidence/task-<N>-bct-tool-replica.<ext>` plus screenshots/traces under the test output directory.

## Execution strategy
### Parallel execution waves
> Execute sequentially where a named artifact is an input dependency; otherwise parallelize.
- Wave 1: bootstrap/design contract, dataset extraction/typing, and test harness setup can proceed in separate non-overlapping files.
- Wave 2: heatmap rendering and selection state depend on the dataset/types; detail modal/route and shell styling can proceed in parallel once shared contracts exist.
- Wave 3: integration polish and full browser QA depend on all UI lanes.

### Dependency matrix
| Todo | Depends on | Blocks | Can parallelize with |
| --- | --- | --- | --- |
| 1 | none | 2, 3 | 2, 3 if scopes stay separate |
| 2 | none | 4 | 1, 3 |
| 3 | none | 4, 5 | 1, 2 |
| 4 | 1, 2, 3 | 5 | none |
| 5 | 4 | final wave | none |

## Todos
> Implementation + Test = ONE todo. Never separate.
<!-- APPEND TASK BATCHES BELOW THIS LINE WITH edit/apply_patch - never rewrite the headers above. -->
- [~] 1. Bootstrap the greenfield React/Tailwind/shadcn foundation and DESIGN.md contract
  Blocked: implementation is delegated by the orchestration policy, but the requested OpenGo/subagent worker lane is unavailable; the orchestrator is prohibited from editing product files directly.
  What to do / Must NOT do: Create the app/package/config structure only if absent; establish React + TypeScript entry points, Tailwind, shadcn/ui conventions, `cn` utility, lucide icons, global tokens, and a DESIGN.md derived from the reference shell. Must not implement the heatmap yet or add auth/backend.
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4
  References (executor has NO interview context - be exhaustive): reference `/tool` HTML shell; frontend design/perfection rules; current repo root (currently no product source or package manifest); `components.json` and Tailwind config if generated.
  Acceptance criteria (agent-executable): package install succeeds; `npm run build` (or package-manager equivalent) succeeds; `npm run lint` and TypeScript check succeed; DESIGN.md exists before UI components; shadcn `cn` utility and at least Button/Dialog/Tooltip/ScrollArea primitives are available; no remote reference API is required by the build.
  QA scenarios (name the exact tool + invocation): happy `npm run build`; failure temporarily remove a required config import and confirm the type/build check fails, then restore it. Evidence `.omo/evidence/task-1-bct-tool-replica.md`.
  Commit: Y | chore(frontend): bootstrap React Tailwind shadcn foundation

- [~] 2. Import and type the reference dataset as a local immutable snapshot
  Blocked: requires a delegated implementation worker; no OpenGo/subagent worker lane is available and the orchestrator cannot edit product files directly.
  What to do / Must NOT do: Save the fetched `/tool/json` response under the app's data directory, add explicit TypeScript types and lookup helpers for MoA, BCT, cells, statuses, and detail IDs, and add a provenance note. Must not mutate values or invent missing values; preserve nulls and status labels/classes.
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4
  References (executor has NO interview context - be exhaustive): `/tmp/bct-data.json` captured from `https://theoryandtechniquetool.humanbehaviourchange.org/tool/json`; observed counts: `cell=1924`, `moa=26`, `bct=74`; sample fields include `cellStatus.name/class`, `url`, `resourceCount`, `lssPValue`, `ecs*`, `ts*`.
  Acceptance criteria (agent-executable): dataset parses; exactly 26 MoAs, 74 BCTs, and 1,924 cells are present; every cell key resolves to an existing MoA/BCT; status classes are exhaustive for the four legend states; helper lookups return deterministic values and preserve nullable numeric fields; a data provenance file documents source URL/date/snapshot behavior.
  QA scenarios (name the exact tool + invocation): happy run a dataset validation script/test; failure corrupt one cell key in a fixture and confirm validation reports the missing endpoint, then restore the real snapshot. Evidence `.omo/evidence/task-2-bct-tool-replica.json`.
  Commit: Y | feat(data): add local theory techniques dataset

- [~] 3. Build unit/integration tests for selection, status, and responsive matrix contracts
  Blocked: requires a delegated implementation worker; no OpenGo/subagent worker lane is available and the orchestrator cannot edit product files directly.
  What to do / Must NOT do: Add tests for pure selection/filtering/status mapping before or alongside implementation, covering no selection, row-only, column-only, combined selection, hide unselected, clear, and unknown/null cell metadata. Must not make tests depend on remote network calls or brittle pixel coordinates.
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4, 5
  References (executor has NO interview context - be exhaustive): compiled reference behavior: active row/column IDs are sets; selection toggles membership; `clearSelection` empties both and resets hide; title text changes by selected counts; status legend classes from `/tool/json`.
  Acceptance criteria (agent-executable): tests assert each state transition and visible-count/title contract; tests pass offline; failure cases assert unknown IDs are rejected/ignored safely and null detail fields render an explicit empty state.
  QA scenarios (name the exact tool + invocation): happy `npm test -- --run`; failure run a focused test with a deliberately inverted expected selection and confirm it fails, then restore it. Evidence `.omo/evidence/task-3-bct-tool-replica.xml`.
  Commit: Y | test(tool): lock heatmap state contracts

- [~] 4. Implement the reference tool shell, heatmap, selection controls, tooltips, modal, and detail route
  Blocked: depends on Tasks 1–3, which are blocked by the unavailable delegated worker lane.
  What to do / Must NOT do: Compose the page from typed local data and shadcn/Tailwind components. Implement status-colored cells, accessible headers, row/column plus buttons, active filtering, hide/show, clear, title copy, legend, tooltip descriptions, MoA detail modal with loading/error/empty/SOBC-link states, and cell detail navigation. Add responsive horizontal scrolling or visible-column paging, pinned headers where practical, and preserve row labels. Must not implement real auth or remote data fetching.
  Parallelization: Wave 2 | Blocked by: Todos 1, 2, 3 | Blocks: 5
  References (executor has NO interview context - be exhaustive): reference `/tool` HTML; compiled bundle behavior around `HeatMapHeader`, `HeatMapTop`, `HeatMap`, `toggleActiveRow`, `toggleActiveCol`, `toggleVisibleUnselected`, `clearSelection`, `showNext/showPrevious`, `/tool/:id`, `/tool/sobc/:id`; DESIGN.md tokens; tests from Todo 3.
  Acceptance criteria (agent-executable): initial page shows the reference shell and 74×26 data; click a cell reaches the matching local detail route; row/column plus controls update active counts and visible cells; hide/show and clear exactly reset/restore state; all four legend colors map correctly; hover/focus tooltip exposes full title/description; MoA modal opens/closes and renders links or “No links found”; keyboard focus is visible; no console errors in normal flow; mobile viewport does not cause page-level horizontal overflow outside the matrix container.
  QA scenarios (name the exact tool + invocation): happy `npx playwright test tests/e2e/tool.spec.ts --project=chromium` covers cell, row, column, hide/show, clear, modal, route, and three viewports; failure use a malformed local cell detail fixture and confirm error/empty UI instead of crash. Evidence `.omo/evidence/task-4-bct-tool-replica.playwright.json` and screenshots.
  Commit: Y | feat(tool): reproduce interactive theory techniques heatmap

- [~] 5. Run integrated quality/performance/accessibility/visual verification and fix all findings
  Blocked: depends on Task 4, which cannot start without an available delegated implementation worker.
  What to do / Must NOT do: Run the production build, lint, type checks, unit tests, Playwright browser tests, accessibility assertions, and real-browser visual checks at 375/768/1280px; fix issues in the same implementation lane without changing scope. Use real Chromium, not Lighthouse CLI. Must not weaken UX or remove content to improve scores.
  Parallelization: Wave 3 | Blocked by: Todo 4 | Blocks: final wave
  References (executor has NO interview context - be exhaustive): all changed files; DESIGN.md; reference URL; frontend perfection/visual QA rules; required states: loading, empty, error, selected, hidden, modal, detail route.
  Acceptance criteria (agent-executable): production build, lint, typecheck, unit tests, and Playwright all pass; no LSP errors; no critical accessibility violations; screenshots show correct hierarchy and no clipping at all three viewports; performance checks run against production build and document any unavoidable deviation; changed files contain no TODO placeholders or remote API dependency.
  QA scenarios (name the exact tool + invocation): happy run the full verification command sequence and save reports; failure disable the local data fixture and confirm the app shows a controlled error state, then restore it and rerun all checks. Evidence `.omo/evidence/task-5-bct-tool-replica.md` plus test reports/screenshots.
  Commit: Y | chore(tool): verify interactive heatmap quality

## Final verification wave
> Runs in parallel after ALL todos. ALL must APPROVE. Surface results and wait for the user's explicit okay before declaring complete.
- [~] F1. Plan compliance audit — inspect every changed file and compare against all Must-have/Must-NOT-have items; reject if any reference interaction or guardrail is missing. Blocked until implementation exists.
- [~] F2. Code quality review — run typecheck/lint/tests, inspect state/data boundaries, shadcn usage, accessibility, and bundle/performance risks; reject on errors, stubs, or unnecessary dependencies. Blocked until implementation exists.
- [~] F3. Real manual QA — run production app in Playwright Chromium at 375/768/1280px and exercise all happy/failure states; reject on visual clipping, broken focus, incorrect state transitions, or console errors. Blocked until implementation exists.
- [~] F4. Scope fidelity — compare route/page behavior with the captured reference HTML/JS/data and confirm no auth/backend/remote runtime dependency or invented data was added. Blocked until implementation exists.

## Commit strategy
- Make one atomic commit per todo after its verification passes, using the commit messages specified in each todo.
- Do not commit `.omo/evidence/` unless repository policy explicitly requires evidence artifacts; keep generated screenshots/reports local.
- Never commit secrets, credentials, or live API tokens.

## Success criteria
- The app starts from a clean checkout with documented install/run commands.
- The page reproduces the reference data counts, legend, selection semantics, detail interactions, and responsive behavior offline.
- All automated checks and real-browser QA pass with evidence, and all final verification wave reviewers approve.
