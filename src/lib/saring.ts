/**
 * Pencarian dan saringan untuk halaman katalog.
 * Pembungkus: [data-katalog data-satuan="Duta"]
 * Butir     : [data-butir data-teks data-kelompok data-pilihan]
 * Tombol    : [data-kelompok-tombol="SD"], nilai kosong berarti semua.
 */
export function pasangSaring(akar: HTMLElement) {
  const butir = [...akar.querySelectorAll<HTMLElement>('[data-butir]')];
  const tombol = [...akar.querySelectorAll<HTMLButtonElement>('[data-kelompok-tombol]')];
  const cari = akar.querySelector<HTMLInputElement>('input[type=search]');
  const pilihan = akar.querySelector<HTMLSelectElement>('select');
  const jumlah = akar.querySelector<HTMLElement>('[data-jumlah]');
  const kosong = akar.querySelector<HTMLElement>('[data-kosong]');
  let kelompok = '';

  function perbarui() {
    const kata = (cari?.value ?? '').trim().toLocaleLowerCase('id');
    let tampil = 0;
    for (const b of butir) {
      const cocok =
        (!kelompok || b.dataset.kelompok === kelompok) &&
        (!pilihan?.value || (b.dataset.pilihan ?? '').split('|').includes(pilihan.value)) &&
        (b.dataset.teks ?? '').includes(kata);
      b.hidden = !cocok;
      if (cocok) tampil++;
    }
    if (jumlah) jumlah.textContent = `${tampil} ${akar.dataset.satuan ?? ''}`;
    if (kosong) kosong.hidden = tampil > 0;
  }

  for (const t of tombol) {
    t.addEventListener('click', () => {
      kelompok = t.dataset.kelompokTombol ?? '';
      tombol.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      perbarui();
    });
  }
  cari?.addEventListener('input', perbarui);
  pilihan?.addEventListener('change', perbarui);
  perbarui();
}
