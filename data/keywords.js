/**
 * ============================================================
 *  KATA KUNCI SEO — dipakai untuk <meta name="keywords">
 *  dan structured data (schema.org).
 * ------------------------------------------------------------
 *  Tambah/ubah kata kunci di sini saja, lalu semua halaman
 *  otomatis ikut. Gunakan frasa yang benar-benar ada di isi
 *  website supaya relevan dengan yang dicari orang.
 * ============================================================
 */

/** Kata kunci utama untuk seluruh situs. */
export const KEYWORDS = [
  'Teamply Nusantara',
  'jasa pembuatan website',
  'jasa website',
  'jasa pembuatan website profesional',
  'jasa pembuatan landing page',
  'jasa pembuatan website UMKM',
  'jasa pembuatan website bisnis',
  'jasa pembuatan website perusahaan',
  'jasa pembuatan website portofolio',
  'jasa pembuatan toko online',
  'jasa desain website',
  'jasa pembuatan aplikasi web',
  'jasa maintenance website',
  'jasa web developer',
  'template website siap pakai',
  'template website murah',
  'template portofolio website',
  'website UMKM',
  'website bisnis',
  'website company profile',
  'landing page',
  'website responsif',
  'website SEO friendly',
  'jasa pembuatan website Bogor',
  'jasa pembuatan website Jakarta',
  'jasa pembuatan website Depok',
  'jasa pembuatan website Tangerang',
  'jasa pembuatan website Bekasi',
  'jasa pembuatan website Jabodetabek',
  'jasa pembuatan website Bandung',
  'jasa pembuatan website Indonesia',
];

/** Kata kunci tambahan per halaman. */
export const PAGE_KEYWORDS = {
  home: [
    'harga jasa pembuatan website',
    'paket pembuatan website',
    'biaya pembuatan website',
    'jasa pembuatan website murah',
    'website company profile',
    'jasa web developer Indonesia',
  ],
  gallery: [
    'galeri proyek website',
    'portofolio website',
    'contoh website UMKM',
    'contoh website portofolio',
    'contoh landing page',
    'portofolio web developer',
    'hasil karya web design',
  ],
  template: [
    'katalog template website',
    'template website siap pakai',
    'template website HTML CSS',
    'template portofolio HTML',
    'template website UMKM',
    'beli template website',
    'template website murah',
    'download template website',
  ],
  snk: [
    'syarat dan ketentuan',
    'syarat ketentuan jasa pembuatan website',
    'kebijakan layanan website',
    'perjanjian jasa pembuatan website',
  ],
};

/** Gabungkan beberapa daftar kata kunci tanpa duplikat. */
export function mergeKeywords(...lists) {
  return [...new Set(lists.flat().filter(Boolean))];
}
