# Ahkam Al-Tajweed

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` enables GitHub Pages and
builds/deploys the site when changes are pushed to `main`, or when started
manually from the Actions tab. If GitHub does not allow the workflow to enable
Pages, set the source to **GitHub Actions** under **Settings → Pages**, then
rerun the workflow.

1. Push this project to the repository.
2. Push to `main`, or start **Deploy to GitHub Pages** in the **Actions** tab.
3. After the deployment succeeds, the site will be available at
   `https://euommy.github.io/Ahkamaltajweed/`.

The Vite build automatically uses the correct path for either repository type,
and the workflow publishes a `404.html` fallback for client-side routes.

## Running locally

Install Node.js, then run:

```sh
npm ci
npm run dev
```
