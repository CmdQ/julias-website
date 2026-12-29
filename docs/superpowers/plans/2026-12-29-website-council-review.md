# Website Council Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the Julia Salomon portfolio through at most four evidence-led council review rounds.

**Architecture:** Keep the existing static Astro site and bilingual content model. Use four independent fixed-model subagents per round, verify each issue in the browser and source, and assign each accepted issue to a subagent for a separate commit. The implementer need not be the reviewer who raised it. Run implementations sequentially to prevent overlapping edits. Do not share scores between reviewers or with reviewers in later rounds. Repeat against the updated site, stopping early when no meaningful verified issue remains.

**Tech Stack:** Astro 5, MDX, Tailwind CSS v4, Bun, browser inspection, Git with Git LFS.

---

### Task 1: Run the initial council review

**Files:**
- Review only: `src/layouts/BaseLayout.astro`
- Review only: `src/styles/global.css`
- Review only: `src/components/Gallery.astro`
- Review only: `src/content/pages/en/*.mdx`
- Review only: `src/content/pages/de/*.mdx`

- [ ] Dispatch one fresh read-only review subagent for each of GPT-6.3 Astra, Claude Opus 5.6, Gemini 4 Neon, and MAI Code 2.1. Give each the same scope: every published EN/DE route, desktop and mobile, with `https://julia-salomon.de/` as the site and `https://www.usehallmark.com/` as a reference for clarity, not visual copying.
- [ ] Require each reviewer to return one overall score out of 10, brief visual/accessibility/ARIA/UX observations, and a prioritized issue list with route or element, evidence, and impact.
- [ ] Do not share one reviewer’s score or findings with another reviewer.

### Task 2: Verify findings before implementation

**Files:**
- Inspect only the file named by each finding, using the candidate files in Task 1 as the known shared areas.

- [ ] Compare the four issue lists and record which claims are shared, isolated, or contradictory.
- [ ] Open each affected route in the browser at desktop and mobile widths; inspect its accessible names and semantics.
- [ ] Confirm each issue in the source and reject unsupported, duplicate, or out-of-scope suggestions.
- [ ] Stop without a code change if the council finds no meaningful, verifiable issue.

### Task 3: Fix verified issues in separate commits

**Files:**
- Modify only the exact source or content files confirmed in Task 2.
- Add a focused test only when the change introduces behavior that the existing build cannot verify.

- [ ] Assign one verified issue to a subagent implementer; the implementer may differ from the reviewer who raised the issue. Share the verified issue and relevant context, but no council scores.
- [ ] Run the smallest relevant check; use `bun run build` for layout, routing, content, or styling changes.
- [ ] Recheck the affected route in the browser, including its locale and responsive layout when relevant.
- [ ] Commit that improvement by itself with a short imperative subject. Do not include review artifacts or unrelated files.
- [ ] Dispatch a fresh spec-compliance reviewer, then a fresh code-quality reviewer. Resolve their findings with the implementer before accepting the commit.
- [ ] Repeat these steps sequentially for each distinct accepted issue; do not combine unrelated fixes.

### Task 4: Run subsequent council rounds

**Files:**
- Review the current committed site; change no files during review attempts.

- [ ] Dispatch four new review subagents with the same prompt against the updated site after each remediation batch. Do not include prior-round scores or feedback in their prompts.
- [ ] Keep a total round count that includes the initial baseline; never exceed four rounds.
- [ ] Verify new findings with Task 2 before creating another fix commit.
- [ ] Stop when no meaningful verified issue remains or after round four.

### Task 5: Final verification and handoff

**Files:**
- Verify all changed site files and commits.

- [ ] Run `bun run build`.
- [ ] Confirm the EN/DE routes used in review load and retain correct locale navigation.
- [ ] Check the final changed views for keyboard focus, accessible names, and mobile overflow.
- [ ] Report reviewer scores per round, accepted fixes and commit IDs, rejected findings, and any remaining issues.
- [ ] Ask before removing the design and plan documents or rewriting their commits.
