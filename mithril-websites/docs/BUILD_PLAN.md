# Build plan

## Phase 0: Understand

Read the pack. Run `node scripts/validate.mjs`. List every address on the current site. Write one page: your understanding, the stack, risks and questions.

**Done when** the CEO agrees.

## Phase 1: Direction

Two home page directions per site, in the browser, on phone and desktop, with real content.

**Done when** the CEO chooses one for each site.

## Phase 2: System and key pages

Shared components, then for each site: home, one service or product page, about, contact or quote.

**Done when** the pages meet the quality bar in `design/DIRECTION.md`, and three people outside Mithril can say what each company does after ten seconds.

## Phase 3: All pages

**Engineering:** home, 4 line pages, 47 services and products, 6 industries, projects, about, AI-native teaser, insights, contact, privacy.
**Manufacturing:** home, 6 products, how it works, specifications, GCC supply, about, quote, contact, privacy.

**Done when** each discipline in `discipline-map.json` is reachable in two clicks and no two pages share a title.

## Phase 4: Forms and trust

- Short forms with clear errors, spam protection and an email to the right person. Quote form accepts drawings up to a stated size, with type checks.
- Store as little personal data as possible. The privacy page says what is kept, why and for how long. Get legal advice on Egyptian data protection law.
- WhatsApp button that does not cover content.
- A real test of every form to a real inbox.

## Phase 5: Launch

1. `node scripts/validate.mjs --release` passes
2. Reviewers have approved their pages; clients have approved their names
3. Redirects tested; email on the domain still works
4. Checked on iPhone, Android, Chrome, Safari and Edge
5. Previews blocked from search; live site open to search
6. Search Console, sitemap and analytics working
7. A way back to the old site is ready
8. The CEO gives written go-ahead

## Phase 6: Improve

Monthly: read enquiries and search data, fix one weak page, publish one checked article. Then build Arabic.
