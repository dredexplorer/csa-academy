CSM Academy PWA v1.5.1

GitHub update:
1. Extract this ZIP.
2. Upload/replace index.html, sw.js, manifest.webmanifest, and the icons/ folder at the ROOT of https://github.com/dredexplorer/csa-academy
3. Commit message: Release CSM Academy v1.5.1 - Progress Overlay + Random Video Thumbnail
4. Wait for GitHub Pages deployment.
5. Open the Pages URL and hard-refresh (Ctrl+F5). If installed as PWA, close and reopen after service worker update.

Google Apps Script:
- No Apps Script source change is required for v1.5.1. Existing v1.5.0 upload bridge already creates and stores thumbnail files with matching visibility.
- The screenshot shows a thumbnail file was created in Drive, so the bridge has created the file. The problem was the sampled frame being blank/white.
- If Apps Script editor shows "Perubahan belum disimpan", do not deploy until you either save intended changes or discard unintended edits. v1.5.1 does not require a new deployment.

QA after install:
- Upload a short video under 15 MB with a visible scene after the opening.
- Confirm centered progress overlay appears during processing.
- Confirm thumbnail shows a random useful frame, not the opening white frame.
- Confirm private/public access remains correct.
