import { Check, Search } from 'lucide-react';
import { useState } from 'react';
import { useEwaste } from '../context/EwasteContext';
import {
  NoticeBox,
  PageHeader,
  StatusText,
  formatDateTime,
  formatKg,
  inputCls,
  labelCls,
  primaryBtnCls,
} from '../components/ui/Helpers';

const STEPS = ['Setoran', 'Drop-off', 'Manifest', 'Transportasi', 'Fasilitas'];

export function TrackingPage() {
  const { data } = useEwaste();
  const [queryText, setQueryText] = useState(data.manifestPengangkutan[0]?.kode_manifest || 'MF-0088');
  const [selectedKode, setSelectedKode] = useState(
    data.manifestPengangkutan[0]?.kode_manifest || 'MF-0088',
  );

  const manifest = data.manifestPengangkutan.find(
    (m) => m.kode_manifest.toUpperCase() === selectedKode.toUpperCase(),
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedKode(queryText.trim().toUpperCase());
  };

  const completedSteps = manifest
    ? manifest.status_manifest === 'DALAM_PERJALANAN'
      ? 3
      : 5
    : 0;

  const findTitik = (id: string) =>
    data.titikDropoff.find((t) => t.id_titik === id)?.nama_lokasi || id;
  const findFasilitas = (id: string) =>
    data.fasilitasDaurUlang.find((f) => f.id_fasilitas === id)?.nama_perusahaan || id;
  const findKurir = (id: string) =>
    data.petugasOperator.find((p) => p.id_petugas === id)?.nama_lengkap || id;
  const findKategori = (id: string) =>
    data.kategoriEwaste.find((k) => k.id_kategori === id);

  return (
    <div>
      <PageHeader
        eyebrow="Chain of Custody"
        title="Lacak perjalanan limbah"
        description="Jejak perpindahan manifest B3 dari stasiun drop-off hingga diterima fasilitas pengolahan."
      />

      <div className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 mb-5">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <label className={labelCls}>ID / Kode manifest</label>
            <input
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Contoh: MF-0088"
              className={`${inputCls} font-mono uppercase`}
            />
          </div>
          <button type="submit" className={primaryBtnCls}>
            <Search className="w-4 h-4" />
            Lacak sekarang
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
          <span className="text-[#5a6c63]">Pilih cepat:</span>
          {data.manifestPengangkutan.slice(0, 6).map((m) => (
            <button
              key={m.id_manifest}
              type="button"
              onClick={() => {
                setQueryText(m.kode_manifest);
                setSelectedKode(m.kode_manifest);
              }}
              className={`font-mono px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                m.kode_manifest === selectedKode
                  ? 'bg-[#174c3c] text-white font-semibold'
                  : 'bg-[#e5f2e9] text-[#174c3c] hover:bg-[#d4e8da]'
              }`}
            >
              {m.kode_manifest}
            </button>
          ))}
        </div>

        {manifest ? (
          <div className="mt-6 pt-6 border-t border-[#edf2ed]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#174c3c] font-mono">
                  {manifest.kode_manifest} · {formatKg(manifest.berat_kirim_kg)}
                </h2>
                <p className="text-sm text-[#5a6c63] mt-0.5">
                  {findTitik(manifest.id_titik_asal)} → {findFasilitas(manifest.id_fasilitas_tujuan)} · Kurir:{' '}
                  {findKurir(manifest.id_kurir)}
                </p>
              </div>
              <StatusText status={manifest.status_manifest} />
            </div>

            {/* 5-step progress rail */}
            <div className="grid grid-cols-5 gap-2 my-8">
              {STEPS.map((label, idx) => {
                const done = idx < completedSteps;
                return (
                  <div key={label} className="flex flex-col items-center text-center relative">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2 ${
                        done
                          ? 'bg-[#174c3c] text-white'
                          : 'bg-[#e5f2e9] text-[#5a6c63]'
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span
                      className={`text-[11px] sm:text-xs font-medium ${
                        done ? 'text-[#174c3c]' : 'text-[#5a6c63]'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-y border-[#edf2ed] text-sm">
              <div>
                <p className="text-xs text-[#5a6c63]">Waktu berangkat</p>
                <p className="font-mono text-[#20352b] mt-0.5">
                  {formatDateTime(manifest.waktu_berangkat)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5a6c63]">Waktu tiba</p>
                <p className="font-mono text-[#20352b] mt-0.5">
                  {formatDateTime(manifest.waktu_tiba)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5a6c63]">Berat kirim</p>
                <p className="font-mono font-semibold text-[#174c3c] mt-0.5">
                  {formatKg(manifest.berat_kirim_kg)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5a6c63]">Berat diterima</p>
                <p className="font-mono font-semibold text-[#174c3c] mt-0.5">
                  {manifest.berat_terima_kg != null ? formatKg(manifest.berat_terima_kg) : 'Menunggu tiba'}
                </p>
              </div>
            </div>

            {manifest.status_manifest === 'SELISIH_BERAT' && manifest.berat_terima_kg != null ? (
              <div className="mt-4">
                <NoticeBox>
                  Terdeteksi selisih berat sebesar{' '}
                  <strong className="font-mono">
                    {formatKg(Math.abs(manifest.berat_kirim_kg - manifest.berat_terima_kg))}
                  </strong>{' '}
                  antara penimbangan asal dan penerimaan fasilitas. Wajib ditindaklanjuti pada berita acara serah terima.
                </NoticeBox>
              </div>
            ) : null}

            <div className="mt-5">
              <h3 className="text-sm font-bold text-[#174c3c] mb-3">
                Rincian wadah segel (DETAIL_MANIFEST)
              </h3>
              <div className="overflow-x-auto border border-[#edf2ed] rounded-xl">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#f8fbf8] border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Kode Wadah Segel</th>
                      <th className="py-2.5 px-4">Kategori E-Waste</th>
                      <th className="py-2.5 px-4">Kode B3</th>
                      <th className="py-2.5 px-4 text-right">Berat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf2ed]">
                    {(manifest.details || []).map((dm) => {
                      const kat = findKategori(dm.id_kategori);
                      return (
                        <tr key={dm.id_detail_manifest}>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[#174c3c]">
                            {dm.kode_wadah_segel}
                          </td>
                          <td className="py-2.5 px-4">{kat?.nama_kategori || dm.id_kategori}</td>
                          <td className="py-2.5 px-4 font-mono text-xs text-[#5a6c63]">
                            {kat?.kode_limbah_b3 || '—'}
                          </td>
                          <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                            {formatKg(dm.berat_kg)}
                          </td>
                        </tr>
                      );
                    })}
                    {(!manifest.details || manifest.details.length === 0) ? (
                      <tr>
                        <td colSpan={4} className="py-4 px-4 text-center text-[#5a6c63] text-xs">
                          Belum ada rincian wadah segel pada manifest ini.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <NoticeBox>
              Manifest <strong className="font-mono">{selectedKode}</strong> tidak ditemukan dalam data.
            </NoticeBox>
          </div>
        )}

        <div className="mt-5">
          <NoticeBox tone="mint">
            Berat asal dan berat diterima perlu dicocokkan saat serah terima. Selisih harus dicatat dan
            ditindaklanjuti sesuai prosedur rantai pengawasan.
          </NoticeBox>
        </div>
      </div>
    </div>
  );
}
