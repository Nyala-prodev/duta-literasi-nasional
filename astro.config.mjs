import { defineConfig } from 'astro/config';

// SITE_URL : alamat lengkap situs, misalnya https://duta.nyalanesia.id
// BASE_PATH: isi kalau situs berada di subfolder, misalnya /duta-literasi-nasional
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
});
