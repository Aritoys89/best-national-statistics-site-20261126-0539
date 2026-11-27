// DataNusa — angka-angka Indonesia.
// Setiap angka di sini berasal dari publikasi resmi (BPS, Bank Indonesia,
// Bank Dunia, Kementerian ESDM, GAPKI). Tanda "~" berarti angka dibulatkan
// atau perkiraan dari sumber tersebut, bukan angka pasti. Tahun selalu
// dicantumkan di samping angka di tampilan, bukan hanya di sini.

export const META = {
  country: 'Indonesia',
  updated: 'Data 2020–2024',
  note: 'Angka bertanda ~ dibulatkan. Lihat sumber resmi untuk angka pasti.',
};

export const KPI = [
  { id: 'pop', label: 'Penduduk', value: '281,6 jt', sub: 'jiwa, 2024', source: 'BPS' },
  { id: 'gdp', label: 'PDB nominal', value: 'US$ 1,40 T', sub: '2024', source: 'Bank Dunia' },
  { id: 'growth', label: 'Pertumbuhan ekonomi', value: '5,03%', sub: '2024 (yoy)', source: 'BPS' },
  { id: 'cpi', label: 'Inflasi', value: '1,57%', sub: 'Des 2024 (yoy)', source: 'BPS' },
  { id: 'jobless', label: 'Pengangguran terbuka', value: '4,91%', sub: 'Agu 2024', source: 'BPS' },
  { id: 'poor', label: 'Kemiskinan', value: '8,57%', sub: 'Sep 2024', source: 'BPS' },
  { id: 'export', label: 'Ekspor', value: 'US$ 264,7 M', sub: '2024', source: 'BPS' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: '2024', source: 'BPS' },
];

// Penduduk (juta jiwa). 2020 hasil Sensus Penduduk; 2021–2024 proyeksi BPS.
export const POPULATION_SERIES = [
  { year: 2020, value: 270.2, exact: true },
  { year: 2021, value: 272.7, exact: false },
  { year: 2022, value: 275.8, exact: false },
  { year: 2023, value: 278.7, exact: false },
  { year: 2024, value: 281.6, exact: false },
];

export const AGE_STRUCTURE = [
  { label: '0–14 tahun', share: 24, note: 'anak' },
  { label: '15–64 tahun', share: 68, note: 'usia produktif' },
  { label: '65+ tahun', share: 8, note: 'lansia' },
];

export const POVERTY_SERIES = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

export const POPULATION_FACTS = [
  { label: 'Laju tumbuh penduduk', value: '~0,9% / tahun', source: 'BPS, 2024' },
  { label: 'Penduduk perkotaan', value: '~58%', source: 'Bank Dunia, 2024' },
  { label: 'Harapan hidup', value: '~74 tahun', source: 'BPS, 2024' },
  { label: 'Penduduk di Pulau Jawa', value: '~56%', source: 'BPS, 2024' },
  { label: 'Provinsi', value: '38', source: 'Kemendagri, 2024' },
  { label: 'Kabupaten / kota', value: '514', source: 'Kemendagri, 2024' },
  { label: 'Pulau', value: '~17.500', source: 'Data resmi pemerintah' },
  { label: 'IPM 2024', value: '75,02', source: 'BPS, 2024' },
];

// Ekonomi. PDB nominal Rp triliun (BPS); PDB per kapita US$ (Bank Dunia, ~).
export const ECONOMY_YEARS = {
  2020: { growth: -2.07, gdpRp: 15434, gdpCapitaUsd: 3870, inflation: 1.68 },
  2021: { growth: 3.70, gdpRp: 16977, gdpCapitaUsd: 4334, inflation: 1.87 },
  2022: { growth: 5.31, gdpRp: 19588, gdpCapitaUsd: 4784, inflation: 5.51 },
  2023: { growth: 5.05, gdpRp: 20892, gdpCapitaUsd: 4919, inflation: 2.61 },
  2024: { growth: 5.03, gdpRp: 22139, gdpCapitaUsd: 4925, inflation: 1.57 },
};

