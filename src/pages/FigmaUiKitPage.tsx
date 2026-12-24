import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  Image as ImageIcon,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { NoticeBox, PageHeader, StatTile, primaryBtnCls, softBtnCls } from '../components/ui/Helpers';
import {
  COLOR_TOKENS,
  DESIGN_TOKENS_JSON,
  buildFigmaSvgBoard,
  downloadBlob,
} from '../utils/figmaExports';

interface MockupItem {
  id: string;
  title: string;
  screen: string;
  ratio: '16/9' | '4/3';
  src: string;
  alt: string;
  description: string;
}

const MOCKUPS: MockupItem[] = [
  {
    id: 'overview',
    title: 'Overview Dashboard',
    screen: 'Desktop · 1440×900',
    ratio: '16/9',
    src: '/src/assets/images/figma_dashboard_overview_1798129848651.jpg',
    alt: 'Mockup UI desktop halaman Overview E-Waste It On Me dengan KPI dan grafik pengumpulan',
    description:
      'Ringkasan volume limbah terkumpul, grafik tren 6 bulan, aktivitas terbaru, dan daftar manifest aktif.',
  },
  {
    id: 'setor',
    title: 'Setor Limbah & Peta Drop-off',
    screen: 'Desktop · 1440×900',
    ratio: '16/9',
    src: '/src/assets/images/figma_setor_limbah_1798129850799.jpg',
    alt: 'Mockup UI desktop formulir Setor Limbah dengan peta titik drop-off Kediri',
    description:
      'Formulir penyetoran perangkat elektronik dengan peringatan keselamatan B3 dan peta titik drop-off.',
  },
  {
    id: 'tracking',
    title: 'Lacak Manifest',
    screen: 'Desktop · 1440×900',
    ratio: '16/9',
    src: '/src/assets/images/figma_lacak_manifest_1798129850177.jpg',
    alt: 'Mockup UI desktop pelacakan manifest limbah elektronik dengan 5 tahap chain of custody',
    description:
      'Pelacakan rantai kustodian 5 tahap dari penyetoran, penyegelan wadah, pengiriman, hingga penerimaan fasilitas.',
  },
  {
    id: 'reward-mobile',
    title: 'Poin & Reward (Mobile)',
    screen: 'Mobile · 390×844',
    ratio: '4/3',
    src: '/src/assets/images/figma_reward_mobile_1798129850910.jpg',
    alt: 'Mockup UI mobile halaman Poin dan Reward serta jadwal drop-off terdekat',
    description:
      'Rancangan mobile untuk saldo poin warga, penukaran voucher mitra, dan jadwal drop-off terdekat.',
  },
];

const IMPORT_STEPS = [
  {
    step: '01',
    title: 'Unduh File Board SVG & Tokens',
    detail:
      'Klik tombol Unduh Figma Board (.svg) untuk mendapatkan 5 artboard vektor yang dapat diedit, serta Unduh Design Tokens (.json) untuk variabel warna dan tipografi.',
  },
  {
    step: '02',
    title: 'Seret Langsung ke Kanvas Figma',
    detail:
      'Buka file baru di Figma, lalu seret file E_Waste_It_On_Me_Figma_Board.svg ke kanvas. Semua frame, tombol, grafik, tabel, dan teks akan terbuka sebagai layer vektor.',
  },
  {
    step: '03',
    title: 'Pasang Font & Variabel Desain',
    detail:
      'Pastikan font Plus Jakarta Sans dan IBM Plex Mono aktif di Figma. Anda juga dapat mengimpor file JSON menggunakan plugin Tokens Studio untuk menyamakan token warna.',
  },
];

