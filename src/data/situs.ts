export const situs = {
  nama: 'Duta Literasi Nasional',
  deskripsi: 'Program Nyalanesia untuk guru dan siswa berprestasi di bidang literasi.',
  nyalanesia: 'https://nyalanesia.id',
  /** Kalau true, Duta dan buku bertanda "contoh" ikut tampil. Hanya untuk mencoba desain. */
  tampilkanContoh: false,
  /** Ubah ke true kalau situs sudah siap ditemukan lewat mesin pencari. */
  tampilDiPencarian: false,
  /** Catatan kecil di bagian bawah situs. Kosongkan kalau semua isi sudah lengkap. */
  catatan: 'Foto dan karya para Duta sedang dilengkapi.',
  /** id dari duta.json. Yang pertama tampil di kartu tengah dan kartu lebar. */
  dutaPilihan: ['azzam-faiz-al-arkhan', 'zahra-alya-nabila', 'andreas-sirait'],
  fotoPembuka: ['esa-widianti', 'khairin-adhwa', 'andreas-sirait', 'zahra-alya-nabila', 'felix-nevan-setiawan', 'ni-komang-aura'],
  fotoPenutup: ['dayu-aurel', 'afifa-fitiya-adzyra', 'fitriani', 'dzakira-talita-zahra', 'tiardina-sitompul', 'dwi-cahyo-saputro', 'haibah-ainurrahmah'],
  bukuPilihan: ['di-teras-rumah-nenek', 'jatuh-tiga-kali', 'murid-memilih-bukunya-sendiri'],
};

export const menu = [
  { label: 'Beranda', pendek: 'Beranda', ke: '/' },
  { label: 'Duta Literasi Siswa', pendek: 'Duta Siswa', ke: '/duta-literasi-siswa/' },
  { label: 'Duta Literasi Guru', pendek: 'Duta Guru', ke: '/duta-literasi-guru/' },
  { label: 'Karya', pendek: 'Karya', ke: '/karya/' },
];
