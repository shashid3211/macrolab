# MacroLab Runtime Content Management Architecture

## Goal

Allow authorized MacroLab administrators to update public website content without rebuilding or redeploying the React frontend.

## Current application

- React + TypeScript + Vite frontend.
- Existing Express server in `server.ts`.
- Public program and site content currently lives in `public/content/` as JSON.
- The frontend already fetches content using `cache: no-store`.
- Production Express serves the built `dist/` directory and exposes `dist/content/`.

The existing static JSON approach can be edited manually after deployment, but it does not yet provide an authenticated admin interface.

## Recommended runtime architecture

Keep the current Express server and introduce a persistent content directory outside `dist/`, for example `DATA_DIR/content/`.

At first startup:
1. If persistent content does not exist, copy the shipped seed content from `public/content/` into the persistent directory.
2. Serve public content through read-only API endpoints backed by the persistent directory.
3. Let authenticated admin endpoints validate and update allow-listed content documents.
4. Write updates atomically (temporary file + rename), retain timestamped backups, and reject malformed or unexpected content.
5. Keep uploads in a separate persistent media directory and return safe public media URLs.

This avoids a database for a small brochure/course website while retaining runtime editability. Do not write the authoritative content into `dist/`; deployments may replace that directory.

## Content domains

- Brand and global settings: logo references, contact information, navigation, SEO defaults.
- Homepage sections: hero copy, visibility, ordering and media references.
- Programs: title, slug, summary, description, duration, training/project split, visibility and display order.
- Curriculum: ordered modules, topics, tools and outcomes per program.
- Benefits: title, description, icon key, order and visibility.
- FAQs: ordered question/answer entries and visibility.
- Contact details and social links.
- SEO: page title, description, canonical path and social preview metadata.
- Media library: uploaded image metadata and paths.

Never store or expose secret keys in public content documents.

## Admin security requirements

- Admin routes must require authentication.
- Store password hashes, never plaintext passwords.
- Use secure, HttpOnly, SameSite cookies and CSRF protection for state-changing requests.
- Rate-limit login attempts.
- Validate all incoming documents against schemas and enforce file size/type limits for uploads.
- Restrict writes to fixed content keys; never accept arbitrary filesystem paths from requests.
- Record audit events (who changed what and when).
- Back up content before every successful write.
- Configure the persistent data directory and backups outside the application release directory.

## Cache and visibility behaviour

- Public content API responses should use `Cache-Control: no-store` initially.
- The frontend should refresh content on navigation/reload and after an administrator publishes changes.
- Draft content must never be returned by public endpoints.
- Publishing should be atomic so visitors never receive partially written JSON.

## FAQ foundation

The public FAQ section reads `site/faqs.json` at runtime. Initial entries cover only currently documented program facts and approved policies. Administrators must be able to add, edit, reorder, publish and unpublish FAQs in the CMS.

## Deployment and persistence

The deployment must mount/preserve the data directory across releases and container recreation. Backups must be stored separately from the release folder. A new application build must not overwrite runtime content.

## Delivery phases

1. **Content API and FAQ foundation:** runtime-backed public content endpoints, FAQ rendering, schema validation and no-cache behaviour.
2. **Admin identity and access:** secure login, logout, session handling, rate limiting and audit log.
3. **CMS dashboard:** edit global settings, homepage sections, programs, curriculum, benefits and FAQs.
4. **Media and SEO management:** uploads, media library, alt text, SEO fields and sitemap refresh strategy.
5. **Production certification:** authorization tests, validation tests, backup/restore, persistence across redeploy, browser testing and security review.

## Acceptance criteria

- Creating a new program in the admin dashboard makes it appear on the public website without a frontend build.
- Editing module names/topics updates the curriculum without a frontend build.
- FAQ create/edit/reorder/publish changes appear without a frontend build.
- A deployment does not erase admin changes.
- Invalid content cannot corrupt the live content file.
- Public visitors cannot read drafts or access admin write endpoints.


## Phase 2 implementation notes

The current implementation adds a runtime CMS API in `cms.ts` and mounts it under `/api`.

### Public endpoints
- `GET /api/content/programs` — returns published program documents discovered from persistent storage.
- `GET /api/content/site/settings` — returns public website settings.
- `GET /api/content/site/faqs` — returns public FAQs.

### Admin endpoints
- `POST /api/admin/login` — authenticates the configured administrator and issues an HttpOnly, SameSite=Strict session cookie.
- `POST /api/admin/logout` — invalidates the current process session.
- `GET /api/admin/me` — checks the current session.
- `GET /api/admin/content` — returns settings, FAQs and all programs including drafts.
- `PUT /api/admin/content/settings` and `PUT /api/admin/content/faqs` — validates and saves global content.
- `POST /api/admin/programs` — creates a program document.
- `PUT /api/admin/programs/:id` — updates a program document.
- `DELETE /api/admin/programs/:id` — unpublishes a program without deleting its content.

All admin mutations require a valid session and a same-origin request. Login attempts are rate-limited in process. Passwords are verified using Node.js scrypt hashes. Session signing requires a separate secret.

### Admin UI
- `/admin` — login and CMS dashboard.
- Programs can be created from a copy of the first existing program, edited as JSON, and published by setting `published: true` and removing `status: "draft"`.
- FAQs and settings are edited as JSON documents.
- This is an initial technical CMS editor, not yet a polished form-based content authoring experience. Media library and SEO editor remain later phases.

### Server configuration

Generate a password hash locally:
```bash
npm run cms:password
```

Set the generated hash and these server-only environment variables:
- `CMS_ADMIN_EMAIL`
- `CMS_ADMIN_PASSWORD_HASH`
- `CMS_SESSION_SECRET` (generate with `openssl rand -hex 32`)
- `MACROLAB_DATA_DIR` (absolute persistent path, e.g. `/var/lib/macrolab`)

Do not put these values in any `VITE_*` variable or commit real values to Git.

### Persistence and deployment

Mount `MACROLAB_DATA_DIR` as a persistent volume in Docker or preserve it outside the release directory on a VPS. The first startup seeds missing documents from `public/content`; existing runtime documents are never overwritten by seed files. Backups are written under `MACROLAB_DATA_DIR/backups`.

The session store is currently in process memory: a server restart invalidates existing admin sessions, which is safe but requires signing in again. For multiple application replicas, replace it with a shared session store before scaling horizontally.

### Remaining production gates

- Build and TypeScript checks.
- API tests for login, rate limiting, origin rejection, schema validation, backup/atomic writes, unpublished content filtering and restart persistence.
- Browser testing of `/admin` and public updates.
- Confirm Docker/VPS volume mounts and HTTPS cookie behaviour.
- Add CSRF and session integration tests and consider a shared persistent session store if deploying multiple replicas.
