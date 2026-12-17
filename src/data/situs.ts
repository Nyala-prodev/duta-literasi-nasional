export const situs = {
  nama: 'Duta Literasi Nasional',
  deskripsi: 'Program Nyalanesia untuk guru dan siswa berprestasi di bidang literasi.',
  nyalanesia: 'https://nyalanesia.id',
  /** Kalau true, Duta dan buku bertanda "contoh" ikut tampil. Hanya untuk mencoba desain. */
  tampilkanContoh: false,
  /** Ubah ke true kalau situs sudah siap ditemukan lewat mesin pencari. */
  tampilDiPencarian: false,
  /** Catatan kecil di bagian bawah situs. Kosongkan kalau semua isi sudah lengkap. */
  catatan: 'Naskah lengkap karya para Duta sedang disiapkan.',
  /** id dari duta.json. Yang pertama tampil di kartu tengah dan kartu lebar. */
  dutaPilihan: ['azzam-faiz-al-arkhan', 'zahra-alya-nabila', 'andreas-sirait'],
  fotoPembuka: ['felix-nevan-setiawan', 'khairin-adhwa', 'andreas-sirait', 'zahra-alya-nabila', 'esa-widianti', 'tiardina-sitompul'],
  fotoPenutup: ['dayu-aurel', 'afifa-fitiya-adzyra', 'haibah-ainurrahmah', 'fitriani', 'dzakira-talita-zahra', 'khairin-adhwa', 'kimberly-angelyna'],
  bukuPilihan: ['desaku', 'sepucuk-surat-di-bawah-sinar-purnama', 'legenda-nyanyi-sunyi'],
};

export const menu = [
  { label: 'Beranda', pendek: 'Beranda', ke: '/' },
  { label: 'Duta Literasi Siswa', pendek: 'Duta Siswa', ke: '/duta-literasi-siswa/' },
  { label: 'Duta Literasi Guru', pendek: 'Duta Guru', ke: '/duta-literasi-guru/' },
  { label: 'Karya', pendek: 'Karya', ke: '/karya/' },
];
