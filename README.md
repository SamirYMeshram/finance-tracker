# LiquidLedger Pro - No Database Edition

LiquidLedger Pro is a premium personal finance web app built with plain HTML, CSS, and JavaScript. This version uses a calm universe glass interface, separate HTML/CSS/JS files for each major page, local JSON storage, encrypted backup export/import, and optional Google Drive backup hooks.

## What changed in this upgraded build

- Multi-page architecture: each major screen has its own HTML, CSS, and JavaScript file.
- Shared transparent universe design system: all pages use one calm background and one glass component language.
- Less color noise: the UI uses mostly transparent glass, white, grey, and soft cosmic highlights.
- More professional structure: core managers, repositories, analytics engine, crypto manager, backup manager, Drive managers, and page controllers.
- No database: everything is browser localStorage plus JSON backup files.
- Offline first: the app opens, reads, writes, and calculates locally.
- User controlled sync: Off, Manual only, Daily, Weekly, Monthly.
- Backup modes: private app backup or visible LiquidLedger Backups folder.
- Encrypted backup export: AES-GCM through Web Crypto API.
- Pure JavaScript ZIP generation: creates uncompressed LiquidLedger ZIP backups without a database.

## How to run

Because this app uses a service worker and Google Identity scripts, run it from a local server instead of opening files directly.

```bash
cd liquidledger_pro
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## Google Drive setup

Open `js/core/constants.js` and replace:

```js
PASTE_YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID_HERE
```

with your Google OAuth Web Client ID.

The app requests Drive app data and Drive file scopes. The UI will still work fully without Drive configured. Local export/import works without Google.

## Project structure

```text
liquidledger_pro/
|-- index.html
|-- transactions.html
|-- wallets.html
|-- budgets.html
|-- goals.html
|-- bills.html
|-- subscriptions.html
|-- analytics.html
|-- reports.html
|-- backup-sync.html
|-- profile.html
|-- settings.html
|-- css/
|   |-- shared/
|   |-- pages/
|-- js/
|   |-- core/
|   |-- pages/
|-- assets/
|-- manifest.webmanifest
|-- sw.js
```

## Storage model

LiquidLedger stores each feature as a local JSON collection:

- user_profile
- wallets
- transactions
- categories
- budgets
- goals
- bills
- subscriptions
- sync_metadata
- pending_operations
- conflict_log

Backups are generated from those collections into a ZIP structure:

```text
manifest.json
data/*.json
sync/*.json
reports/local_summary.json
```

## Notes

This is a static frontend app. It is designed as a serious HTML/CSS/JS foundation, not a backend product. Browser localStorage has quota limits, so very large receipt image storage should eventually move to IndexedDB or the File System Access API in a future upgrade.
