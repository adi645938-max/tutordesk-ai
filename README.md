# TutorDesk AI — GitHub Pages MVP

A responsive static web app for tutor workflows: student profiles, test recording, topic-level performance, evidence-based rule insights, and printable progress reports.

## Publish on GitHub Pages
1. Download and unzip this project.
2. Create a GitHub repository (for example `tutordesk-ai`).
3. Upload the **contents** of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
4. Commit to the `main` branch.
5. Open **Settings → Pages**.
6. Under Build and deployment, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
7. Wait for deployment. URL: `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Included
- Dashboard and overview metrics
- Add/edit/delete/search students
- Record tests with validation
- Topic-level performance averages and weak-topic identification
- Assessment history
- Rule-based teaching insights (not live Gemini)
- Printable student reports (Print → Save as PDF)
- Workspace settings
- JSON backup export and restore
- Responsive layout
- Browser localStorage persistence

## Important limitations
This is a functional **static frontend MVP**. Data stays in localStorage in the current browser and is not synced to other devices. There is no authentication, hosted database, multi-user access, or live Gemini API integration. Do not store sensitive/confidential student data in this prototype. Export JSON backups regularly.

For a production SaaS, add Supabase Auth + PostgreSQL + Row Level Security and call Gemini through a secure server-side endpoint. Never put a private API key in `app.js` or a public GitHub repository. Implement appropriate consent, data retention, and deletion controls before handling children's educational data.

## Files
- `index.html` — GitHub Pages entry point
- `styles.css` — responsive UI
- `app.js` — app logic and local storage
- `assets/favicon.svg` — app icon

Local preview: run `python -m http.server 8000` in this folder and open `http://localhost:8000`.
