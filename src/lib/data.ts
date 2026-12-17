import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import dutaMentah from '../data/duta.json';
import bukuMentah from '../data/buku.json';
import { situs } from '../data/situs';

export type Duta = CollectionEntry<'duta'>;
export type Buku = CollectionEntry<'buku'>;

const fotoSemua = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/*.{jpg,jpeg,png,webp}', { eager: true });
const objekSemua = import.meta.glob<{ default: ImageMetadata }>('../assets/objek/*.{webp,png}', { eager: true });

const sampulSemua = import.meta.glob<{ default: ImageMetadata }>('../assets/sampul/*.{jpg,jpeg,png,webp}', { eager: true });

const naskahSemua = import.meta.glob<string>('../data/naskah/*.txt', { eager: true, query: '?raw', import: 'default' });
/** Naskah lengkap sebuah karya, atau undefined kalau berkasnya belum ada. */
export const naskah = (id: string) => naskahSemua[`../data/naskah/${id}.txt`];

const logoSemua = import.meta.glob<{ default: ImageMetadata }>('../assets/logo/*.{webp,png}', { eager: true });

function ambil(kumpulan: Record<string, { default: ImageMetadata }>, folder: string, nama: string) {
  const hasil = kumpulan[`../assets/${folder}/${nama}`];
  if (!hasil) throw new Error(`Gambar tidak ditemukan: src/assets/${folder}/${nama}`);
  return hasil.default;
}
export const foto = (nama: string) => ambil(fotoSemua, 'foto', nama);
export const sampulAsli = (nama: string) => ambil(sampulSemua, 'sampul', nama);
export const logo = (nama: string) => ambil(logoSemua, 'logo', nama);
export const objek = (nama: string) => ambil(objekSemua, 'objek', nama);

// Astro mengurutkan isi koleksi menurut id. Situs mengikuti urutan penulisan di berkas JSON.
function sesuaiBerkas<T extends { id: string }>(isi: T[], mentah: { id: string }[]) {
  const urutan = new Map(mentah.map((x, i) => [x.id, i]));
  return isi.toSorted((a, b) => urutan.get(a.id)! - urutan.get(b.id)!);
}

/** Semua Duta yang sudah punya izin publikasi. Selalu pakai fungsi ini, jangan getCollection langsung. */
export async function semuaDuta(): Promise<Duta[]> {
  return sesuaiBerkas(await getCollection('duta', ({ data }) => data.izinPublikasi && (situs.tampilkanContoh || !data.contoh)), dutaMentah);
}

/** Buku yang penulisnya sudah punya izin publikasi. */
export async function semuaBuku(): Promise<{ buku: Buku; penulis: Duta }[]> {
  const duta = new Map((await semuaDuta()).map((d) => [d.id, d]));
  return sesuaiBerkas(await getCollection('buku'), bukuMentah).flatMap((buku) => {
    const penulis = duta.get(buku.data.penulis.id);
    return penulis ? [{ buku, penulis }] : [];
  });
}

/** Ambil beberapa Duta menurut id, sesuai urutan. Yang tidak ada atau belum berizin dilewati. */
export async function pilihDuta(ids: string[]): Promise<Duta[]> {
  const peta = new Map((await semuaDuta()).map((d) => [d.id, d]));
  return ids.flatMap((id) => peta.get(id) ?? []);
}

export const panggilan = (d: Duta) => d.data.panggilan ?? d.data.nama.split(' ')[0];

/** true kalau Duta belum punya foto asli. */
export const fotoSementara = (d: Duta) => d.data.foto.startsWith('sementara-');
export const altFoto = (d: Duta) => (fotoSementara(d) ? `Ilustrasi sementara untuk ${d.data.nama}` : `Foto ${d.data.nama}`);

/** Menambahkan BASE_PATH ke tautan dalam situs. */
export function tautan(ke: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + ke;
}
