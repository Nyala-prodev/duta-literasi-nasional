/**
 * Letak satu kartu korsel. Dipakai dua kali: saat halaman dibuat (supaya kartunya sudah rapi
 * sebelum JavaScript jalan) dan setiap bingkai saat korsel bergerak.
 * d = jarak kartu dari tengah, boleh pecahan. Geser memakai persen dari lebar kartu.
 */
export type Ragam = 'pembuka' | 'penutup';

/** Jarak antarkartu, dalam lebar kartu. */
export const LANGKAH: Record<Ragam, number> = { pembuka: 0.8, penutup: 1.1 };

export function posisi(ragam: Ragam, d: number) {
  const a = Math.abs(d);
  const geser = d * LANGKAH[ragam] * 100;
  if (ragam === 'pembuka') {
    const skala = 1 - 0.26 * Math.min(a, 1);
    return { geser, transform: `translateX(${geser.toFixed(2)}%) scale(${skala.toFixed(4)})`, dekat: Math.max(0, 1 - a * 1.6) };
  }
  const skala = 1 + 0.085 * Math.min(a, 5);
  const lebar = geser + Math.sign(d) * a * a * 4; // kartu membesar ke tepi, jadi jaraknya ikut melebar
  return { geser: lebar, transform: `perspective(900px) translateX(${lebar.toFixed(2)}%) rotateY(${(-13 * Math.max(-4, Math.min(4, d))).toFixed(2)}deg) scale(${skala.toFixed(4)})`, dekat: Math.max(0, 1 - a) };
}

/** Korsel melingkar: jarak selalu di antara -n/2 dan n/2. */
export const lingkar = (x: number, n: number) => ((((x + n / 2) % n) + n) % n) - n / 2;
