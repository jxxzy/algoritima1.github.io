# Belajar Algoritma — Algoritma dan Struktur Data I

Situs pembelajaran statis berbahasa Indonesia untuk materi Bab 1–7. Sumber materi, halaman, gaya, dan logika situs dipisahkan; `scripts/build.mjs` menghasilkan situs multi-page siap deploy ke GitHub Pages.

## Halaman dan fitur

- Beranda dengan peta belajar, progres, timer fokus, dan materi tersimpan.
- Materi Bab 1–7 pada halaman masing-masing, termasuk operator, percabangan, perulangan, fungsi, dan pembulatan ongkir.
- Kode Python lengkap untuk tugas-tugas buku, disertai panduan variabel, parameter, dan fungsi.
- Laboratorium interaktif, visualizer algoritma, evaluasi tiap bab, dan referensi cepat.
- Pencarian lintas bab (`Ctrl+K` atau `/`), mode fokus, panduan pintasan (`?`), mode gelap, dan bookmark persisten.
- Kontrol ukuran teks tersimpan, tombol kembali ke atas, layout responsif, navigasi keyboard, dan indikator fokus.
- 13 elemen bergerak berulang di beranda (chip, cahaya, jendela kode, avatar, indikator, dan ikon) serta animasi tambahan pada kuis dan timer; semuanya menghormati preferensi reduced motion.
- PWA untuk akses offline setelah halaman pertama dimuat, termasuk kode Python.
- Penulis situs: **Mr.4Nony Alias Josua**.

## Struktur sumber

```text
content/
  chapters/       Materi terpisah Bab 1–7
  home/           Fragmen dashboard
  lab/            Konten laboratorium
  reference/      Konten referensi
  shared/         Navigasi, footer, dan materi kode tugas
scripts/
  build.mjs       Membuat halaman multi-page, aset minifikasi/hash, indeks cari, dan PWA
app.js            Interaksi lintas halaman
styles.css        Gaya situs
Bab 1/ sampai Bab 7/
                  Program Python dan tes tugas
dist/             Hasil build (dibuat otomatis, tidak disimpan di Git)
```

`index.html` di root hanya menjadi pintu masuk dokumentasi sumber. Situs yang dihasilkan mempunyai halaman terpisah di `dist/index.html`, `dist/bab-1/` hingga `dist/bab-7/`, `dist/lab/`, dan `dist/referensi/`.

## Build dan uji lokal

Persyaratan: Node.js 22+ dan Python 3 untuk menjalankan tes program.

```powershell
npm ci
npm run build
python -m http.server 8000 --directory dist
```

Buka `http://localhost:8000`. Jalankan tes program per bab:

```powershell
python -B -m unittest discover -s 'Bab 1' -v
python -B -m unittest discover -s 'Bab 2' -v
python -B -m unittest discover -s 'Bab 3' -v
python -B -m unittest discover -s 'Bab 4' -v
python -B -m unittest discover -s 'Bab 5' -v
python -B -m unittest discover -s 'Bab 6' -v
python -B -m unittest discover -s 'Bab 7' -v
```

## Deploy ke GitHub Pages

Workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) memasang dependensi, membangun `dist/`, lalu mengirim hasilnya ke GitHub Pages setiap ada push ke `main`.

1. Pada repository GitHub, buka **Settings → Pages** dan pilih **GitHub Actions** sebagai sumber deployment.
2. Push perubahan ke branch `main`.
3. Periksa **Actions → Deploy learning site to GitHub Pages** dan tunggu sampai langkah deploy berhasil.
4. URL aktif ditampilkan pada hasil workflow atau **Settings → Pages**. Untuk repository ini biasanya `https://jxxzy.github.io/algoritima1.github.io/`.

GitHub Pages mengelola header cache server. Build memberi nama hash pada CSS/JavaScript dan menggunakan service worker untuk cache versi aset serta materi offline; konfigurasi ini tidak mengubah TTL header yang ditetapkan GitHub Pages.

## Upgrade Algorithm Academy

Python Studio menjalankan Python melalui Pyodide 0.27.7 di Web Worker disposable, dengan input per baris, stop, batas 10 detik eksekusi setelah runtime tersedia, serta batas output. Runtime CDN membutuhkan koneksi internet; ini bukan sandbox keamanan untuk kode tidak tepercaya. Study Tools menyimpan catatan, target, sesi, streak, flashcard, dan backup di browser. Lab dinamis memiliki bubble sort, trace table, percabangan, dan faktorial. ZIP praktikum dibuat oleh `python scripts/package-practicals.py` setelah build. Jalankan `python scripts/check-site.py` untuk validasi hasil build. GitHub Actions menjalankan tes Python dan validasi build sebelum deploy. Versi upgrade belum merupakan sertifikasi Stable sampai pengujian browser lengkap selesai.

Assessment Center menyediakan 210 variasi latihan numerik (30 per bab), latihan acak dan simulasi UTS/UAS dengan feedback serta riwayat lokal. Progres kini mencakup seluruh 27 artikel. Browser smoke menggunakan Chromium dan menguji rute, pemuatan solusi, simulator, penyimpanan, ujian, offline, serta mobile. Ini bukan ujian resmi atau sertifikasi penguasaan materi.

### Responsive workspace

Mobile (320–767 px) menggunakan navigasi bawah dan drawer; tablet (768–1099 px) menggunakan drawer dan grid adaptif; desktop (1100 px ke atas) menggunakan sidebar vertikal tetap; desktop lebar (1500 px ke atas) memiliki daftar isi samping. Browser smoke memeriksa sembilan ukuran viewport dan empat jenis halaman untuk overflow horizontal. Pengujian ini menilai layout Chromium, bukan seluruh perangkat fisik.

## Development and release

See [developer guide](docs/DEVELOPMENT.md), [learning guide](docs/LEARNING.md), [release checklist](docs/RELEASE-CHECKLIST.md), [changelog](CHANGELOG.md), [privacy](PRIVACY.md) and [security](SECURITY.md). The release checklist distinguishes implementation from verification; Stable is not claimed until every mandatory gate is evidenced.

### Advanced learning tools
Explicit branch links, custom numeric decision tree, AST-checked formatter, bounded Python variable trace, three heuristic difficulty levels, skill-level attempt history, local self-study SVG certificate, PDF catalog and local PDF opening, and persistent navigation language preference. English coverage is partial; original PDF distribution requires permission.
