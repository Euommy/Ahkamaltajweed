# Ahkam Al-Tajweed

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site
when changes are pushed to `main`, or when started manually from the Actions
tab.

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages** and set the source to
   **GitHub Actions**.
3. Push to `main`, or start **Deploy to GitHub Pages** in the **Actions** tab.
4. After the deployment succeeds, the site will be available at
   `https://euommy.github.io/Ahkamaltajweed/`.

The Vite build automatically uses the correct path for either repository type,
and the workflow publishes a `404.html` fallback for client-side routes.

## Running locally

Install Node.js, then run:

```sh
npm ci
npm run dev
```
