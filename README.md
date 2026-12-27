# VAIBA Digital Printing & Sign

For GitHub publishing, Excel exports, Windows scheduling and future database migration, see [OPERATIONS.md](OPERATIONS.md).

For Vercel deployment and persistent PostgreSQL quotes, see [VERCEL-SETUP.md](VERCEL-SETUP.md).

The React website is in `frontend/`. On Windows, double-click `Start-VAIBA.cmd` to start the site and open it in your browser. Keep the terminal window open. The root `index.html` contains local startup instructions.

## Run locally

Install Node.js 20.19+ or 22.12+ and npm. From the project folder, run

```sh
npm run install:all
npm run dev
```

Open http://127.0.0.1:5173. The development server forwards quote requests to the backend on port 3001.

For a production build, run

```sh
npm run build
npm start
```

Open http://127.0.0.1:3001. Set `PORT` and `HOST` to change the backend listening address. For hosting, configure HTTPS and persistent writable storage. `VAIBA_STORAGE_DIR` can point to a separate private directory.

## Project layout

- `frontend/index.html` is the React entry page.
- `frontend/src/components/` contains the header, hero, catalog, about, quote, contact and footer sections.
- `frontend/src/data/` contains service details and quote options.
- `frontend/src/styles/site.css` contains global styles and animations. Tailwind settings are in `frontend/tailwind.config.cjs`.
- `frontend/public/images/` contains optimized site photos and illustrations.
- `backend/src/server.js` serves the built site and handles quote requests.
- `backend/data/quotes.jsonl` is created on the first successful submission. It contains customer contact details. Restrict access and arrange backups and retention.
- `backend/logs/server.log` is created when a quote is saved. It records event IDs and timestamps without customer details.

The quote form saves requests locally and offers WhatsApp and email links for direct notification. It does not automatically send email or WhatsApp messages. Verify the contact details in the components and `quoteOptions.js` before deployment.

Run checks with `npm test --prefix frontend` and `npm test --prefix backend`.

Export quotes with `npm run export:excel --prefix backend`. Open `backend/exports/quotes-latest.xlsx` afterward. Close the workbook before exporting again.

The `images/` folder contains the original high-resolution photos kept locally for reference. The website uses the optimized images in `frontend/public/images/`. Backend data, logs and exports are private local files excluded from Git.
