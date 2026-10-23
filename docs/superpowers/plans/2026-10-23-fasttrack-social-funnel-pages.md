# FastTrack Social Funnel Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prepare three accurate Cey Studios pages for the FastTrack Social Funnel Windows tool, ready for owner review before public release and TikTok URL registration.

**Architecture:** Keep the eight mobile app records in `data/apps.json`. Add a focused static-page writer that reuses the site's existing `page()` shell and writes the Social Funnel overview, privacy, and terms pages into `dist/tools/fasttrack-social-funnel/`. Add a footer link and verify generated links and required copy.

**Tech Stack:** Node.js 20+, static HTML/CSS, existing `npm run build` and `npm run check` scripts. No new packages.

**Spec:** `docs/superpowers/specs/2026-10-23-fasttrack-social-funnel-pages-design.md`

## Global Constraints

- Keep the existing FastTrack mobile tracker page and the eight-app count unchanged.
- Identify Social Funnel as a Windows desktop tool. Do not claim direct TikTok public posting is enabled.
- Explain local SQLite metadata, Windows Credential Manager secrets, user-supplied media, official provider API transfers, optional HTTPS media hosting, backups, and operator-controlled deletion without inventing a fixed retention period.
- Create Turkish and English copy for provider review; use the existing Cey Studios contact address.
- Prepare locally for review. Do not publish or enter URLs into TikTok until owner approval and public HTTPS verification.

## Review Focus

- A visitor following any of the three new pages' internal links reaches an existing file (`npm run check`).
- The existing catalogue still contains exactly eight mobile apps (`npm run check` and direct count assertion).
- The new privacy page names TikTok, Meta, Threads, local storage, and Windows Credential Manager (`npm run check` content assertions).
- The new overview states creator-approved TikTok draft uploads and does not promise automatic public posts (`npm run check` content assertions).
- The new terms and privacy pages remain distinct from the mobile tracker policies (`npm run check` content assertions).

---

### Task 1: Static pages and navigation

**Files:**
- Create: `scripts/social-funnel-pages.mjs`
- Modify: `scripts/build.mjs`
- Modify: `scripts/check.mjs`

**Interfaces:**
- `writeSocialFunnelPages(page)` accepts the existing `page(title, description, content, base)` renderer and writes `dist/tools/fasttrack-social-funnel/index.html`, `privacy/index.html`, and `terms/index.html`.
- `build.mjs` imports and calls `writeSocialFunnelPages(page)` after its existing app pages.

- [ ] **Step 1: Add a failing generated-page check.** In `scripts/check.mjs`, require the three exact output paths and a footer link from `dist/index.html` to `tools/fasttrack-social-funnel/`; keep the existing link walk and unique-app check.
- [ ] **Step 2: Run `npm run build && npm run check`; verify check fails because the pages and footer link are absent.**
- [ ] **Step 3: Implement `writeSocialFunnelPages(page)` with a short Windows tool overview and linked terms/privacy pages. Add the single footer link in `page()` and call the writer from `build.mjs`.** Use relative asset and navigation bases `../../` for the overview and `../../../` for its legal pages.
- [ ] **Step 4: Run `npm run build && npm run check`; verify every generated local link resolves and the mobile catalogue remains eight apps.**
- [ ] **Step 5: Commit the static pages and navigation.**

### Task 2: Accurate provider-facing copy

**Files:**
- Modify: `scripts/social-funnel-pages.mjs`
- Modify: `scripts/check.mjs`

**Interfaces:**
- `writeSocialFunnelPages(page)` retains the paths from Task 1; only the copy and its assertions change.

- [ ] **Step 1: Add content assertions** for the five Review Focus cases: Windows tool, creator-approved TikTok drafts, named providers, local vault/database distinction, and legal pages that describe Social Funnel rather than fasting-tracker purchases.
- [ ] **Step 2: Run `npm run build && npm run check`; verify the new copy assertions fail.**
- [ ] **Step 3: Write concise Turkish and English overview, privacy, and terms copy.** Cross-check every behavior claim against `fasting_app/social_funnel/docs/account-setup.md` and `docs/operator-guide.md`; state user-controlled deletion without promising automatic data expiry.
- [ ] **Step 4: Run `npm run build && npm run check`; inspect all three pages at desktop and narrow widths and correct any overflow or unclear links.**
- [ ] **Step 5: Commit the copy and checks, then leave the branch local for owner review.**

## Release gate

After owner review, publish the static site through its configured hosting workflow, verify the three HTTPS URLs, and enter them into TikTok Sandbox. App icon and end-to-end sandbox demo video remain separate provider-review requirements.
