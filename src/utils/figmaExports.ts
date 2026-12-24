export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  usage: string;
  textOnColor: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  { name: 'Forest Primary', token: '--color-forest', hex: '#174c3c', usage: 'Sidebar, judul utama, tombol primer', textOnColor: '#ffffff' },
  { name: 'Forest Dark', token: '--color-forest-dark', hex: '#10372b', usage: 'Hover tombol primer & aksen dalam', textOnColor: '#ffffff' },
  { name: 'Emerald Botanical', token: '--color-emerald-botanical', hex: '#2f805b', usage: 'Grafik, ikon sukses, focus ring', textOnColor: '#ffffff' },
  { name: 'Sage Canvas', token: '--color-sage-canvas', hex: '#f4f8f4', usage: 'Latar belakang halaman utama', textOnColor: '#20352b' },
  { name: 'Mint Soft', token: '--color-mint-soft', hex: '#e5f2e9', usage: 'Tombol sekunder & notice informasi', textOnColor: '#174c3c' },
  { name: 'Mint Border', token: '--color-mint-border', hex: '#dbe7de', usage: 'Garis kartu, input, pemisah tabel', textOnColor: '#20352b' },
  { name: 'Surface White', token: '--color-surface-white', hex: '#ffffff', usage: 'Kartu data, header, panel form', textOnColor: '#20352b' },
  { name: 'Ink Body', token: '--color-ink', hex: '#20352b', usage: 'Teks utama & isi tabel', textOnColor: '#ffffff' },
  { name: 'Ink Muted', token: '--color-ink-muted', hex: '#5a6c63', usage: 'Label sekunder & keterangan kecil', textOnColor: '#ffffff' },
  { name: 'Amber Gold', token: '--color-amber-gold', hex: '#efc45c', usage: 'Indikator peringatan & kapasitas', textOnColor: '#20352b' },
  { name: 'Amber Ink', token: '--color-amber-ink', hex: '#7a5c14', usage: 'Teks status menunggu / peringatan', textOnColor: '#ffffff' },
  { name: 'Amber Soft', token: '--color-amber-soft', hex: '#fff6dc', usage: 'Latar kotak peringatan B3', textOnColor: '#7a5c14' },
];

