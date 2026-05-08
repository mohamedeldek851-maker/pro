# Portfolio Deployment with GitHub Pages

This repository contains a static HTML/CSS/JS portfolio website.

## Deployment

- The site is served from the repository root using `index.html`.
- GitHub Pages must use the `main` branch and the root folder as source.
- An empty `.nojekyll` file is included so GitHub Pages serves the site as a static root site.

## Files

- `index.html` — main homepage
- `style.css` — styling for the portfolio
- `script.js` — interactive behavior and theme toggle
- `pro.png`, `Prpject.png` — portfolio images

## Auto-deploy Workflow

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.
It publishes the repository root to GitHub Pages automatically on every push to `main`.

## Notes

If your GitHub Pages site is not updating, verify:
1. The repository branch is `main`.
2. Pages source is set to `main` / `root` in Settings > Pages.
3. `index.html` exists at the repository root.
4. `.nojekyll` exists to disable Jekyll processing.
