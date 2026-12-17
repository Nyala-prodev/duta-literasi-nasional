/**
 * Korsel melingkar yang bisa digeser dengan jari, tetikus, trackpad, tombol, dan papan ketik.
 * Saat ditahan, kartu mengikuti jari satu banding satu. Saat dilepas, pegas meneruskan kecepatannya,
 * jadi gerakannya selalu bisa ditangkap lagi di tengah jalan.
 */
import { LANGKAH, lingkar, posisi, type Ragam } from './korsel-posisi';

const KAKU = 130;
const REDAM = 21;

export function pasangKorsel(akar: HTMLElement) {
  const ragam = akar.dataset.korsel as Ragam;
  const panggung = akar.querySelector<HTMLElement>('[data-panggung]')!;
  const kartu = [...akar.querySelectorAll<HTMLAnchorElement>('[data-kartu]')];
  const dekat = kartu.map((k) => [...k.querySelectorAll<HTMLElement>('[data-dekat]')]);
  const keterangan = akar.querySelector<HTMLElement>('p[data-keterangan]');
  const jeda = akar.querySelector<HTMLButtonElement>('[data-jeda]');
  const n = kartu.length;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');

  let p = 0; // posisi sekarang, dalam satuan kartu
  let v = 0; // kecepatan, kartu per detik
  let tujuan: number | null = null;
  let aktif = -1;
  let bingkai = 0;
  let terakhir = 0;
  let terlihat = false;
  let diam = tenang.matches;
  let diatas = false;
  let tunda = 0; // gerak otomatis baru jalan lagi setelah waktu ini
  let tahan: { id: number; x: number; y: number; p: number; geser: boolean; jejak: [number, number][] } | null = null;

  const ukuran = () => kartu[0].offsetWidth * LANGKAH[ragam];

  function gambar() {
    kartu.forEach((k, i) => {
      const d = lingkar(i - p, n);
      const a = Math.abs(d);
      const letak = posisi(ragam, d);
      k.style.transform = letak.transform;
      k.style.zIndex = String(100 - Math.round(a * 10));
      k.style.opacity = String(Math.min(1, Math.max(0, n / 2 - a)));
      dekat[i].forEach((e) => (e.style.opacity = letak.dekat.toFixed(3)));
    });
    const baru = ((Math.round(p) % n) + n) % n;
    if (baru === aktif) return;
    aktif = baru;
    kartu.forEach((k, i) => {
      k.tabIndex = i === aktif ? 0 : -1;
      k.setAttribute('aria-hidden', String(i !== aktif));
    });
    if (keterangan) keterangan.textContent = kartu[aktif].dataset.keterangan ?? '';
  }

  const otomatis = (t: number) => !diam && !diatas && !tahan && t > tunda && !akar.querySelector('[data-kartu]:focus-visible');

  function langkah(t: number) {
    const dt = Math.min(0.032, (t - terakhir) / 1000 || 0.016);
    terakhir = t;
    if (tujuan !== null) {
      v += (KAKU * (tujuan - p) - REDAM * v) * dt;
      p += v * dt;
      if (Math.abs(tujuan - p) < 0.001 && Math.abs(v) < 0.01) {
        p = tujuan;
        v = 0;
        tujuan = null;
        if (ragam === 'pembuka') tunda = Math.max(tunda, t + 2600);
      }
    } else if (otomatis(t)) {
      if (ragam === 'pembuka') tujuan = Math.round(p) + 1;
      else {
        v += (0.28 - v) * Math.min(1, dt * 2); // mengalir pelan, tanpa hentakan
        p += v * dt;
      }
    } else if (!tahan) {
      v *= Math.exp(-dt * 5);
      p += v * dt;
    }
    gambar();
    bingkai = terlihat ? requestAnimationFrame(langkah) : 0;
  }

  function jalan() {
    if (bingkai || !terlihat) return;
    terakhir = performance.now();
    bingkai = requestAnimationFrame(langkah);
  }

  function ke(nilai: number, lamaDiam = 5000) {
    tunda = performance.now() + lamaDiam;
    if (tenang.matches) {
      p = nilai;
      v = 0;
      tujuan = null;
      gambar();
    } else tujuan = nilai;
  }
  const pindah = (arah: number) => ke(Math.round(tujuan ?? p) + arah);

  // Geser dengan jari atau tetikus
  let barusGeser = false;
  panggung.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || tahan) return;
    barusGeser = false;
    tahan = { id: e.pointerId, x: e.clientX, y: e.clientY, p, geser: false, jejak: [[e.timeStamp, e.clientX]] };
  });
  addEventListener('pointermove', (e) => {
    if (!tahan || e.pointerId !== tahan.id) return;
    const dx = e.clientX - tahan.x;
    if (!tahan.geser) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - tahan.y)) return;
      tahan.geser = true;
      tahan.x = e.clientX;
      tahan.p = p;
      tujuan = null;
      v = 0;
      panggung.setPointerCapture(e.pointerId);
      akar.classList.add('ditahan');
      return;
    }
    p = tahan.p - dx / ukuran();
    tahan.jejak.push([e.timeStamp, e.clientX]);
    if (tahan.jejak.length > 12) tahan.jejak.shift();
  });
  function lepas(e: PointerEvent) {
    if (!tahan || e.pointerId !== tahan.id) return;
    const { geser, jejak } = tahan;
    tahan = null;
    akar.classList.remove('ditahan');
    if (!geser) return;
    barusGeser = true;
    const baru = jejak.filter(([t]) => e.timeStamp - t < 90);
    const [t0, x0] = baru[0] ?? [e.timeStamp, e.clientX];
    const waktu = (e.timeStamp - t0) / 1000;
    v = waktu > 0.008 ? Math.max(-9, Math.min(9, -(e.clientX - x0) / ukuran() / waktu)) : 0;
    ke(Math.round(p + v * 0.22));
  }
  addEventListener('pointerup', lepas);
  addEventListener('pointercancel', lepas);
  panggung.addEventListener('dragstart', (e) => e.preventDefault());

  // Kartu samping maju ke tengah dulu. Kartu tengah membuka profil.
  kartu.forEach((k, i) =>
    k.addEventListener('click', (e) => {
      const d = Math.round(lingkar(i - p, n));
      if (barusGeser) e.preventDefault();
      else if (d !== 0 && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        ke(Math.round(p) + d);
      }
      barusGeser = false;
    }),
  );

  // Geser mendatar di trackpad
  let usai = 0;
  panggung.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      tujuan = null;
      v = 0;
      p += e.deltaX / ukuran();
      tunda = performance.now() + 5000;
      if (tenang.matches) gambar();
      clearTimeout(usai);
      usai = window.setTimeout(() => ke(Math.round(p)), 110);
    },
    { passive: false },
  );

  akar.querySelector('[data-mundur]')?.addEventListener('click', () => pindah(-1));
  akar.querySelector('[data-maju]')?.addEventListener('click', () => pindah(1));
  akar.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dariKartu = kartu.includes(document.activeElement as HTMLAnchorElement);
    pindah(e.key === 'ArrowRight' ? 1 : -1);
    if (dariKartu) kartu[((Math.round(tujuan ?? p) % n) + n) % n].focus({ preventScroll: true });
  });

  const tandaiJeda = () => {
    jeda?.setAttribute('aria-label', diam ? 'Jalankan gerak otomatis' : 'Hentikan gerak otomatis');
    jeda?.classList.toggle('berhenti', diam);
  };
  jeda?.addEventListener('click', () => {
    diam = !diam;
    tunda = 0;
    if (diam && tujuan === null) ke(Math.round(p));
    tandaiJeda();
  });
  panggung.addEventListener('pointerenter', (e) => (diatas = e.pointerType === 'mouse'));
  panggung.addEventListener('pointerleave', () => (diatas = false));

  new IntersectionObserver(([x]) => {
    terlihat = x.isIntersecting;
    if (terlihat && ragam === 'pembuka') tunda = Math.max(tunda, performance.now() + 2600);
    jalan();
  }).observe(akar);

  tandaiJeda();
  gambar();
  akar.classList.add('siap');
}
