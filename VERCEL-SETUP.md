# Vercel setup

Use one Vercel project for the production domain. The existing `vaibadigitalprint` project is the suggested choice for `vaibadigitalprint.vercel.app`. Check its Git connection and domain before changing the other project. The `-qod3` name in the screenshot appears to be a separate project connected to the same repository.

## Build

1. In Vercel, open the chosen project, then Settings → Build and Deployment.
2. Set Root Directory to the repository root (not `frontend` or `backend`). The root `vercel.json` supplies the build and output settings. Use the Other framework preset if the dashboard asks.
3. Connect the GitHub repository and set the production branch to `main`.
4. Configure the database below, push the changes, then redeploy the latest commit.

The build copies `frontend/public/images` to the deployed site. The root-level legacy images are no longer needed.

## Persistent quotes

1. Create a PostgreSQL database, for example with Neon. In its SQL editor run `backend/sql/schema.sql`.
2. Obtain the provider's pooled TLS connection string. In Vercel → Settings → Environment Variables add `DATABASE_URL` with that value for Production. Set a separate database for Preview if needed. Never use a `VITE_` prefix for secrets.
3. Redeploy. Submit a test quote through the production site and check the database's `quotes` table.

Without `DATABASE_URL` or the table, the hosted API returns an error and the form offers WhatsApp and email. It does not claim to save the quote. The hosted API does not import old local quotes automatically.

To view records, use the database dashboard or run `SELECT * FROM quotes ORDER BY created_at DESC;` in its SQL editor. Restrict access to authorized staff. Runtime events appear in the selected Vercel project's Logs. They contain event IDs, not customer details. Local `backend/data` and `backend/logs` remain separate.

## Excel from the hosted database

For a local Excel export, securely set `DATABASE_URL` in your terminal environment or in the ignored `backend/.env.local` file. Then run

```powershell
npm run export:db --prefix backend
```

The file is written to `backend/exports/quotes-database.xlsx` (or the configured storage directory). The existing `export:excel` command exports local JSONL quotes only. Keep credentials and workbooks out of GitHub. Use provider backups for recovery.

Before public launch, configure rate limiting for `/api/quote` in Vercel and verify database access permissions. Do not delete the second project until you have checked its domains and confirmed the chosen production project works.
