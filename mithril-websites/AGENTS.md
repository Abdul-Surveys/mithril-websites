# Instructions for the coding agent

## Mission

Build two outstanding B2B websites under one umbrella, Mithril Technologies: one for **Mithril Engineering and Consulting**, one for **Mithril Manufacturing**. The CEO asked for four things: exceptional UI and UX, exceptional SEO, clear offerings and easy navigation.

A visitor who has never heard of Mithril should be able to answer these in ten seconds: What do they do? Is it for a company like mine? What do I do next?

## Read in this order

1. `context/01_COMPANY.md`, then the file for the site you are building (`02` or `03`)
2. `context/04_AUDIENCES.md`, `context/05_VOICE.md`
3. `context/06_OWNER_FEEDBACK.md`: what the CEO already rejected, and why
4. `content/shared/claims.json`: what may and may not be published
5. `design/DIRECTION.md`, `brand/BRAND.md`
6. `seo/STRATEGY.md`, `seo/page-map.csv`, `seo/research.md`
7. `docs/BUILD_PLAN.md`, `docs/OPEN_QUESTIONS.md`

## Rules

1. **Never invent facts.** No made-up clients, numbers, quotes, certificates, awards, specifications or team members. If a fact is missing, leave it out and add it to `docs/OPEN_QUESTIONS.md`.
2. **Claims are controlled.** Only claims with status `use` may be published. `confirm` may appear on a private preview with a visible "To confirm" mark. `never` must not appear anywhere, including page source and comments.
3. **Content lives in `content/`.** Pages are built from it. Do not hard-code copy that belongs there.
4. **Service content is a draft** (reviewers are suggested by discipline; the CEO confirms them) until the reviewer sets `review.status` to `approved`. Do not add standards or technical claims yourself.
5. **Do not copy the November prototypes as code.** `reference/` shows content and ideas. They used one page with `#` links, which search engines cannot index as separate pages.
6. **Every page is real HTML at its own address** and readable with JavaScript off.
7. **The two sites share a design system, not a layout.** They must feel like one family and still be told apart at a glance.
8. **Plain English.** Short sentences, common words. Many readers do not have English as a first language.
9. **Build for Arabic from the start:** logical CSS properties, separate addresses, right-to-left tested. Launch in English first unless the CEO decides otherwise.
10. **Do not publish, change the domain or change DNS** without the CEO's written go-ahead.
11. **Keep secrets out of the repository.**

If files disagree, the order is: the CEO's latest instruction, this file, `claims.json`, `context/`, `design/` and `seo/`, then `reference/`.

## Suggested stack

This is content-led and needs speed and SEO, so use a static-first framework that ships little JavaScript. **Recommended: Astro with TypeScript**, in one repository:

```
apps/engineering      apps/manufacturing
packages/ui           shared components and tokens
packages/content      loaders and schemas for /content
```

Check current stable versions and documentation before you start. If you prefer another stack, give the reason in one paragraph and wait for agreement.

## Way of working

Follow the phases in `docs/BUILD_PLAN.md`. Phase 1 ends with two different home page directions per site for the CEO to choose from. Do not build the inner pages before he chooses.

Look at every page in a real browser at 360, 768 and 1440 px before you call it finished. Show screenshots, and say plainly what is not done.
