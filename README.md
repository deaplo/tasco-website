# Tasco Official Website

The official static website for Tasco, a Windows system-performance utility. It is built with React, TypeScript, and Vite, then deployed to GitHub Pages through GitHub Actions.

## Local development

Install Node.js 22 or newer, then run:

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Configure Tasco links and profile

Edit `src/config/site.ts`. Product name, version, release/download URLs, Discord URL, creator details, company links, email, and social URLs are centralized there. Leave URLs empty until they are real; the site hides links that have not been configured.

The contact form opens the visitor's default email application. It does not send data to a website backend or store messages.

The dashboard is an interactive illustration with sample data. No sample values are live PC telemetry. The screenshot area intentionally waits for release-ready Tasco screenshots; it does not portray fabricated UI as an actual application capture.

## GitHub Pages deployment

1. Push this repository to GitHub with the default branch named `main`.
2. In **Settings → Pages**, select **GitHub Actions** as the build and deployment source.
3. Push a commit to `main`, or run **Deploy Tasco website to GitHub Pages** from the Actions tab.
4. GitHub Pages will publish the generated `dist` directory when the workflow completes.

The Vite build uses relative asset paths so it works on both a project Pages URL and a custom domain. No backend, secret, or environment variable is required for the current static site.

## Repository contents

- `src/config/site.ts` — product, creator, link, and release data
- `src/App.tsx` and `src/styles.css` — accessible responsive site and interactions
- `.github/workflows/deploy.yml` — static build and Pages deployment
- `public/` — favicon and social preview card

## Content notes

Creator information and the contact email are included as provided in the Tasco website brief. Before making the repository public, review those details and replace any links or contact information you do not want published.

