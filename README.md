# belajar.iluvsabah.com

Laman belajar sambil main untuk murid sekolah (KSSM). Laman statik: tiada build, tiada server.

## Struktur
- `index.html`: halaman utama, pilih Tingkatan 1 hingga 5
- `t1/index.html`: senarai subjek Tingkatan 1
- `t1/sains/index.html`: Sains T1 Quest (9 bab: Kad Ilmu, Padankan, Susun, Kuiz, Cabaran Bos)
- `t1/sains/ujian/index.html`: Ujian diagnostik Sains T1, 30 soalan
- `manifest.webmanifest` + ikon: boleh "Add to Home Screen"

## Tambah kandungan
- Subjek baharu: cipta `t1/<subjek>/index.html`, kemudian isi laluannya dalam senarai `S` di `t1/index.html`
- Tingkatan baharu: cipta `t2/index.html` (salin `t1/index.html`), kemudian isi laluan `/t2/` dalam senarai `F` di `index.html`

## Hosting
Vercel atau Cloudflare Pages, sambung terus ke repo ini. Tiada arahan build; output directory ialah root.
