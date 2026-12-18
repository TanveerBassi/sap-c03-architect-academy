# SAP-C03 Architect Academy
A React/Vite static learning application for the current Solutions Architect Professional SAP-C03 exam.

## Run locally
`npm install` then `npm run dev`. Use `npm run build` to compile the site into dist. Use `python scripts/validate.py` to validate the service and skill inventories, authored scenario records, and related service links.

All learning content is stored in src. No AWS infrastructure, backend, account credentials or paid APIs are required. Progress is browser-local and exportable/importable from Settings.

The two supplied PDFs informed src/extracted.json. Original PDFs are intentionally not copied into the repository. The extraction script can be rerun with the two original files (PyMuPDF and pdftotext required).

## Install and run on your computer

Requirements: a current Node.js LTS release (Node.js 22 or later is recommended), npm, and Git.

Open a terminal in this folder and run:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). Press Ctrl+C to stop the development server.

To run a production build:

```bash
npm run build
npm run preview
```

Open the URL printed by Vite (usually http://localhost:4173). The build is in `dist/`.

## Push to your own GitHub repository

Create an empty GitHub repository called `sap-c03-architect-academy`. A **private repository** is recommended because the study content was adapted from supplied materials. Do not initialize the new remote with a README or license if following the commands below.

From this extracted project folder:

```bash
git init
git add .
git commit -m "Initial SAP-C03 Architect Academy"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sap-c03-architect-academy.git
git push -u origin main
```

Replace YOUR_USERNAME with your GitHub username. Authenticate through GitHub's supported credential flow (for example, GitHub CLI or Git Credential Manager). Never store access tokens in source files.

For later changes:

```bash
git add .
git commit -m "Update study platform"
git push
```

On another computer, clone your repository, enter the project directory, install dependencies with `npm ci`, and run `npm run dev`.

## Study progress

Progress is saved in browser localStorage per website origin. The hosted site's progress does not automatically appear on localhost. Use Settings > Export progress on the hosted site, then Settings > Import progress on your local copy.

## Portable package

This export intentionally excludes the hosted Site deployment manifest, original Git history, node_modules, built dist, credentials, and the uploaded PDF originals. The extracted study data and source code are included. The project is ready to initialize in a fresh Git repository. The original PDFs are required only if you elect to rerun the optional content extraction script.