export function FigmaUiKitPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedMockup, setSelectedMockup] = useState<MockupItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedMockup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMockup(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMockup]);

  const handleDownloadSvg = () => {
    const svgContent = buildFigmaSvgBoard();
    downloadBlob(svgContent, 'E_Waste_It_On_Me_Figma_Board.svg', 'image/svg+xml;charset=utf-8');
    setDownloadMsg('File E_Waste_It_On_Me_Figma_Board.svg berhasil diunduh.');
    window.setTimeout(() => setDownloadMsg(null), 3500);
  };

  const handleDownloadTokens = () => {
    const jsonContent = JSON.stringify(DESIGN_TOKENS_JSON, null, 2);
    downloadBlob(jsonContent, 'E_Waste_It_On_Me_Design_Tokens.json', 'application/json;charset=utf-8');
    setDownloadMsg('File E_Waste_It_On_Me_Design_Tokens.json berhasil diunduh.');
    window.setTimeout(() => setDownloadMsg(null), 3500);
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {
      /* fallback silently */
    });
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Design System & Hand-off"
        title="UI Kit Figma"
        description="Kumpulan referensi visual, token desain, dan board vektor editable untuk langsung diimpor ke Figma."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={handleDownloadTokens} className={softBtnCls}>
              <FileCode2 className="w-4 h-4" />
              Unduh Design Tokens (.json)
            </button>
            <button type="button" onClick={handleDownloadSvg} className={primaryBtnCls}>
              <Download className="w-4 h-4" />
              Unduh Figma Board (.svg)
            </button>
          </div>
        }
      />

      {downloadMsg ? (
        <NoticeBox tone="mint">
          <span className="font-semibold">{downloadMsg}</span> Seret file tersebut langsung ke kanvas Figma untuk mulai mengedit.
        </NoticeBox>
      ) : (
        <NoticeBox tone="amber">
          File Figma tidak dapat dibuat langsung di dalam akun Figma Anda dari sini. Unduh file{' '}
          <strong className="font-semibold">E_Waste_It_On_Me_Figma_Board.svg</strong> di atas lalu seret ke kanvas Figma untuk mendapatkan seluruh layer vektor dengan teks Bahasa Indonesia yang bersih.
        </NoticeBox>
      )}

      {/* Ringkasan Paket */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatTile label="Artboard Vektor (.svg)" value="05" hint="Design system, 3 desktop, 1 mobile" />
        <StatTile label="Token Warna Inti" value={String(COLOR_TOKENS.length).padStart(2, '0')} hint="Siap klik untuk salin kode HEX" />
        <StatTile label="Keluarga Tipografi" value="02" hint="Plus Jakarta Sans & IBM Plex Mono" />
        <StatTile label="Referensi Mockup" value="04" hint="Pratinjau visual tata letak" />
      </div>

      {/* Galeri Mockup */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#174c3c]">Pratinjau Mockup Layar</h2>
            <p className="text-xs text-[#5a6c63] mt-0.5">
              Gambar di bawah merupakan referensi visual komposisi layar (teks kecil di dalam gambar mungkin memiliki ketidaksempurnaan raster; gunakan file <span className="font-mono">.svg</span> untuk teks akurat).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOCKUPS.map((item) => {
            const hasError = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative bg-[#e5f2e9] border-b border-[#edf2ed] group">
                  {hasError ? (
                    <div
                      className={`w-full flex flex-col items-center justify-center gap-2 text-[#5a6c63] px-6 text-center ${
                        item.ratio === '16/9' ? 'aspect-video' : 'aspect-[4/3]'
                      }`}
                    >
                      <ImageIcon className="w-8 h-8 text-[#2f805b]" />
                      <span className="text-xs font-medium">Pratinjau gambar tidak tersedia</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedMockup(item)}
                      className="block w-full text-left cursor-pointer relative overflow-hidden"
                      aria-label={`Perbesar pratinjau ${item.title}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                          item.ratio === '16/9' ? 'aspect-video' : 'aspect-[4/3]'
                        }`}
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#174c3c]/88 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Perbesar
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[15px] font-bold text-[#174c3c]">{item.title}</h3>
                      <span className="text-[11px] font-mono text-[#5a6c63] shrink-0">
                        {item.screen}
                      </span>
                    </div>
                    <p className="text-xs text-[#5a6c63] mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Palet Warna */}
      <section className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#174c3c]">Palet Warna (Color Tokens)</h2>
            <p className="text-xs text-[#5a6c63] mt-0.5">
              Klik kartu warna mana pun untuk menyalin kode HEX ke papan klip.
            </p>
          </div>
          <span className="text-xs font-mono text-[#5a6c63]">60% Sage / White · 30% Border & Ink · 10% Forest</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {COLOR_TOKENS.map((color) => {
            const isCopied = copiedHex === color.hex;
            const needsBorder =
              color.hex === '#ffffff' || color.hex === '#f4f8f4' || color.hex === '#e5f2e9';
            return (
              <button
                key={color.token}
                type="button"
                onClick={() => handleCopyHex(color.hex)}
                className="text-left border border-[#dbe7de] rounded-xl overflow-hidden hover:border-[#2f805b] transition-colors cursor-pointer bg-[#fcfdfb]"
              >
                <div
                  className={`h-16 w-full flex items-end justify-between p-2.5 ${
                    needsBorder ? 'border-b border-[#edf2ed]' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  <span
                    className="font-mono text-[11px] font-semibold uppercase"
                    style={{ color: color.textOnColor }}
                  >
                    {color.hex}
                  </span>
                  <span style={{ color: color.textOnColor }}>
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 opacity-75" />}
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-bold text-[#20352b] truncate">{color.name}</p>
                  <p className="text-[11px] text-[#5a6c63] mt-0.5 line-clamp-2">{color.usage}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tipografi & Komponen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#174c3c]">Skala Tipografi</h2>
          <div className="space-y-4 divide-y divide-[#edf2ed]">
            <div className="pt-1">
              <p className="text-[11px] font-mono text-[#5a6c63] mb-1">
                Plus Jakarta Sans · Bold 28px · Page Title
              </p>
              <p className="text-[26px] font-bold text-[#174c3c] tracking-tight leading-tight">
                Ringkasan Operasional E-Waste
              </p>
            </div>
            <div className="pt-4">
              <p className="text-[11px] font-mono text-[#5a6c63] mb-1">
                Plus Jakarta Sans · Bold 18px · Section Heading
              </p>
              <p className="text-lg font-bold text-[#20352b]">
                Formulir Penyetoran &amp; Peta Drop-off
              </p>
            </div>
            <div className="pt-4">
              <p className="text-[11px] font-mono text-[#5a6c63] mb-1">
                Plus Jakarta Sans · Regular 14px · Body Copy
              </p>
              <p className="text-sm text-[#5a6c63] leading-relaxed">
                Sistem pelacakan limbah elektronik dari penyetoran warga hingga pengolahan di fasilitas berizin KLH.
              </p>
            </div>
            <div className="pt-4">
              <p className="text-[11px] font-mono text-[#5a6c63] mb-1">
                IBM Plex Mono · Tabular Numerals · Kode &amp; Metrik
              </p>
              <p className="font-mono text-2xl font-bold text-[#174c3c] tabular-nums">
                2.840 kg · MF-0088 · 1.250 pts
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#2f805b]" />
            <h2 className="text-lg font-bold text-[#174c3c]">Cara Impor ke Figma</h2>
          </div>

          <ol className="space-y-4">
            {IMPORT_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3.5 pb-4 border-b border-[#edf2ed] last:border-b-0 last:pb-0"
              >
                <span className="font-mono text-xs font-bold text-[#174c3c] bg-[#e5f2e9] w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#20352b]">{item.title}</h3>
                  <p className="text-xs text-[#5a6c63] mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button type="button" onClick={handleDownloadSvg} className={primaryBtnCls}>
              <Download className="w-4 h-4" />
              Unduh Board .svg
            </button>
            <button type="button" onClick={handleDownloadTokens} className={softBtnCls}>
              <FileCode2 className="w-4 h-4" />
              Unduh Tokens .json
            </button>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {selectedMockup ? (
        <div
          className="fixed inset-0 z-50 bg-[#10372b]/80 p-4 sm:p-8 flex items-center justify-center"
          onClick={() => setSelectedMockup(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${selectedMockup.title}`}
        >
          <div
            className="bg-white rounded-2xl max-w-5xl w-full overflow-hidden border border-[#dbe7de]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#dbe7de]">
              <div>
                <h3 className="text-base font-bold text-[#174c3c]">{selectedMockup.title}</h3>
                <p className="text-xs font-mono text-[#5a6c63]">{selectedMockup.screen}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMockup(null)}
                className="p-2 rounded-lg text-[#5a6c63] hover:bg-[#f4f8f4] hover:text-[#174c3c] cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#f4f8f4] p-3 sm:p-5">
              <img
                src={selectedMockup.src}
                alt={selectedMockup.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain rounded-xl border border-[#dbe7de]"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
