# Website Council Review and Remediation

## Goal

Improve the Julia Salomon portfolio through up to four independent review and
remediation rounds, with attention to visual design, accessibility (including
ARIA), and usability.

## Review scope

- Review every published English and German route.
- Assess the desktop and mobile experience.
- Use the live website for the initial baseline and `usehallmark.com` as
  inspiration for clarity and presentation, not as a design to copy.
- Preserve the static Astro architecture, bilingual URLs, and existing visual
  identity. Avoid new client-side JavaScript unless a verified issue requires it.

## Council format

Each round uses the same review prompt for four independent reviewers:
GPT-6.3 Astra, Claude Opus 5.6, Gemini 4 Neon, and MAI Code 2.1.
Each reviewer reports:

- One overall score out of 10.
- Brief visual, accessibility/ARIA, and UX observations.
- Prioritized issues with the affected route or element, evidence, and impact.

## Remediation

Verify each proposed issue against the site and source before changing code.
Address only actionable findings that fit the project guardrails. Keep each
distinct improvement in its own commit; do not bundle unrelated issues.

After remediation, repeat the same council review against the updated site.
Four is the maximum number of rounds, including the initial review. Stop early
when no meaningful verified issue remains. Do not commit reviewer suggestions
that are unsupported or outside scope.

## Verification

For each change, run the smallest relevant existing check. At the end, build the
site, verify localized routes and key navigation, and recheck responsive layout
and accessible names/semantics in the browser. Do not add a runtime service,
tracker, third-party form, or unrequested dependency.
