import { useState } from 'react';
import { Check, Copy, Download, Link2, RefreshCw, Unlink } from 'lucide-react';
import { useEwaste } from '../context/EwasteContext';
import colabNotebook from '../data/colabNotebook.json';
import {
  NoticeBox,
  PageHeader,
  StatTile,
  formatNumber,
  inputCls,
  labelCls,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

const API_ENDPOINTS = [
  { method: 'GET', path: '/api/health', desc: 'Cek status server & jumlah baris ke-12 tabel SQLite' },
  { method: 'GET', path: '/api/bootstrap', desc: 'Muat seluruh 12 entitas beserta detail relasional' },
  { method: 'GET', path: '/api/tables/{table_name}', desc: 'Baca isi satu tabel langsung dari SQLite' },
  { method: 'GET', path: '/api/views/{view_name}', desc: 'Jalankan SQL View laporan (4 view tersedia)' },
  { method: 'POST', path: '/api/setoran', desc: 'Simpan TRANSAKSI_SETORAN + DETAIL_SETORAN (atomic)' },
  { method: 'PATCH', path: '/api/setoran/{id}/verifikasi', desc: 'Jalankan sp_verifikasi_setoran + update poin & beban station' },
  { method: 'POST', path: '/api/manifest', desc: 'Buat MANIFEST_PENGANGKUTAN + DETAIL_MANIFEST' },
  { method: 'PATCH', path: '/api/manifest/{id}/terima', desc: 'Jalankan sp_terima_manifest + deteksi SELISIH_BERAT' },
  { method: 'POST', path: '/api/batch', desc: 'Input BATCH_PEMBONGKARAN (dijaga SQL Trigger massa)' },
  { method: 'POST', path: '/api/audit', desc: 'Catat hasil inspeksi AUDIT_KEPATUHAN' },
  { method: 'POST', path: '/api/reward/tukar', desc: 'Jalankan sp_tukar_poin + potong saldo atomik' },
];

const SQL_VIEWS_SNIPPET = `CREATE VIEW v_rantai_pengawasan_manifest AS
SELECT
    mp.kode_manifest,
    td.nama_lokasi AS titik_asal,
    f.nama_perusahaan AS fasilitas_tujuan,
    p.nama_lengkap AS kurir,
    mp.berat_kirim_kg,
    mp.berat_terima_kg,
    ROUND(COALESCE(mp.berat_terima_kg, mp.berat_kirim_kg) - mp.berat_kirim_kg, 2) AS selisih_kg,
    mp.status_manifest
FROM MANIFEST_PENGANGKUTAN mp
JOIN TITIK_DROPOFF td ON td.id_titik = mp.id_titik_asal
JOIN FASILITAS_DAUR_ULANG f ON f.id_fasilitas = mp.id_fasilitas_tujuan
JOIN PETUGAS_OPERATOR p ON p.id_petugas = mp.id_kurir;

CREATE TRIGGER trg_validasi_batch_massa
BEFORE INSERT ON BATCH_PEMBONGKARAN
WHEN (NEW.logam_pulih_kg + NEW.residu_b3_kg) > (NEW.berat_masuk_kg + 0.01)
BEGIN
    SELECT RAISE(ABORT, 'Total logam pulih + residu B3 melebihi berat masuk.');
END;`;

const SQL_DDL_SNIPPET = `PRAGMA foreign_keys = ON;

CREATE TABLE TRANSAKSI_SETORAN (
    id_setoran             TEXT PRIMARY KEY,
    kode_setoran           TEXT NOT NULL UNIQUE,
    id_masyarakat          TEXT NOT NULL,
    id_titik               TEXT NOT NULL,
    id_petugas_verifikator TEXT,
    waktu_setor            TEXT NOT NULL,
    total_berat_kg         REAL NOT NULL CHECK (total_berat_kg > 0),
    total_poin_didapat     INTEGER NOT NULL DEFAULT 0 CHECK (total_poin_didapat >= 0),
    status                 TEXT NOT NULL CHECK (status IN ('MENUNGGU','TERVERIFIKASI','DITOLAK')),
    FOREIGN KEY (id_masyarakat) REFERENCES MASYARAKAT(id_masyarakat),
    FOREIGN KEY (id_titik) REFERENCES TITIK_DROPOFF(id_titik),
    FOREIGN KEY (id_petugas_verifikator) REFERENCES PETUGAS_OPERATOR(id_petugas)
);

-- Seluruh 12 tabel lengkap + 5+ data sampel tersedia di file notebook .ipynb`;

export function ColabBackendPage() {
  const {
    colabUrl,
    colabConnected,
    colabTableCounts,
    connectColab,
    disconnectColab,
    syncFromColab,
    isBusy,
    showToast,
  } = useEwaste();
  const [urlInput, setUrlInput] = useState(colabUrl);
  const [tab, setTab] = useState<'endpoints' | 'views' | 'ddl'>('endpoints');
  const [copied, setCopied] = useState(false);

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    await connectColab(urlInput);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast('Cuplikan kode disalin.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Gagal menyalin kode.', 'warn');
    }
  };

  const handleDownloadNotebook = () => {
    const json = JSON.stringify(colabNotebook, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'E_Waste_It_On_Me_Backend.ipynb';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('File E_Waste_It_On_Me_Backend.ipynb berhasil diunduh.');
  };

  const totalRows = colabTableCounts
    ? Object.values(colabTableCounts).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div>
      <PageHeader
        eyebrow="Google Colab · Drive + FastAPI + pyngrok"
        title="Backend Google Colab"
        description="Notebook berstruktur sama seperti DIVA: mount Google Drive, install.txt, server.py (FastAPI + SQLite 12 tabel), dan tunnel publik pyngrok."
        action={
          <button
            type="button"
            onClick={handleDownloadNotebook}
            className={primaryBtnCls}
          >
            <Download className="w-4 h-4" />
            Unduh Notebook (.ipynb)
          </button>
        }
      />

      <div className="mb-5">
        <NoticeBox tone="mint">
          Notebook <strong className="font-mono">E_Waste_It_On_Me_Backend.ipynb</strong> disusun
          mengikuti alur Colab DIVA: mount Google Drive (<span className="font-mono">/content/drive/MyDrive/E-Waste-It-On-Me</span>),
          instalasi lewat <span className="font-mono">install.txt</span>, file backend{' '}
          <span className="font-mono">database.py</span> + <span className="font-mono">server.py</span>,
          lalu tunnel <span className="font-mono">pyngrok</span>. Simpan token di{' '}
          <strong>Colab Secrets</strong> bernama <span className="font-mono">NGROK_AUTHTOKEN</span>.
        </NoticeBox>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        <div className="lg:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-1">
            Hubungkan ke server Google Colab
          </h2>
          <p className="text-xs text-[#5a6c63] mb-4">
            Tempel URL publik <span className="font-mono">https://....ngrok-free.app</span> dari
            output cell ngrok di notebook Colab untuk mengalihkan baca/tulis data ke SQLite di
            Google Drive.
          </p>

          <form onSubmit={(e) => void handleConnect(e)} className="space-y-3.5">
            <div>
              <label className={labelCls}>URL publik API Colab (ngrok)</label>
              <input
                type="url"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://contoh-subdomain.ngrok-free.app"
                className={`${inputCls} font-mono`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button type="submit" disabled={isBusy} className={primaryBtnCls}>
                <Link2 className="w-4 h-4" />
                {colabConnected ? 'Hubungkan ulang' : 'Tes & Hubungkan'}
              </button>
              {colabConnected ? (
                <>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void syncFromColab()}
                    className={softBtnCls}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Sinkronkan data
                  </button>
                  <button
                    type="button"
                    onClick={disconnectColab}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#dbe7de] text-[#5a6c63] text-sm font-semibold hover:bg-[#f4f8f4] cursor-pointer"
                  >
                    <Unlink className="w-4 h-4" />
                    Putuskan
                  </button>
                </>
              ) : null}
            </div>
          </form>

          {colabConnected && colabTableCounts ? (
            <div className="mt-5 pt-5 border-t border-[#edf2ed]">
              <p className="text-xs font-bold text-[#174c3c] mb-3">
                Terhubung ke SQLite Colab · Total {formatNumber(totalRows)} baris pada{' '}
                {Object.keys(colabTableCounts).length} tabel
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(colabTableCounts).map(([tbl, cnt]) => (
                  <div
                    key={tbl}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#f4f8f4] text-xs font-mono"
                  >
                    <span className="truncate text-[#3f574c]">{tbl}</span>
                    <span className="font-bold text-[#174c3c] ml-2 tabular-nums">{cnt}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">Cara menjalankan di Colab</h2>
          <ol className="space-y-3 text-sm text-[#3f574c] list-decimal list-inside">
            <li>
              Klik <strong>Unduh Notebook (.ipynb)</strong> di pojok kanan atas halaman ini.
            </li>
            <li>
              Buka <strong>Google Colab</strong> → <em>File &gt; Upload notebook</em> → unggah{' '}
              <span className="font-mono text-xs">E_Waste_It_On_Me_Backend.ipynb</span>.
            </li>
            <li>
              Tambahkan <span className="font-mono text-xs">NGROK_AUTHTOKEN</span> di panel{' '}
              <strong>Secrets</strong> (ikon kunci di kiri) lalu klik{' '}
              <strong>Runtime &gt; Run all</strong>.
            </li>
            <li>
              Salin <strong>URL API Publik</strong> dari output ngrok, tempel ke kolom di samping,
              lalu klik <strong>Tes &amp; Hubungkan</strong>.
            </li>
          </ol>
          <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-[#edf2ed]">
            <StatTile label="Tabel SQL" value="12" hint="Dengan FK & CHECK" />
            <StatTile label="SQL Views" value="04" hint="Siap lampiran laporan" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#edf2ed] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-[#f4f8f4] rounded-xl">
            <button
              type="button"
              onClick={() => setTab('endpoints')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'endpoints'
                  ? 'bg-white text-[#174c3c]'
                  : 'text-[#5a6c63] hover:text-[#174c3c]'
              }`}
            >
              Endpoint REST API
            </button>
            <button
              type="button"
              onClick={() => setTab('views')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'views'
                  ? 'bg-white text-[#174c3c]'
                  : 'text-[#5a6c63] hover:text-[#174c3c]'
              }`}
            >
              SQL View & Trigger
            </button>
            <button
              type="button"
              onClick={() => setTab('ddl')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'ddl'
                  ? 'bg-white text-[#174c3c]'
                  : 'text-[#5a6c63] hover:text-[#174c3c]'
              }`}
            >
              Contoh DDL SQL
            </button>
          </div>

          {tab !== 'endpoints' ? (
            <button
              type="button"
              onClick={() =>
                void handleCopy(tab === 'views' ? SQL_VIEWS_SNIPPET : SQL_DDL_SNIPPET)
              }
              className={softBtnCls}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Disalin' : 'Salin SQL'}
            </button>
          ) : null}
        </div>

        {tab === 'endpoints' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                  <th className="py-3 px-5">Method</th>
                  <th className="py-3 px-4">Endpoint</th>
                  <th className="py-3 px-5">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf2ed]">
                {API_ENDPOINTS.map((ep) => (
                  <tr key={ep.path} className="hover:bg-[#f9fcf9]">
                    <td className="py-3 px-5 font-mono text-xs font-bold text-[#174c3c]">
                      {ep.method}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#2f805b]">{ep.path}</td>
                    <td className="py-3 px-5 text-xs text-[#3f574c]">{ep.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <pre className="p-5 bg-[#f7faf7] text-xs font-mono text-[#20352b] overflow-x-auto leading-relaxed">
            {tab === 'views' ? SQL_VIEWS_SNIPPET : SQL_DDL_SNIPPET}
          </pre>
        )}
      </div>
    </div>
  );
}