export const DESIGN_TOKENS_JSON = {
  $metadata: {
    project: 'E-Waste It On Me',
    format: 'Figma Variables / Tokens Studio Compatible',
    version: '1.0.0',
    description: 'Token warna, tipografi, spasi, dan radius sudut untuk antarmuka E-Waste It On Me.',
  },
  color: {
    brand: {
      forest: { value: '#174c3c', type: 'color', description: 'Primary brand, sidebar, headline & primary CTA' },
      forestDark: { value: '#10372b', type: 'color', description: 'Primary hover & deep accent' },
      emeraldBotanical: { value: '#2f805b', type: 'color', description: 'Data charts, active icons & focus ring' },
    },
    surface: {
      sageCanvas: { value: '#f4f8f4', type: 'color', description: 'App workspace background' },
      white: { value: '#ffffff', type: 'color', description: 'Cards, header & form panels' },
      input: { value: '#fcfdfb', type: 'color', description: 'Form input background' },
      mintSoft: { value: '#e5f2e9', type: 'color', description: 'Soft buttons & info notices' },
      dividerSoft: { value: '#edf2ed', type: 'color', description: 'Subtle table row dividers' },
    },
    border: {
      mintBorder: { value: '#dbe7de', type: 'color', description: 'Card & input hairline border' },
      mintStrong: { value: '#cce2d3', type: 'color', description: 'Mint notice border' },
      amberBorder: { value: '#f2e2b2', type: 'color', description: 'Amber warning notice border' },
    },
    text: {
      ink: { value: '#20352b', type: 'color', description: 'Primary body text' },
      inkMuted: { value: '#5a6c63', type: 'color', description: 'Secondary labels & captions' },
      inkPlaceholder: { value: '#7e9188', type: 'color', description: 'Input placeholder' },
      inverse: { value: '#ffffff', type: 'color', description: 'Text on forest sidebar & CTAs' },
      sidebarMuted: { value: '#b9d8c3', type: 'color', description: 'Sidebar subtitle & footer' },
    },
    semantic: {
      amberGold: { value: '#efc45c', type: 'color', description: 'Warning & progress accent' },
      amberInk: { value: '#7a5c14', type: 'color', description: 'Warning text & pending status' },
      amberSoft: { value: '#fff6dc', type: 'color', description: 'Safety notice background' },
      danger: { value: '#a12626', type: 'color', description: 'Rejected / non-compliant status' },
    },
  },
  fontFamilies: {
    sans: { value: 'Plus Jakarta Sans', type: 'fontFamilies' },
    mono: { value: 'IBM Plex Mono', type: 'fontFamilies', description: 'Tabular numerals for KPI, codes & weights' },
  },
  typography: {
    pageTitle: { fontFamily: 'Plus Jakarta Sans', fontSize: 28, fontWeight: 700, lineHeight: 1.2 },
    sectionTitle: { fontFamily: 'Plus Jakarta Sans', fontSize: 18, fontWeight: 700, lineHeight: 1.3 },
    kpiValue: { fontFamily: 'IBM Plex Mono', fontSize: 26, fontWeight: 700, lineHeight: 1.15 },
    body: { fontFamily: 'Plus Jakarta Sans', fontSize: 14, fontWeight: 400, lineHeight: 1.55 },
    label: { fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, lineHeight: 1.4 },
    eyebrow: { fontFamily: 'Plus Jakarta Sans', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em' },
    code: { fontFamily: 'IBM Plex Mono', fontSize: 12, fontWeight: 500, lineHeight: 1.4 },
  },
  spacing: {
    xs: { value: '4px', type: 'spacing' },
    sm: { value: '8px', type: 'spacing' },
    md: { value: '12px', type: 'spacing' },
    lg: { value: '16px', type: 'spacing' },
    xl: { value: '20px', type: 'spacing' },
    '2xl': { value: '28px', type: 'spacing' },
    sidebarWidth: { value: '248px', type: 'sizing' },
    headerHeight: { value: '64px', type: 'sizing' },
    contentMaxWidth: { value: '1360px', type: 'sizing' },
  },
  borderRadius: {
    input: { value: '12px', type: 'borderRadius' },
    button: { value: '12px', type: 'borderRadius' },
    card: { value: '16px', type: 'borderRadius' },
    modal: { value: '20px', type: 'borderRadius' },
  },
};

export function downloadBlob(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildFigmaSvgBoard(): string {
  const swatchRects = COLOR_TOKENS.slice(0, 12)
    .map((c, idx) => {
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      const x = 40 + col * 198;
      const y = 96 + row * 106;
      const stroke = c.hex === '#ffffff' || c.hex === '#f4f8f4' ? ' stroke="#dbe7de" stroke-width="1.5"' : '';
      return `
      <g id="Swatch_${c.name.replace(/\s+/g, '_')}">
        <rect x="${x}" y="${y}" width="182" height="58" rx="10" fill="${c.hex}"${stroke}/>
        <text x="${x}" y="${y + 76}" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#20352b">${c.name}</text>
        <text x="${x}" y="${y + 92}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#5a6c63">${c.hex.toUpperCase()}</text>
      </g>`;
    })
    .join('');

  const bars = [
    { label: 'Jul', val: 320, h: 78 },
    { label: 'Agu', val: 410, h: 100 },
    { label: 'Sep', val: 380, h: 92 },
    { label: 'Okt', val: 520, h: 126 },
    { label: 'Nov', val: 590, h: 143 },
    { label: 'Des', val: 620, h: 150 },
  ]
    .map((b, i) => {
      const x = 36 + i * 74;
      const y = 188 - b.h;
      const fill = i === 5 ? '#174c3c' : '#2f805b';
      return `
      <g id="Bar_${b.label}">
        <rect x="${x}" y="${y}" width="44" height="${b.h}" rx="8" fill="${fill}"/>
        <text x="${x + 22}" y="${y - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#20352b">${b.val}</text>
        <text x="${x + 22}" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#5a6c63">${b.label}</text>
      </g>`;
    })
    .join('');

  const sidebarItems = [
    { label: 'Overview', active: true },
    { label: 'Setor Limbah', active: false },
    { label: 'Lacak Manifest', active: false },
    { label: 'Drop-off Station', active: false },
    { label: 'Pengangkutan', active: false },
    { label: 'Fasilitas Pengolahan', active: false },
    { label: 'Audit &amp; Kepatuhan', active: false },
    { label: 'Poin &amp; Reward', active: false },
    { label: 'Laporan', active: false },
  ]
    .map((item, i) => {
      const y = 96 + i * 38;
      return `
      <g id="Nav_${i}">
        ${item.active ? `<rect x="14" y="${y}" width="182" height="32" rx="9" fill="#2b6352"/>` : ''}
        <circle cx="32" cy="${y + 16}" r="4.5" fill="${item.active ? '#ffffff' : '#9bbda8'}"/>
        <text x="46" y="${y + 20}" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="${item.active ? '700' : '500'}" fill="${item.active ? '#ffffff' : '#dcebe0'}">${item.label}</text>
      </g>`;
    })
    .join('');

  const steps = [
    { label: 'Disetor', sub: '14 Des · 08:15', done: true },
    { label: 'Diverifikasi', sub: '14 Des · 09:40', done: true },
    { label: 'Disegel', sub: '14 Des · 10:20', done: true },
    { label: 'Dikirim', sub: '14 Des · 11:05', active: true },
    { label: 'Diterima', sub: 'Estimasi 16:00', done: false },
  ]
    .map((s, i) => {
      const cx = 104 + i * 195;
      const circleFill = s.done ? '#174c3c' : s.active ? '#efc45c' : '#e5f2e9';
      const circleStroke = s.active ? '#8a6510' : s.done ? '#174c3c' : '#dbe7de';
      const dotColor = s.done ? '#ffffff' : s.active ? '#7a5c14' : '#5a6c63';
      return `
      <g id="Step_${s.label}">
        ${i < 4 ? `<line x1="${cx + 18}" y1="300" x2="${cx + 177}" y2="300" stroke="${s.done ? '#174c3c' : '#dbe7de'}" stroke-width="3"/>` : ''}
        <circle cx="${cx}" cy="300" r="16" fill="${circleFill}" stroke="${circleStroke}" stroke-width="2"/>
        <circle cx="${cx}" cy="300" r="5" fill="${dotColor}"/>
        <text x="${cx}" y="336" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">${s.label}</text>
        <text x="${cx}" y="354" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#5a6c63">${s.sub}</text>
      </g>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="2800" height="1850" viewBox="0 0 2800 1850">
  <defs>
    <linearGradient id="forestCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#174c3c"/>
      <stop offset="100%" stop-color="#2f805b"/>
    </linearGradient>
    <linearGradient id="mapWater" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d7ece2"/>
      <stop offset="100%" stop-color="#c3e0d3"/>
    </linearGradient>
  </defs>

  <!-- Canvas Backdrop -->
  <rect id="Canvas_Background" x="0" y="0" width="2800" height="1850" fill="#e6ede7"/>

  <!-- Board Header -->
  <g id="Board_Header">
    <rect x="60" y="28" width="2680" height="52" rx="14" fill="#174c3c"/>
    <text x="90" y="61" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="800" fill="#ffffff">E-Waste It On Me — Figma UI Design Board</text>
    <text x="2710" y="60" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" fill="#b9d8c3">Vector Layers · Plus Jakarta Sans + IBM Plex Mono · v1.0</text>
  </g>

  <!-- ================= ARTBOARD 1: DESIGN SYSTEM ================= -->
  <g id="Artboard_01_Design_System" transform="translate(60, 104)">
    <rect x="0" y="0" width="1280" height="640" rx="20" fill="#ffffff" stroke="#dbe7de" stroke-width="2"/>
    <text x="40" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.6" fill="#2f805b">01 · DESIGN SYSTEM</text>
    <text x="40" y="70" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#174c3c">Palet Warna, Tipografi &amp; Komponen Inti</text>

    <!-- Color Palette -->
    <g id="Color_Swatches">
      ${swatchRects}
    </g>

    <line x1="40" y1="326" x2="1240" y2="326" stroke="#edf2ed" stroke-width="2"/>

    <!-- Typography Scale -->
    <g id="Typography_Scale" transform="translate(40, 356)">
      <text x="0" y="0" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.4" fill="#2f805b">TIPOGRAFI</text>
      <text x="0" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="700" fill="#174c3c">Display / Page Title — 28px Bold</text>
      <text x="0" y="70" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#20352b">Section Heading — 18px Bold (Plus Jakarta Sans)</text>
      <text x="0" y="98" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="400" fill="#5a6c63">Body Copy — 14px Regular. Sistem pencatatan &amp; pelacakan limbah elektronik terpadu.</text>
      <text x="0" y="138" font-family="IBM Plex Mono, monospace" font-size="26" font-weight="700" fill="#174c3c">2.840 kg · MF-0088 · 1.250 pts</text>
      <text x="0" y="160" font-family="IBM Plex Mono, monospace" font-size="12" fill="#5a6c63">IBM Plex Mono — Tabular numerals untuk metrik, berat, kode manifest &amp; saldo poin</text>
    </g>

    <!-- Components -->
    <g id="Component_Kit" transform="translate(680, 356)">
      <text x="0" y="0" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.4" fill="#2f805b">KOMPONEN UTAMA</text>

      <!-- Buttons -->
      <rect x="0" y="20" width="160" height="42" rx="12" fill="#174c3c"/>
      <text x="80" y="46" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Tombol Primer</text>

      <rect x="174" y="20" width="160" height="42" rx="12" fill="#e5f2e9"/>
      <text x="254" y="46" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Tombol Soft</text>

      <rect x="348" y="20" width="180" height="42" rx="12" fill="#fcfdfb" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="366" y="46" font-family="Plus Jakarta Sans, sans-serif" font-size="13" fill="#7e9188">Cari MF-0088...</text>

      <!-- Status Labels (Unboxed) -->
      <g id="Status_Labels" transform="translate(0, 92)">
        <circle cx="8" cy="0" r="6" fill="#2f805b"/>
        <text x="20" y="4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#174c3c">Terverifikasi</text>

        <circle cx="136" cy="0" r="6" fill="#efc45c"/>
        <text x="148" y="4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#8a6510">Dalam Perjalanan</text>

        <circle cx="294" cy="0" r="6" fill="#a12626"/>
        <text x="306" y="4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#a12626">Tidak Patuh</text>
      </g>

      <!-- Notice Box -->
      <rect x="0" y="120" width="528" height="58" rx="12" fill="#fff6dc" stroke="#f2e2b2" stroke-width="1.5"/>
      <text x="18" y="145" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#7a5c14">Peringatan Keselamatan B3</text>
      <text x="18" y="164" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#735714">Baterai litium kembung dan layar retak wajib dipisahkan ke wadah tersegel.</text>

      <!-- Mini Stat Tile -->
      <rect x="0" y="192" width="256" height="68" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="16" y="216" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="500" fill="#5a6c63">Total Limbah Terkelola</text>
      <text x="16" y="246" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#174c3c">2.840 kg</text>

      <rect x="272" y="192" width="256" height="68" rx="14" fill="#e5f2e9" stroke="#cce2d3" stroke-width="1.5"/>
      <text x="288" y="216" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#174c3c">Estimasi Emisi CO2 Dihemat</text>
      <text x="288" y="246" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#2f805b">1.988 kg</text>
    </g>
  </g>

  <!-- ================= ARTBOARD 2: DESKTOP OVERVIEW ================= -->
  <g id="Artboard_02_Desktop_Overview" transform="translate(1400, 104)">
    <rect x="0" y="0" width="1340" height="640" rx="20" fill="#f4f8f4" stroke="#dbe7de" stroke-width="2"/>

    <!-- Sidebar -->
    <g id="Overview_Sidebar">
      <rect x="0" y="0" width="210" height="640" rx="20" fill="#174c3c"/>
      <rect x="190" y="0" width="20" height="640" fill="#174c3c"/>
      <rect x="18" y="24" width="32" height="32" rx="10" fill="#2b6352"/>
      <circle cx="34" cy="40" r="8" fill="none" stroke="#ffffff" stroke-width="2"/>
      <text x="60" y="39" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">E-Waste It On Me</text>
      <text x="60" y="53" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" letter-spacing="1.2" fill="#b9d8c3">SMART E-WASTE</text>
      ${sidebarItems}
      <line x1="18" y1="582" x2="192" y2="582" stroke="#2b6352" stroke-width="1.5"/>
      <text x="24" y="608" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#b9d8c3">Tersambung ke Firestore</text>
    </g>

    <!-- Header -->
    <g id="Overview_Header">
      <rect x="210" y="0" width="1130" height="58" rx="0" fill="#ffffff"/>
      <line x1="210" y1="58" x2="1340" y2="58" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="240" y="35" font-family="Plus Jakarta Sans, sans-serif" font-size="13" fill="#5a6c63">Workspace / <tspan font-weight="700" fill="#174c3c">Overview</tspan></text>
      <rect x="1030" y="14" width="160" height="30" rx="9" fill="#f4f8f4" stroke="#dbe7de" stroke-width="1.2"/>
      <text x="1046" y="33" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#174c3c">Petugas Drop-off</text>
      <rect x="1202" y="14" width="110" height="30" rx="9" fill="#174c3c"/>
      <text x="1257" y="33" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">Masuk Google</text>
    </g>

    <!-- Page Title -->
    <text x="240" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="#2f805b">02 · DESKTOP OVERVIEW (1440×900)</text>
    <text x="240" y="122" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#174c3c">Ringkasan Operasional E-Waste</text>
    <rect x="1160" y="90" width="152" height="38" rx="11" fill="#174c3c"/>
    <text x="1236" y="114" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#ffffff">+ Setor Limbah</text>

    <!-- 4 KPI Tiles -->
    <g id="Overview_KPIs" transform="translate(240, 142)">
      <rect x="0" y="0" width="256" height="92" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="18" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Total Limbah Terkelola</text>
      <text x="18" y="59" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#174c3c">2.840 kg</text>
      <text x="18" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#2f805b">+18,4% dibanding bulan lalu</text>

      <rect x="272" y="0" width="256" height="92" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="290" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Setoran Bulan Ini</text>
      <text x="290" y="59" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#174c3c">128</text>
      <text x="290" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#5a6c63">114 terverifikasi · 14 menunggu</text>

      <rect x="544" y="0" width="256" height="92" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="562" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Manifest Aktif</text>
      <text x="562" y="59" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#174c3c">08</text>
      <text x="562" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#8a6510">3 armada dalam perjalanan</text>

      <rect x="816" y="0" width="256" height="92" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="834" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Saldo Poin Warga</text>
      <text x="834" y="59" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#174c3c">1.250</text>
      <text x="834" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#5a6c63">Siap ditukar voucher mitra</text>
    </g>

    <!-- Chart Card -->
    <g id="Overview_BarChart" transform="translate(240, 252)">
      <rect x="0" y="0" width="528" height="236" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="20" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Tren Pengumpulan 6 Bulan Terakhir (kg)</text>
      <line x1="28" y1="188" x2="500" y2="188" stroke="#dbe7de" stroke-width="1.2"/>
      ${bars}
    </g>

    <!-- Recent Activity -->
    <g id="Overview_Activity" transform="translate(784, 252)">
      <rect x="0" y="0" width="528" height="236" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="20" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Aktivitas Terbaru</text>

      <circle cx="30" cy="64" r="5" fill="#2f805b"/>
      <text x="46" y="68" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#20352b">STR-2026-088 diverifikasi · 18,4 kg</text>
      <text x="508" y="68" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#5a6c63">10:14</text>
      <line x1="20" y1="86" x2="508" y2="86" stroke="#edf2ed" stroke-width="1.2"/>

      <circle cx="30" cy="112" r="5" fill="#efc45c"/>
      <text x="46" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#20352b">MF-0088 berangkat menuju Smelter</text>
      <text x="508" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#5a6c63">09:45</text>
      <line x1="20" y1="134" x2="508" y2="134" stroke="#edf2ed" stroke-width="1.2"/>

      <circle cx="30" cy="160" r="5" fill="#2f805b"/>
      <text x="46" y="164" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#20352b">Batch BTH-041 selesai · 92% logam pulih</text>
      <text x="508" y="164" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#5a6c63">08:30</text>
      <line x1="20" y1="182" x2="508" y2="182" stroke="#edf2ed" stroke-width="1.2"/>

      <circle cx="30" cy="208" r="5" fill="#174c3c"/>
      <text x="46" y="212" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#20352b">Audit KLH PT Daur Hijau: Memenuhi Syarat</text>
      <text x="508" y="212" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#5a6c63">Kemarin</text>
    </g>

    <!-- Manifest Table -->
    <g id="Overview_Table" transform="translate(240, 504)">
      <rect x="0" y="0" width="1072" height="118" rx="14" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="20" y="28" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#5a6c63">KODE</text>
      <text x="150" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#5a6c63">TITIK ASAL</text>
      <text x="420" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#5a6c63">FASILITAS TUJUAN</text>
      <text x="720" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#5a6c63">BERAT</text>
      <text x="860" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#5a6c63">STATUS</text>
      <line x1="20" y1="38" x2="1052" y2="38" stroke="#edf2ed" stroke-width="1.5"/>

      <text x="20" y="64" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#174c3c">MF-0088</text>
      <text x="150" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#20352b">Kediri Kota — Bank Sampah</text>
      <text x="420" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#20352b">PT Daur Hijau Nusantara</text>
      <text x="720" y="64" font-family="IBM Plex Mono, monospace" font-size="12.5" fill="#20352b">84,0 kg</text>
      <text x="860" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#8a6510">Dalam Perjalanan</text>
      <line x1="20" y1="78" x2="1052" y2="78" stroke="#edf2ed" stroke-width="1.2"/>

      <text x="20" y="102" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#174c3c">MF-0087</text>
      <text x="150" y="102" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#20352b">Drop-off Pare Sentra</text>
      <text x="420" y="102" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#20352b">Smelter Logam Mulia Jatim</text>
      <text x="720" y="102" font-family="IBM Plex Mono, monospace" font-size="12.5" fill="#20352b">62,5 kg</text>
      <text x="860" y="102" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#174c3c">Diterima Sesuai</text>
    </g>
  </g>

  <!-- ================= ARTBOARD 3: SETOR LIMBAH & MAP ================= -->
  <g id="Artboard_03_Setor_Limbah" transform="translate(60, 796)">
    <rect x="0" y="0" width="1040" height="960" rx="20" fill="#f4f8f4" stroke="#dbe7de" stroke-width="2"/>
    <text x="40" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.6" fill="#2f805b">03 · SETOR LIMBAH &amp; PETA DROP-OFF</text>
    <text x="40" y="74" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#174c3c">Formulir Penyetoran Perangkat Elektronik</text>

    <!-- Form Card -->
    <g id="Setor_Form" transform="translate(40, 102)">
      <rect x="0" y="0" width="460" height="790" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="28" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#174c3c">Detail Perangkat</text>

      <text x="28" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#3f574c">Titik Drop-off Terdekat</text>
      <rect x="28" y="88" width="404" height="44" rx="12" fill="#fcfdfb" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="44" y="115" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" fill="#20352b">Kediri Kota — Bank Sampah Sentra</text>

      <text x="28" y="164" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#3f574c">Kategori Limbah B3</text>
      <rect x="28" y="174" width="404" height="44" rx="12" fill="#fcfdfb" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="44" y="201" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" fill="#20352b">B107d · Laptop, PCB &amp; Baterai Litium</text>

      <text x="28" y="250" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#3f574c">Deskripsi Perangkat</text>
      <rect x="28" y="260" width="404" height="44" rx="12" fill="#fcfdfb" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="44" y="287" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" fill="#20352b">Laptop Lenovo 14 inci mati total (1 unit)</text>

      <text x="28" y="336" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#3f574c">Estimasi Berat (kg)</text>
      <rect x="28" y="346" width="192" height="44" rx="12" fill="#fcfdfb" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="44" y="373" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#174c3c">2,4 kg</text>

      <text x="240" y="336" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#3f574c">Estimasi Poin</text>
      <rect x="240" y="346" width="192" height="44" rx="12" fill="#e5f2e9" stroke="#cce2d3" stroke-width="1.5"/>
      <text x="256" y="373" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#174c3c">+120 pts</text>

      <!-- Safety Notice -->
      <rect x="28" y="420" width="404" height="84" rx="12" fill="#fff6dc" stroke="#f2e2b2" stroke-width="1.5"/>
      <text x="46" y="448" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#7a5c14">Prosedur Keselamatan Penyetoran</text>
      <text x="46" y="470" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#735714">Pastikan data pribadi telah dihapus. Baterai kembung</text>
      <text x="46" y="488" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#735714">atau retak wajib dibungkus terpisah sebelum diserahkan.</text>

      <!-- Checkbox -->
      <rect x="28" y="530" width="20" height="20" rx="5" fill="#174c3c"/>
      <path d="M33 540 L37 544 L43 536" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
      <text x="58" y="545" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600" fill="#20352b">Saya mengonfirmasi data perangkat sudah dihapus</text>

      <!-- Summary Box -->
      <rect x="28" y="582" width="404" height="96" rx="14" fill="#f4f8f4" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="46" y="612" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#5a6c63">Total Berat Estimasi</text>
      <text x="414" y="612" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#174c3c">2,4 kg</text>
      <text x="46" y="638" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#5a6c63">Emisi CO2 Dihemat</text>
      <text x="414" y="638" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2f805b">1,68 kg CO2</text>
      <text x="46" y="664" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#5a6c63">Status Awal</text>
      <text x="414" y="664" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#8a6510">Menunggu Verifikasi</text>

      <!-- Submit Button -->
      <rect x="28" y="706" width="404" height="48" rx="12" fill="#174c3c"/>
      <text x="230" y="736" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="#ffffff">Simpan Setoran Limbah</text>
    </g>

    <!-- Map Panel -->
    <g id="Kediri_Map" transform="translate(524, 102)">
      <rect x="0" y="0" width="476" height="790" rx="16" fill="#edf4ee" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="24" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#174c3c">Peta Titik Drop-off — Kediri</text>

      <!-- Stylized Vector Map -->
      <rect x="24" y="58" width="428" height="430" rx="14" fill="#e5f0e7" stroke="#cce2d3" stroke-width="1.5"/>
      <!-- River Brantas -->
      <path d="M168 58 C180 180, 148 250, 198 350 C222 400, 196 440, 210 488" fill="none" stroke="url(#mapWater)" stroke-width="26" stroke-linecap="round"/>
      <!-- Roads -->
      <path d="M24 180 L452 204 M24 316 L452 290 M110 58 L138 488 M320 58 L350 488" fill="none" stroke="#ffffff" stroke-width="7"/>
      <path d="M24 252 L452 252" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="10 6"/>

      <!-- Pin 1: Kediri Kota -->
      <g id="Pin_Kediri_Kota" transform="translate(212, 232)">
        <circle cx="0" cy="0" r="18" fill="#174c3c" opacity="0.16"/>
        <circle cx="0" cy="0" r="11" fill="#174c3c"/>
        <circle cx="0" cy="0" r="4" fill="#ffffff"/>
        <rect x="16" y="-14" width="122" height="28" rx="8" fill="#ffffff" stroke="#dbe7de" stroke-width="1.2"/>
        <text x="26" y="4" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#174c3c">Kediri Kota (62%)</text>
      </g>

      <!-- Pin 2: Pare -->
      <g id="Pin_Pare" transform="translate(342, 166)">
        <circle cx="0" cy="0" r="10" fill="#2f805b"/>
        <circle cx="0" cy="0" r="3.5" fill="#ffffff"/>
        <rect x="-78" y="-36" width="84" height="26" rx="8" fill="#ffffff" stroke="#dbe7de" stroke-width="1.2"/>
        <text x="-36" y="-19" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#174c3c">Pare (45%)</text>
      </g>

      <!-- Pin 3: Mojoroto -->
      <g id="Pin_Mojoroto" transform="translate(116, 326)">
        <circle cx="0" cy="0" r="10" fill="#efc45c" stroke="#8a6510" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="3.5" fill="#7a5c14"/>
        <rect x="-42" y="16" width="112" height="26" rx="8" fill="#ffffff" stroke="#dbe7de" stroke-width="1.2"/>
        <text x="14" y="33" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#8a6510">Mojoroto (88%)</text>
      </g>

      <!-- Station Cards below Map -->
      <g id="Station_List" transform="translate(24, 514)">
        <rect x="0" y="0" width="428" height="74" rx="12" fill="#ffffff" stroke="#174c3c" stroke-width="1.8"/>
        <text x="16" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Kediri Kota — Bank Sampah Sentra</text>
        <text x="16" y="46" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Jl. Hayam Wuruk No. 18 · Buka 08:00–16:00</text>
        <text x="412" y="38" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2f805b">Aktif</text>

        <rect x="0" y="88" width="428" height="74" rx="12" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
        <text x="16" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Drop-off Pare Sentra</text>
        <text x="16" y="134" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Jl. PK Bangsa No. 42 · Buka 09:00–15:30</text>
        <text x="412" y="126" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2f805b">Aktif</text>

        <rect x="0" y="176" width="428" height="74" rx="12" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
        <text x="16" y="202" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Pos Mojoroto — Kampus</text>
        <text x="16" y="222" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" fill="#5a6c63">Jl. Veteran No. 7 · Hampir penuh</text>
        <text x="412" y="214" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#8a6510">88%</text>
      </g>
    </g>
  </g>

  <!-- ================= ARTBOARD 4: LACAK MANIFEST ================= -->
  <g id="Artboard_04_Lacak_Manifest" transform="translate(1160, 796)">
    <rect x="0" y="0" width="1040" height="960" rx="20" fill="#f4f8f4" stroke="#dbe7de" stroke-width="2"/>
    <text x="40" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.6" fill="#2f805b">04 · LACAK MANIFEST (CHAIN OF CUSTODY)</text>
    <text x="40" y="74" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#174c3c">Pelacakan Perjalanan Limbah B3</text>

    <!-- Search Bar -->
    <rect x="40" y="98" width="760" height="46" rx="12" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
    <text x="60" y="126" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#174c3c">MF-0088</text>
    <rect x="816" y="98" width="184" height="46" rx="12" fill="#174c3c"/>
    <text x="908" y="126" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">Lacak Manifest</text>

    <!-- Hero Manifest Card -->
    <g id="Manifest_Hero" transform="translate(40, 164)">
      <rect x="0" y="0" width="960" height="232" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="32" y="40" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#2f805b">MANIFEST AKTIF · TERSEGEL</text>
      <text x="32" y="76" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#174c3c">MF-0088 · 84 kg</text>
      <text x="32" y="102" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" fill="#5a6c63">Kediri Kota (Bank Sampah Sentra) → PT Daur Hijau Nusantara (Sidoarjo)</text>
      <text x="928" y="66" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#8a6510">Dalam Perjalanan</text>
      <text x="928" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#5a6c63">Kurir: Budi Santoso</text>
    </g>

    <!-- 5-Step Progress Rail -->
    <g id="Manifest_Steps">
      ${steps}
    </g>

    <!-- Sealed Containers -->
    <g id="Sealed_Containers" transform="translate(40, 424)">
      <rect x="0" y="0" width="960" height="222" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="32" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#174c3c">Wadah Tersegel di Dalam Armada</text>

      <rect x="32" y="58" width="434" height="132" rx="14" fill="#f4f8f4" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="52" y="88" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#174c3c">WDH-KDR-88A</text>
      <text x="446" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2f805b">48,0 kg</text>
      <text x="52" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#5a6c63">Kategori: B107d — Laptop, PCB &amp; Server</text>
      <text x="52" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#5a6c63">Segel pengaman nomor #SG-90814 utuh</text>
      <text x="52" y="168" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#174c3c">Tersegel · Terverifikasi</text>

      <rect x="494" y="58" width="434" height="132" rx="14" fill="#f4f8f4" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="514" y="88" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#174c3c">WDH-KDR-88B</text>
      <text x="908" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2f805b">36,0 kg</text>
      <text x="514" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" fill="#5a6c63">Kategori: A102d — Baterai Litium &amp; Aki</text>
      <text x="514" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#5a6c63">Segel pengaman nomor #SG-90815 utuh</text>
      <text x="514" y="168" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#174c3c">Tersegel · Wadah Tahan Api</text>
    </g>

    <!-- Audit Log Timeline -->
    <g id="Manifest_Timeline" transform="translate(40, 668)">
      <rect x="0" y="0" width="960" height="240" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="32" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#174c3c">Log Serah Terima (Chain of Custody)</text>

      <line x1="48" y1="74" x2="48" y2="196" stroke="#dbe7de" stroke-width="2"/>

      <circle cx="48" cy="80" r="6" fill="#efc45c" stroke="#8a6510" stroke-width="1.5"/>
      <text x="72" y="84" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Armada B3 berangkat dari Kediri Kota</text>
      <text x="928" y="84" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#5a6c63">14 Des · 11:05</text>

      <circle cx="48" cy="134" r="6" fill="#2f805b"/>
      <text x="72" y="138" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Segel pengaman #SG-90814 &amp; #SG-90815 dipasang</text>
      <text x="928" y="138" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#5a6c63">14 Des · 10:20</text>

      <circle cx="48" cy="188" r="6" fill="#174c3c"/>
      <text x="72" y="192" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#174c3c">Penimbangan awal selesai: 84,0 kg sesuai setoran</text>
      <text x="928" y="192" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#5a6c63">14 Des · 09:40</text>
    </g>
  </g>

  <!-- ================= ARTBOARD 5: MOBILE REWARD ================= -->
  <g id="Artboard_05_Mobile_Reward" transform="translate(2260, 796)">
    <rect x="0" y="0" width="480" height="960" rx="20" fill="#e5f2e9" stroke="#cce2d3" stroke-width="2"/>
    <text x="240" y="42" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="1.5" fill="#2f805b">05 · MOBILE (390×844)</text>

    <!-- Phone Body -->
    <g id="Mobile_Phone_Frame" transform="translate(45, 68)">
      <rect x="0" y="0" width="390" height="844" rx="40" fill="#f4f8f4" stroke="#174c3c" stroke-width="8"/>
      <!-- Status Bar -->
      <rect x="145" y="12" width="100" height="22" rx="11" fill="#174c3c"/>
      <text x="34" y="30" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#174c3c">09:41</text>

      <!-- Top Greeting -->
      <text x="24" y="78" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#2f805b">POIN &amp; REWARD</text>
      <text x="24" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#174c3c">Halo, Jeanette</text>

      <!-- Gradient Points Card -->
      <rect x="24" y="126" width="342" height="156" rx="22" fill="url(#forestCardGrad)"/>
      <text x="48" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="500" fill="#b9d8c3">Saldo Poin Tersedia</text>
      <text x="48" y="206" font-family="IBM Plex Mono, monospace" font-size="38" font-weight="700" fill="#ffffff">1.250 pts</text>
      <line x1="48" y1="226" x2="342" y2="226" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1"/>
      <text x="48" y="256" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#dcebe0">CO2 dihemat: <tspan font-family="IBM Plex Mono, monospace" font-weight="700" fill="#efc45c">86,4 kg</tspan></text>

      <!-- Vouchers -->
      <text x="24" y="318" font-family="Plus Jakarta Sans, sans-serif" font-size="14.5" font-weight="700" fill="#174c3c">Tukar Hadiah</text>

      <rect x="24" y="334" width="342" height="82" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="42" y="364" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Voucher Pulsa Rp 50.000</text>
      <text x="42" y="384" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#2f805b">500 pts</text>
      <rect x="272" y="356" width="76" height="36" rx="10" fill="#174c3c"/>
      <text x="310" y="379" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Tukar</text>

      <rect x="24" y="428" width="342" height="82" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="42" y="458" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Saldo E-Wallet Rp 25.000</text>
      <text x="42" y="478" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#2f805b">300 pts</text>
      <rect x="272" y="450" width="76" height="36" rx="10" fill="#174c3c"/>
      <text x="310" y="473" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Tukar</text>

      <rect x="24" y="522" width="342" height="82" rx="16" fill="#ffffff" stroke="#dbe7de" stroke-width="1.5"/>
      <text x="42" y="552" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Donasi 2 Bibit Pohon</text>
      <text x="42" y="572" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#2f805b">200 pts</text>
      <rect x="272" y="544" width="76" height="36" rx="10" fill="#e5f2e9"/>
      <text x="310" y="567" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#174c3c">Tukar</text>

      <!-- Dropoff Schedule Card -->
      <rect x="24" y="622" width="342" height="114" rx="16" fill="#fff6dc" stroke="#f2e2b2" stroke-width="1.5"/>
      <text x="42" y="652" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#7a5c14">JADWAL DROP-OFF TERDEKAT</text>
      <text x="42" y="678" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#174c3c">Kediri Kota — Bank Sampah</text>
      <text x="42" y="700" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#735714">Senin–Sabtu · 08:00–16:00 WIB</text>
      <text x="42" y="720" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#2f805b">Kapasitas tersedia 38%</text>

      <!-- Bottom Nav -->
      <rect x="4" y="768" width="382" height="72" rx="34" fill="#ffffff"/>
      <line x1="20" y1="768" x2="370" y2="768" stroke="#dbe7de" stroke-width="1.2"/>
      <text x="64" y="810" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="500" fill="#5a6c63">Beranda</text>
      <text x="150" y="810" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="500" fill="#5a6c63">Setor</text>
      <text x="240" y="810" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="500" fill="#5a6c63">Lacak</text>
      <text x="326" y="810" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#174c3c">Reward</text>
    </g>
  </g>
</svg>`;
}
