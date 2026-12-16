CSM ACADEMY — PWA v1.2

Isi paket:
- index.html: aplikasi CSM Academy
- manifest.webmanifest: metadata instalasi
- sw.js: cache app shell untuk akses offline
- icons/: ikon aplikasi

CARA MENJALANKAN:
1. Ekstrak ZIP ke satu folder.
2. Upload seluruh isi folder ke hosting HTTPS (misalnya GitHub Pages atau hosting sendiri).
3. Buka URL HTTPS di Chrome Android.
4. Pilih menu browser > "Install app" atau "Tambahkan ke layar utama".

PENTING:
- PWA/service worker tidak aktif jika hanya membuka index.html melalui file://.
- Untuk install dan offline, situs perlu disajikan melalui HTTPS atau localhost.
- Progres modul tetap disimpan lokal di browser (localStorage). Paket ini belum menyinkronkan progres antarperangkat.
- Backup/restore JSON yang sudah ada tetap tersedia untuk memindahkan progres manual.


Update v1.2: perbaikan layout mobile, mengurangi horizontal overflow, kartu menjadi satu kolom di layar kecil, navigasi dapat digeser horizontal.
