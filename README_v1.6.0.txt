CSM Academy PWA v1.6.0 — Storage Intelligence

IMPORTANT: This release requires BOTH GitHub Pages and Apps Script updates.

A. GitHub Pages
1. Extract this ZIP.
2. Upload/replace index.html, sw.js, manifest.webmanifest, and icons/ at the ROOT of https://github.com/dredexplorer/csa-academy
3. Commit message: Release CSM Academy v1.6.0 - Drive Storage Intelligence
4. Wait for Pages deployment, then hard refresh (Ctrl+F5).

B. Google Apps Script
1. Open the existing CSM_Academy Apps Script project.
2. Replace the existing .gs code with GoogleAppsScript_Code.gs from this ZIP.
3. Save. Keep Script Property CSM_UPLOAD_TOKEN unchanged.
4. Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
5. Keep Execute as: Me; Who has access: Anyone. Keep the same deployment if possible, so the /exec URL remains unchanged.
6. If Google requests authorization again, approve Drive access.

C. Verify
1. Open CSM Academy > Portofolio.
2. The Google Drive Storage card should show Used, Total quota, and Available.
3. Click Perbarui kapasitas to refresh.
4. Confirm the upload bridge still accepts a small private test file.

IMPORTANT LIMITATIONS
- Current upload transport remains 15 MB per file. Do not increase this number yet.
- Storage figures represent DriveApp-reported Drive usage and the storage limit. This is account-level Drive usage, not only the CSM_ACADEMY folder. Gmail and Google Photos can share the same Google storage pool, so the displayed remaining amount is a Drive-only estimate and may overstate the account-wide free space.
- Gmail/Google Photos may also consume the account's shared Google storage.
- This release does not implement video compression, chunked/resumable upload, or cloud synchronization of PWA progress.
- The quota check is a snapshot; Google storage figures may take time to reflect recent changes.

Release proof: commit SHA and live deployment are not verified until the user commits and the hosted app is checked.
