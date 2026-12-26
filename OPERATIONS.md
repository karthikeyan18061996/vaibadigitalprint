# GitHub, Excel and future database storage

## Publish the code safely

The project currently has no Git repository initialized. If you already have a GitHub repository with history, clone it first and copy the project files into that clone, excluding private data, logs, exports and dependencies. Review changes before committing. Do not initialize a second history over an existing repository.

For a **new, empty** GitHub repository, create it on GitHub without adding a README, license or .gitignore. Then run these commands from this project folder in PowerShell. Replace the example URL with your repository URL.

```powershell
git init -b main
git status --short
git add .gitignore README.md OPERATIONS.md package.json package-lock.json frontend backend scripts index.html
git diff --cached --stat
git status
git commit -m "Set up VAIBA React website and quote backend"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Check the staged files before committing. The ignore rules exclude `node_modules`, build output, `backend/data`, `backend/logs`, `backend/exports`, environment files and the original photo folder and screenshot. Empty data and log placeholders are included. Keep customer data, passwords and database URLs out of GitHub, even in private repositories.

For later changes, review `git status`, stage the changed code, commit, and run `git push`. If Git reports an existing origin or a non-fast-forward push, inspect the remote and pull changes before pushing. Avoid force pushing.

## Export quotes to Excel

From the project folder run

```powershell
npm run export:excel --prefix backend
```

The workbook is saved to `backend/exports/quotes-latest.xlsx`. Open it in Excel. It includes all saved quotes, with a header row and filters. Each export replaces the previous workbook. If Excel has it open, close it before exporting. The source `backend/data/quotes.jsonl` stays unchanged. Server logs are not included.

If `VAIBA_STORAGE_DIR` is set, the exporter reads its `data/quotes.jsonl` and writes to its `exports` folder. Use the same setting for the server and scheduled task. You can also supply an absolute output filename ending in `.xlsx` after `--`.

## Schedule a daily export on Windows

1. Run the export manually once to check it works.
2. Open **Task Scheduler** and choose **Create Basic Task**.
3. Choose a daily trigger and the desired time.
4. Choose **Start a program**. Set the program to `powershell.exe` and arguments to `-NoProfile -File "C:\Users\ramya\Documents\stitch_vaiba_printing_website\scripts\export-excel.ps1"`.
5. Finish and use **Run** in Task Scheduler to verify the workbook timestamp changes.

Use an account with access to the project and storage. The computer must be on at the scheduled time. If Node is not on the task account's PATH, use its full executable path in the script. Configure the same storage environment variable for the task if you use one. Keep the workbook in a private location and back up the source data separately.

## Move to a database later

Yes. PostgreSQL is one option for a hosted site. The backend can connect using a private connection string in an environment variable such as `DATABASE_URL`. Create a quotes table with a unique quote ID and timestamp, change the quote endpoint to insert validated records using parameterized queries, then import the existing JSONL records using their IDs to avoid duplicates. Verify record counts before switching over. The export can then read from the database. Configure restricted access, encrypted connections and backups with your hosting provider.

For now, the server writes to local disk. A deployed server needs persistent storage for those files. A database can provide durable shared storage across multiple server instances. Keep operational logs separate from customer records.
