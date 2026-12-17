CSM ACADEMY PWA v1.4.0 — SETUP GOOGLE DRIVE

1. Update GitHub Pages dengan mengganti index.html, sw.js, manifest.webmanifest dan folder icons/ di ROOT repository dredexplorer/csa-academy.
2. Tunggu GitHub Pages selesai deploy, lalu refresh aplikasi. Jika versi lama masih tampil, tutup PWA/tab lalu buka ulang; cache name sudah dinaikkan ke v1.4.
3. Buka menu Portofolio. Di bawah tombol Upload bukti ke Drive akan ada panel Pengaturan Google Drive.
4. Tempel Web App URL dari Apps Script (harus berakhiran /exec) dan token yang sama dengan Script Property CSM_UPLOAD_TOKEN. Klik Simpan pengaturan.
5. Uji upload satu gambar kecil dengan Visibilitas Privat. Periksa folder CSM_ACADEMY/02_BUKTI_LATIHAN di Google Drive.
6. Uji opsi publik hanya dengan file contoh non-sensitif.

KEAMANAN
- Jangan kirim token melalui chat atau screenshot.
- Jangan masukkan token ke GitHub.
- Token disimpan di localStorage browser ini; perangkat/browser lain perlu dikonfigurasi terpisah.
- Link file publik dapat dilihat siapa pun yang memilikinya.
- Bila Apps Script diubah setelah deployment, lakukan Deploy > Manage deployments > Edit > New version > Deploy.
