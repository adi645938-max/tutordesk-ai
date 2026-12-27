# TutorDesk AI — Firebase-connected MVP

TutorDesk AI is a static HTML/CSS/JavaScript tutor workspace with Firebase Authentication added. The existing student-management workflows remain in place and continue to use browser `localStorage` until the separate Firestore migration phase is implemented.

## Current capabilities
- Firebase Email/Password sign-in and sign-out
- Password-reset email flow
- No public sign-up form; accounts are created by an administrator in Firebase Authentication
- Existing dashboard, student profiles, assessments, topic-level performance, rule-based insights, reports, and JSON backup/restore
- Existing localStorage data is not automatically uploaded or modified by the authentication integration

## Firebase project
The web app is configured for Firebase project `neural-chat-b7efe`. The Firebase web config is in `firebase-config.js`. Firebase web API keys are project identifiers, not service-account secrets; protect data through Authentication, Firestore Security Rules, and App Check. Never commit service-account JSON, private keys, or privileged server credentials.

## Firebase setup required
1. In Firebase Authentication, enable Email/Password sign-in.
2. Create the tutor account under Authentication → Users → Add user.
3. In Firebase Authentication → Settings → Authorized domains, confirm `adi645938-max.github.io` is authorized. Add the exact GitHub Pages hostname if it is missing.
4. Deploy this folder to the repository root on GitHub Pages.

## Current data and security status
- Login is enforced before the existing application JavaScript loads.
- Student records still reside in the current browser's localStorage. They are not yet stored in Firestore or synced between devices.
- Firestore integration and data migration are deliberately not enabled in this phase. Export a JSON backup from the existing browser before any future migration.
- The Firestore rules currently described in the project setup protect `/users/{uid}` paths. The next phase must implement Firestore reads/writes under the authenticated user's UID and test those rules before enabling cloud persistence.
- Do not treat hiding the frontend as authorization. All cloud data access must be enforced by Firebase Security Rules.
- Do not send children's educational records to Gemini until data handling, consent, access controls, and evidence-grounding are implemented and reviewed.

## Files
- `index.html` — app shell and auth entry point
- `styles.css` — application and login styling
- `app.js` — existing localStorage-based application logic
- `firebase-config.js` — Firebase web configuration
- `firebase-auth.js` — Firebase Authentication integration

## Local preview
Serve the folder over HTTP (ES modules do not work reliably from `file://`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.
