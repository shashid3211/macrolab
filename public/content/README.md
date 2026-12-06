# MacroLab Advanced Programs content

Runtime-editable public content:
- programs/ai-cloud-devops.json
- programs/ai-cloud-data.json
- programs/gen-agentic-ai.json
- site/settings.json

## Edit after deployment without rebuilding

Vite copies `public/content/` into `dist/content/` during build. On the deployed server, edit the corresponding files under the deployed application's `dist/content/` directory (not the source directory). Preserve valid JSON and existing field names.

The browser fetches content with `cache: no-store`; the Express production server also sends no-cache headers for `/content`. If a CDN or reverse proxy caches static files independently, bypass its cache for `/content/*`.

Back up each JSON file before editing live content.
