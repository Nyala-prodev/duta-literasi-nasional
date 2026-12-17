export const situs = {
  nama: 'Duta Literasi Nasional',
  deskripsi: 'Program Nyalanesia untuk guru dan siswa berprestasi di bidang literasi.',
  nyalanesia: 'https://nyalanesia.id',
  /**
   * Selama true, situs memberi keterangan bahwa datanya contoh dan meminta mesin pencari
   * tidak mengindeksnya. Ubah ke false setelah semua data asli masuk.
   */
  masihContoh: true,
  /** id dari duta.json. Yang pertama tampil di kartu tengah dan kartu lebar. */
  dutaPilihan: ['alya-rahmadani', 'yosef-nahak', 'sinta-lestari'],
  fotoPembuka: ['bagas-wicaksono', 'melati-kusuma', 'yosef-nahak', 'nur-aisyah', 'raka-pratama', 'ratna-dewi'],
  fotoPenutup: ['fajar-hidayat', 'kadek-ayu-prameswari', 'hasan-fauzi', 'dominggus-wanma', 'melati-kusuma', 'yosef-nahak', 'ratna-dewi'],
  bukuPilihan: ['di-teras-rumah-nenek', 'jatuh-tiga-kali', 'murid-memilih-bukunya-sendiri'],
};

export const menu = [
  { label: 'Beranda', pendek: 'Beranda', ke: '/' },
  { label: 'Duta Literasi Siswa', pendek: 'Duta Siswa', ke: '/duta-literasi-siswa/' },
  { label: 'Duta Literasi Guru', pendek: 'Duta Guru', ke: '/duta-literasi-guru/' },
  { label: 'Karya', pendek: 'Karya', ke: '/karya/' },
];