export const SECTORS = [
  { label: 'Industri pengolahan', share: 18.7 },
  { label: 'Perdagangan', share: 13.0 },
  { label: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { label: 'Konstruksi', share: 10.2 },
  { label: 'Pertambangan', share: 9.4 },
];

export const MONEY_FACTS = [
  { label: 'Suku bunga acuan (BI-Rate)', value: '6,00%', source: 'Bank Indonesia, akhir 2024' },
  { label: 'Cadangan devisa', value: '~US$ 155,7 M', source: 'Bank Indonesia, Des 2024' },
  { label: 'Rupiah (rata-rata)', value: '~Rp 15.900 / US$', source: 'Bank Indonesia, 2024' },
  { label: 'PDB per kapita', value: '~US$ 4.900', source: 'Bank Dunia, 2024' },
];

// Harga: inflasi yoy Desember (BPS).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Tenaga kerja (BPS, Agustus).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const EMPLOYMENT_FACTS = [
  { label: 'Angkatan kerja', value: '~152,1 jt orang', source: 'BPS, Agu 2024' },
  { label: 'Tingkat partisipasi (TPAK)', value: '70,63%', source: 'BPS, Agu 2024' },
  { label: 'Pekerja informal', value: '~59%', source: 'BPS, Agu 2024' },
  { label: 'Pengangguran usia muda (15–24)', value: '~16%', source: 'BPS, Agu 2024' },
];

export const EMPLOYMENT_SECTORS = [
  { label: 'Pertanian', share: 28 },
  { label: 'Perdagangan', share: 19 },
  { label: 'Industri pengolahan', share: 14 },
  { label: 'Jasa lainnya', share: 39 },
];

// Perdagangan (BPS, miliar US$).
export const TRADE_SERIES = [
  { year: 2020, exports: 163.19, imports: 141.57 },
  { year: 2021, exports: 231.61, imports: 196.19 },
  { year: 2022, exports: 291.9, imports: 237.52 },
  { year: 2023, exports: 258.82, imports: 221.59 },
  { year: 2024, exports: 264.7, imports: 233.66 },
];

export const TOP_EXPORTS = [
  'Batu bara',
  'Minyak sawit mentah (CPO)',
  'Besi dan baja',
  'Bijih nikel',
  'Karet alam',
];

export const TOP_PARTNERS = ['Tiongkok', 'Amerika Serikat', 'Jepang', 'India', 'Singapura'];

export const COMMODITY_FACTS = [
  { label: 'Produksi batu bara', value: '~836 jt ton', source: 'Kementerian ESDM, 2024' },
  { label: 'Produksi minyak sawit (CPO)', value: '~48 jt ton', source: 'GAPKI, 2024' },
  { label: 'Surplus perdagangan', value: 'US$ 31,04 M', source: 'BPS, 2024' },
];

// Daerah: 10 provinsi berpenduduk terbesar, 2024 (BPS, juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', capital: 'Bandung', island: 'Jawa', pop: 49.9, share: 17.7 },
  { name: 'Jawa Timur', capital: 'Surabaya', island: 'Jawa', pop: 41.8, share: 14.8 },
  { name: 'Jawa Tengah', capital: 'Semarang', island: 'Jawa', pop: 37.9, share: 13.5 },
  { name: 'Sumatera Utara', capital: 'Medan', island: 'Sumatera', pop: 15.6, share: 5.5 },
  { name: 'Banten', capital: 'Serang', island: 'Jawa', pop: 12.4, share: 4.4 },
  { name: 'DKI Jakarta', capital: 'Jakarta', island: 'Jawa', pop: 10.7, share: 3.8, density: '~16.000 jiwa/km²' },
  { name: 'Sulawesi Selatan', capital: 'Makassar', island: 'Sulawesi', pop: 9.4, share: 3.3 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatera', pop: 9.3, share: 3.3 },
  { name: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatera', pop: 8.9, share: 3.2 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatera', pop: 7.0, share: 2.5 },
];

export const REGION_SHARES = [
  { label: 'Jawa', share: 56 },
  { label: 'Sumatera', share: 22 },
  { label: 'Sulawesi', share: 7 },
  { label: 'Kalimantan', share: 6 },
  { label: 'Bali & Nusa Tenggara', share: 5 },
  { label: 'Maluku & Papua', share: 4 },
];
