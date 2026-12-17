import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const duta = defineCollection({
  loader: file('src/data/duta.json'),
  schema: z
    .object({
      nama: z.string(),
      /** Diisi kalau nama panggilannya bukan kata pertama dari nama */
      panggilan: z.string().optional(),
      kelompok: z.enum(['siswa', 'guru']),
      jenjang: z.enum(['SD', 'SMP', 'SMA', 'PT']).optional(),
      /** Kelas atau bidang yang dipilih, boleh lebih dari satu */
      bidang: z.array(z.string()).min(1),
      sekolah: z.string(),
      /** Nama berkas di src/assets/logo. Kalau kosong, ikon sekolah yang tampil. */
      logoSekolah: z.string().optional(),
      daerah: z.string(),
      angkatan: z.number(),
      /** Nama berkas di src/assets/foto. Awalan "sementara-" berarti ilustrasi, belum foto asli. */
      foto: z.string(),
      /** Foto mendatar untuk kartu besar di Beranda */
      fotoLebar: z.string().optional(),
      /** Foto dengan warna latar lain untuk dua kartu di bawah kartu besar di Beranda */
      fotoKartu: z.string().optional(),
      prestasiUtama: z.object({ gelar: z.string(), lomba: z.string(), acara: z.string() }),
      /** Duta hanya tampil di situs kalau nilainya true. Untuk siswa, izinnya dari orang tua atau wali. */
      izinPublikasi: z.boolean(),
      /** true = data karangan untuk desain */
      contoh: z.boolean().default(false),

      // Bagian di bawah ini boleh kosong. Bagian yang kosong tidak muncul di halaman profil.
      kutipan: z.string().optional(),
      kalimatPembuka: z.string().optional(),
      /** Potongan dari kalimatPembuka yang diberi warna */
      sorot: z.string().optional(),
      catatan: z.string().optional(),
      ringkasan: z.string().optional(),
      mengajarSejak: z.number().optional(),
      cerita: z.array(z.string()).default([]),
      prestasiLain: z
        .array(z.object({ gelar: z.string(), lomba: z.string(), keterangan: z.string() }))
        .default([]),
      perjalanan: z
        .array(z.object({ tahun: z.number(), judul: z.string(), keterangan: z.string() }))
        .default([]),
      pelatihan: z.array(z.string()).default([]),
      testimoni: z.array(z.object({ kutipan: z.string(), dari: z.string() })).default([]),
      instagram: z.string().optional(),
      email: z.string().optional(),
    })
    .refine((d) => d.kelompok === 'guru' || d.jenjang, { message: 'Siswa wajib punya jenjang.' })
    .refine((d) => d.kelompok === 'guru' || (!d.instagram && !d.email), {
      message: 'Kontak pribadi siswa tidak boleh ditampilkan. Hapus instagram dan email.',
    }),
});

const buku = defineCollection({
  loader: file('src/data/buku.json'),
  schema: z.object({
    judul: z.string(),
    penulis: reference('duta'),
    jenis: z.string(),
    kategori: z.enum(['Puisi', 'Cerita', 'Esai dan artikel', 'Praktik baik']),
    ringkasan: z.string().optional(),
    pertanyaan: z.string().optional(),
    /** Penghargaan yang diraih karya ini */
    prestasi: z.string().optional(),
    /** Buku terbitan sekolah penulisnya. Kalau diisi, sampul asli buku ini yang tampil. */
    antologi: z.object({ judul: z.string(), keterangan: z.string(), gambar: z.string(), tautan: z.string().optional() }).optional(),
    sampul: z.object({
      /** Nama berkas di src/assets/objek */
      objek: z.string(),
      latar: z.enum([
        'oranye-terang', 'biru-terang', 'ungu-terang', 'biru-gelap', 'ungu-gelap',
        'biru', 'navy', 'oranye', 'biru-muda',
      ]),
      teks: z.enum(['terang', 'gelap']),
      letakJudul: z.enum(['atas', 'bawah']),
    }),
    cuplikan: z.array(z.string()).optional(),
    langkah: z.array(z.string()).optional(),
    /** Tautan PDF atau halaman baca. Kalau diisi, tombol "Baca buku" muncul. */
    berkas: z.string().optional(),
    contoh: z.boolean().default(false),
  }),
});

export const collections = { duta, buku };
