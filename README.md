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
