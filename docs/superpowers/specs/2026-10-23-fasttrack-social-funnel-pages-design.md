# FastTrack Social Funnel pages on Cey Studios

## Goal

Provide accurate public pages for the FastTrack Social Funnel Windows desktop tool so TikTok can review its Desktop Login Kit and creator-approved video upload integration. Keep the existing FastTrack mobile health tracker listing separate.

## Pages and navigation

- `/tools/fasttrack-social-funnel/`: identify the Windows tool, its Cey Studios operator, local campaign review, official TikTok/Meta/Threads connections, and creator-approved TikTok draft uploads. Do not describe it as a consumer health tracker or claim direct TikTok public posting is enabled.
- `/tools/fasttrack-social-funnel/privacy/`: explain local SQLite campaign/account metadata, Windows Credential Manager secrets, user-supplied media, optional public HTTPS media hosting, provider API transfers after connection and approval, local backups, and operator-controlled deletion. Avoid claiming a fixed retention period where the application does not enforce one.
- `/tools/fasttrack-social-funnel/terms/`: state operator responsibility for account ownership, media rights, platform rules, review before publication, and health-content review; distinguish the tool from medical advice. Include Cey Studios contact information already published elsewhere in the project.
- Add one unobtrusive link to the tool page from the existing site footer. Preserve the eight mobile-app listings and their count.

The legal pages will have concise Turkish text and English equivalents for provider review. They are drafts for owner review, not legal advice. No URL will be entered into the TikTok portal until the owner has reviewed the text and the pages are publicly reachable.

## Implementation shape

Extend the existing static generator in `scripts/build.mjs` with one focused page renderer for the tool and its two legal pages. Reuse the current page shell, typography, and responsive stylesheet. Keep Social Funnel content outside `data/apps.json`, which represents mobile apps. Extend `scripts/check.mjs` only to verify the new page links and required copy structure. Add no runtime dependency, account form, analytics, or tracking.

## Data and security accuracy

Use `fasting_app/social_funnel/docs/account-setup.md` and the operator guide as the source for product behavior. Distinguish local storage from transfers to TikTok, Meta, Threads, and the configured media host. Credentials are stored in Windows Credential Manager; the local database stores references and metadata. TikTok starts in creator-review upload mode, with explicit per-job content approval. Public publishing and provider review remain separate steps.

## Verification and release

Run the static build and link check, inspect the three generated pages at desktop and mobile widths, and compare every policy claim to the current application documentation. Prepare local changes for owner review. Publish only after owner approval; then verify HTTPS response and page content before saving the URLs in the TikTok app. Provider review additionally needs an icon and end-to-end sandbox demonstration video.
