CSM ACADEMY PWA v1.3 — GOOGLE DRIVE EVIDENCE & PORTFOLIO

CONTENTS
- index.html / manifest / sw / icons: upload to the ROOT of the existing GitHub Pages repository.
- GoogleAppsScript_Code.gs: paste into a new Google Apps Script project.

GOOGLE DRIVE BEHAVIOR
- Private evidence: stored in CSM_ACADEMY/02_BUKTI_LATIHAN and remains private.
- Selected portfolio: stored in CSM_ACADEMY/03_PORTOFOLIO and set to Anyone with the link / Viewer.
- The script creates folders automatically.
- Maximum file size: 15 MB per upload in this version.
- The app stores a link and metadata in the browser's local progress record.

SETUP
1. Go to https://script.google.com and create a new project.
2. Replace Code.gs with the contents of GoogleAppsScript_Code.gs.
3. In Project Settings > Script Properties, add:
   CSM_UPLOAD_TOKEN = a long random secret (at least 32 characters).
4. Deploy > New deployment > Web app.
   Execute as: Me
   Who has access: Anyone
5. Authorize Drive access when prompted, then copy the Web App URL ending /exec.
6. In CSM Academy > Portofolio > Pengaturan Google Drive, enter the Web App URL and the same token.
7. Save settings. Upload one small test image as PRIVATE first.
8. Verify in Drive that it appears in CSM_ACADEMY/02_BUKTI_LATIHAN and is not shared.
9. Test public sharing only with a non-sensitive sample; verify its link opens in an incognito browser.

SECURITY NOTES
- Anyone who obtains the shared upload token can upload files to your Drive through this endpoint. Keep it private and do not put it in public screenshots or commit it to GitHub.
- The endpoint does not provide per-user Google sign-in; it uses a shared secret suitable for a single-owner personal academy MVP. For multi-user production, replace this with Google OAuth / Firebase authentication and server-side authorization.
- Public portfolio files are visible to anyone who has the link. Do not upload faces, home addresses, private locations, or client footage without consent.
- The PWA's local progress and metadata remain browser-local; this v1.3 bridge uploads the actual file to Drive but does not synchronize the full learning progress across devices.
- Upload requires internet. Previously uploaded private files remain in Drive.
