/**
 * Gerak saat menggulir. Isi halaman tetap tampil penuh tanpa JavaScript
 * dan untuk pengunjung yang meminta gerak dikurangi.
 */
const JENIS: Record<string, string> = {
  naik: '.bagian h2, .bagian h2 + p, .bagian .panel, .rincian > div, .sekolah li, .minggu li, .nilai > div, .bidang, details, .bagian article:not(.karya article), .kisi-duta > .kartu, .syarat',
  foto: '.cerita .berfoto, .pintu',
  buku: '.karya article',
  batang: '.tahap li, .batang',
};

function munculkan() {
  const jeda = [0, 90, 170, 240, 300, 350]; // makin rapat supaya terasa satu gelombang
  const amati = new IntersectionObserver(
    (masuk) => {
      masuk
        .filter((x) => x.isIntersecting)
        .forEach(({ target }, i) => {
          const el = target as HTMLElement;
          amati.unobserve(el);
          el.style.animationDelay = `${jeda[Math.min(i, jeda.length - 1)]}ms`;
          el.classList.add('masuk');
        });
    },
    { rootMargin: '0px 0px -9% 0px' },
  );
  const sudah = new Set<Element>();
  for (const [jenis, pilih] of Object.entries(JENIS)) {
    document.querySelectorAll<HTMLElement>(pilih).forEach((el) => {
      // Satu wadah satu gerakan: isi panel yang sudah bergerak tidak bergerak lagi, kecuali batang tahapan.
      if (sudah.has(el) || (jenis !== 'batang' && el.parentElement?.closest('[data-gerak]'))) return;
      sudah.add(el);
      if (el.getBoundingClientRect().top < innerHeight) return; // sudah terlihat, jangan dikedipkan
      el.dataset.gerak = jenis;
      amati.observe(el);
      el.addEventListener('animationend', (e) => {
        if (e.target !== el || e.pseudoElement) return;
        delete el.dataset.gerak;
        el.classList.remove('masuk');
        el.style.animationDelay = '';
      });
    });
  }
}

/** Warna latar halaman berganti halus saat bagian baru melewati tengah layar. */
function gantiNuansa() {
  const bagian = document.querySelectorAll<HTMLElement>('main > section');
  const amati = new IntersectionObserver(
    (x) => x.forEach((b) => b.isIntersecting && (document.body.dataset.nuansa = (b.target as HTMLElement).dataset.nuansa ?? '')),
    { rootMargin: '-55% 0px -45% 0px' },
  );
  bagian.forEach((b) => amati.observe(b));
}

/** Foto yang diklik berubah menjadi foto di halaman profil. */
function sambungFoto() {
  const bersihkan = () => document.querySelectorAll<HTMLElement>('[data-sambung]').forEach((f) => { f.style.viewTransitionName = ''; delete f.dataset.sambung; });
  addEventListener('pageshow', bersihkan);
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const foto = (e.target as Element).closest?.('a[href*="/profil/"]')?.querySelector<HTMLElement>('img');
    if (!foto) return;
    bersihkan();
    const lama = document.querySelector<HTMLElement>('[data-foto-profil]');
    if (lama) { lama.style.viewTransitionName = 'none'; lama.dataset.sambung = ''; }
    foto.style.viewTransitionName = 'foto-duta';
    foto.dataset.sambung = '';
  });
}

gantiNuansa();
sambungFoto();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) munculkan();
