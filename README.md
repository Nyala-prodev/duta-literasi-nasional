# Duta Literasi Nasional

Situs etalase untuk guru dan siswa Duta Literasi Nasional, program dari Nyalanesia. Dibuat dengan [Astro](https://astro.build) dan menghasilkan halaman statis, tanpa server atau basis data.

## Menjalankan di komputer

Perlu Node.js 22.12 atau lebih baru.

```sh
npm install
npm run dev      # buka http://localhost:4321
npm run check    # periksa tipe dan galat
npm run build    # hasilnya di folder dist/
npm run preview  # lihat hasil build
```

## Halaman

| Alamat | Berkas | Isi |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Beranda |
| `/duta-literasi-siswa/` | `src/pages/duta-literasi-siswa.astro` | Detail program siswa |
| `/duta-literasi-guru/` | `src/pages/duta-literasi-guru.astro` | Detail program guru |
| `/karya/` | `src/pages/karya.astro` | Katalog buku |
| `/profil/` | `src/pages/profil/index.astro` | Semua Duta, pencarian, dan saringan |
| `/profil/<id>/` | `src/pages/profil/[id].astro` | Profil setiap Duta, dibuat otomatis dari data |

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Data Duta | `src/data/duta.json` |
| Data buku | `src/data/buku.json` |
| Penjelasan program, tahapan, tanya jawab | `src/data/program.ts` |
| Nama situs, menu, Duta dan buku pilihan di Beranda | `src/data/situs.ts` |
| Warna dan gaya umum | `src/styles/global.css` |

Aturan setiap kolom data ada di `src/content.config.ts`. Kalau ada data yang salah, `npm run build` berhenti dan menyebutkan kolomnya.

### Menambah Duta

1. Simpan foto di `src/assets/foto/`. Pakai foto tegak, lebar minimal 800 piksel, wajah di bagian atas tengah, latar biru atau oranye selang-seling.
2. Tambahkan satu data di `src/data/duta.json`. Contoh yang lengkap: `khairin-adhwa`. Contoh yang singkat: `habib-bulloh`.
3. Tulis `id` dengan huruf kecil dan tanda hubung. `id` menjadi alamat profilnya.

Bagian profil yang datanya kosong tidak ditampilkan. Urutan di situs mengikuti urutan di berkas.

### Menambah buku

Tambahkan satu data di `src/data/buku.json` dan isi `penulis` dengan `id` Duta. Naskah lengkapnya disimpan di `src/data/naskah/<id karya>.txt`: baris kosong memisahkan bait atau paragraf. Begitu berkasnya ada, halaman `/karya/<id>/` dan tombol "Baca lengkap" muncul sendiri. Tombol "Baca buku" muncul kalau `berkas` diisi dengan alamat PDF atau tautan buku.

## Gerak dan transisi

| Yang diatur | Berkas |
| --- | --- |
| Korsel foto: geser, pegas, gerak otomatis | `src/lib/korsel.ts` |
| Letak dan ukuran kartu korsel | `src/lib/korsel-posisi.ts` |
| Elemen mana yang bergerak saat digulir | `src/lib/gerak.ts` |
| Bentuk gerak, transisi antarbagian, pindah halaman | `src/styles/global.css` |

Warna latar tiap bagian memakai `data-nuansa="biru"`, `"oranye"`, atau `"ungu"` di tag `<section>`. Untuk pengunjung yang mengaktifkan pengurangan gerak di perangkatnya, semua gerak otomatis dimatikan dan korsel tetap bisa digeser.

## Identitas visual

Mengikuti dokumen "Identitas Visual Duta Literasi Nasional". Biru `#312299`, jingga `#EF9E0F`, biru gelap `#10277C` untuk latar, huruf Roboto. Logo resmi ada di `src/assets/merek/`. Halaman Siswa dan Guru otomatis memakai logo versinya sendiri lewat `Logo.astro`.

## Jadwal pelatihan

Tambahkan kelas di `src/data/pelatihan.ts` dan posternya di `src/assets/poster/`. Status "Akan datang" atau "Sudah berlangsung" berganti sendiri menurut tanggal.

## Izin dan data siswa

- Duta hanya tampil kalau `izinPublikasi` bernilai `true`. Isi `true` setelah ada persetujuan tertulis. Untuk siswa, persetujuan dari orang tua atau wali.
- Instagram dan email hanya boleh diisi untuk guru. Build gagal kalau kolom itu diisi untuk siswa. Kontak siswa diarahkan ke Nyalanesia.
- Jangan menyimpan foto atau data yang belum mendapat izin di repositori ini, karena riwayat Git tetap menyimpannya walaupun berkasnya sudah dihapus.

## Sebelum situs diterbitkan

Data 18 Duta siswa sudah asli, diambil dari formulir perkenalan November 2026. Cerita mereka dirapikan tanpa mengubah maksudnya. Data contoh dari tahap desain masih ada di `duta.json` dan `buku.json` dengan tanda `"contoh": true`, dan tidak ditampilkan.

- [ ] Minta foto yang lebih tajam untuk Habib Bulloh, Rafael Adonai Mewo, dan Aldira Putri Fiandra
- [ ] Tujuh buku (FL Balikpapan dan FL Batang Hari) belum ada di Nyalagaleri. Kalau sudah terbit, isi `antologi.tautan` di `buku.json`
- [ ] Lengkapi logo sekolah Khairin (SMAN 1 Batanghari), Kimberly (SMAN 1 Siak Kecil), dan Tiardina (Universitas Graha Karya). Simpan di `src/assets/logo/`, lalu isi `logoSekolah` di `duta.json`
- [ ] Tambahkan data Duta guru
- [ ] Pastikan judul cerpen nasional Tiardina
- [ ] Ubah `tampilDiPencarian` menjadi `true` dan kosongkan `catatan` di `situs.ts`

## Menerbitkan

Setiap perubahan di cabang `main` diterbitkan otomatis ke GitHub Pages lewat `.github/workflows/terbitkan.yml`. Sumber Pages harus diatur ke **GitHub Actions** di Settings > Pages. Alamatnya: https://nyala-prodev.github.io/duta-literasi-nasional/

Untuk hosting lain, unggah isi `dist/`. Dua pengaturan lewat environment variable:

- `SITE_URL`: alamat situs, misalnya `https://contoh.id`
- `BASE_PATH`: diisi kalau situs berada di subfolder, misalnya `/duta-literasi-nasional`
