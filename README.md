# tingkatan1.iluvsabah.com

Laman belajar sambil main untuk subjek Tingkatan 1 (KSSM). Laman statik: tiada build, tiada server.

## Struktur
- `index.html`: halaman utama, senarai semua subjek
- `sains/index.html`: Sains T1 Quest (9 bab: Kad Ilmu, Padankan, Susun, Kuiz, Cabaran Bos)
- `sains/ujian/index.html`: Ujian diagnostik Sains 30 soalan
- `manifest.webmanifest` + ikon: boleh "Add to Home Screen"

## Tambah subjek baharu
1. Cipta folder, contohnya `matematik/index.html`
2. Dalam `index.html` utama, isi laluan (contoh `/matematik/`) pada baris subjek tersebut dalam senarai `S`

## Hosting
Vercel atau Cloudflare Pages, sambung terus ke repo ini. Tiada arahan build; output directory ialah root (`/`).
