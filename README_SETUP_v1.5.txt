CSM ACADEMY v1.5.0 — INSTALLATION

A. GITHUB PAGES
1. Extract this ZIP.
2. Open the extracted folder.
3. Upload these items to the ROOT of https://github.com/dredexplorer/csa-academy (replace existing files):
   - index.html
   - sw.js
   - manifest.webmanifest
   - icons/ (the whole folder)
4. Commit with message: Release CSM Academy v1.5.0 - Portfolio Gallery & Smart Thumbnails
5. Wait for GitHub Pages to publish, then open the app and hard refresh (Ctrl+F5). If installed as PWA, close/reopen it after service worker update.

B. GOOGLE APPS SCRIPT (REQUIRED FOR THUMBNAIL FILES)
1. Open the existing Apps Script project that already contains CSM_Academy.gs.
2. Replace its code with the included GoogleAppsScript_Code.gs and save.
3. Do NOT change or delete Script Property CSM_UPLOAD_TOKEN.
4. Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
5. Keep Execute as: Me and Who has access: Anyone.
6. Keep using the existing /exec URL in CSM Academy settings. If Apps Script gives a different URL, update the app settings.

C. QA
1. Upload a small private JPG. Confirm original and *_thumbnail.jpg are in 02_BUKTI_LATIHAN and both are Restricted.
2. Upload a small public JPG. Confirm original and thumbnail are in 03_PORTOFOLIO and both are Anyone with the link / Viewer.
3. Upload a short MP4 under 15 MB. Confirm thumbnail frame appears.
4. Test the private thumbnail while signed in to the Google account that owns the Drive. A generic icon is shown if Drive blocks inline thumbnail access; the original file link remains available.

SECURITY
- Never share the token or commit it to GitHub.
- Do not upload sensitive footage to the public portfolio.
- This bridge remains a single-owner personal MVP and retains the 15 MB original file limit.
