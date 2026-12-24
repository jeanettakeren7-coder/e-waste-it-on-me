import React, { useState } from 'react';
import { useEwaste } from '../context/EwasteContext';
import {
  PageHeader,
  StatusText,
  formatKg,
  formatNumber,
  inputCls,
  labelCls,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

export function DropoffPage() {
  const { data, verifySetoran, isBusy } = useEwaste();
  const pendingList = data.transaksiSetoran.filter((s) => s.status === 'MENUNGGU');
  const [selectedId, setSelectedId] = useState(pendingList[0]?.id_setoran || '');
  const [beratTerukur, setBeratTerukur] = useState('2.1');
  const [idPetugas, setIdPetugas] = useState(
    data.petugasOperator.find((p) => p.peran === 'PETUGAS_DROPOFF')?.id_petugas ||
      data.petugasOperator[0]?.id_petugas ||
      'PTG-001',
  );

  const selectedSetoran =
    data.transaksiSetoran.find((s) => s.id_setoran === selectedId) || pendingList[0];

  const handleVerify = async (e: React.FormEvent, status: 'TERVERIFIKASI' | 'DITOLAK') => {
    e.preventDefault();
    if (!selectedSetoran) return;
    const berat = Math.max(0.1, Number(beratTerukur) || selectedSetoran.total_berat_kg);
    const ratio = selectedSetoran.total_berat_kg > 0 ? berat / selectedSetoran.total_berat_kg : 1;
    const poin = status === 'TERVERIFIKASI' ? Math.round(selectedSetoran.total_poin_didapat * ratio) : 0;
    await verifySetoran({
      setoran: selectedSetoran,
      beratTerukurKg: berat,
      poinFinal: poin,
      status,
      idPetugas,
    });
    setSelectedId('');
  };

  const findPj = (id: string) =>
    data.petugasOperator.find((p) => p.id_petugas === id)?.nama_lengkap || id;

  return (
    <div>
      <PageHeader
        eyebrow="Collection Points"
        title="Drop-off station"
        description="Pantau kapasitas titik penyerahan (TITIK_DROPOFF) dan verifikasi penerimaan setoran warga."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">Kapasitas station</h2>
          <div className="divide-y divide-[#edf2ed]">
            {data.titikDropoff.map((t) => {
              const pct = Math.min(100, Math.round((t.beban_saat_ini_kg / t.kapasitas_maks_kg) * 100));
              const barColor =
                pct >= 85 ? 'bg-[#d99b26]' : pct >= 65 ? 'bg-[#2f805b]' : 'bg-[#69ad82]';
              return (
                <div key={t.id_titik} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div>
                      <p className="text-sm font-bold text-[#20352b]">
                        {t.nama_lokasi} ·{' '}
                        <span className="font-mono tabular-nums text-[#174c3c]">{pct}%</span>
                      </p>
                      <p className="text-xs text-[#5a6c63] mt-0.5">
                        {t.alamat} · PJ: {findPj(t.id_petugas_pj)}
                      </p>
                    </div>
                    <StatusText status={t.status} />
                  </div>
                  <div className="w-full h-2.5 bg-[#eaf1ec] rounded-full overflow-hidden mt-2.5">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs font-mono tabular-nums text-[#5a6c63] mt-1.5">
                    {formatKg(t.beban_saat_ini_kg)} / {formatKg(t.kapasitas_maks_kg)} terpakai
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">
            Catat penerimaan & verifikasi
          </h2>
          {pendingList.length === 0 ? (
            <p className="text-sm text-[#5a6c63] py-4">
              Tidak ada transaksi setoran yang menunggu verifikasi saat ini.
            </p>
          ) : (
            <form onSubmit={(e) => void handleVerify(e, 'TERVERIFIKASI')} className="space-y-4">
              <div>
                <label className={labelCls}>Setoran menunggu verifikasi</label>
                <select
                  value={selectedSetoran?.id_setoran || ''}
                  onChange={(e) => {
                    const next = data.transaksiSetoran.find((s) => s.id_setoran === e.target.value);
                    setSelectedId(e.target.value);
                    if (next) setBeratTerukur(String(next.total_berat_kg));
                  }}
                  className={inputCls}
                >
                  {pendingList.map((s) => (
                    <option key={s.id_setoran} value={s.id_setoran}>
                      {s.kode_setoran} — {s.nama_penyetor} ({formatKg(s.total_berat_kg)})
                    </option>
                  ))}
                </select>
              </div>

              {selectedSetoran ? (
                <div className="p-3.5 rounded-xl bg-[#f7faf7] border border-[#e3ece5] text-xs space-y-1 text-[#3f574c]">
                  <p>
                    Penyetor: <strong>{selectedSetoran.nama_penyetor}</strong>
                  </p>
                  <p>
                    Estimasi awal:{' '}
                    <strong className="font-mono tabular-nums">
                      {formatKg(selectedSetoran.total_berat_kg)}
                    </strong>{' '}
                    ·{' '}
                    <strong className="font-mono tabular-nums">
                      {formatNumber(selectedSetoran.total_poin_didapat)} pts
                    </strong>
                  </p>
                  {selectedSetoran.catatan_kondisi ? (
                    <p>Catatan: {selectedSetoran.catatan_kondisi}</p>
                  ) : null}
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Berat terukur (kg)</label>
                  <input
                    type="number"
                    min={0.1}
                    step={0.1}
                    required
                    value={beratTerukur}
                    onChange={(e) => setBeratTerukur(e.target.value)}
                    className={`${inputCls} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelCls}>Petugas verifikator</label>
                  <select
                    value={idPetugas}
                    onChange={(e) => setIdPetugas(e.target.value)}
                    className={inputCls}
                  >
                    {data.petugasOperator.map((p) => (
                      <option key={p.id_petugas} value={p.id_petugas}>
                        {p.nama_lengkap}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button type="submit" disabled={isBusy} className={primaryBtnCls}>
                  Verifikasi & tambah poin
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={(e) => void handleVerify(e, 'DITOLAK')}
                  className={softBtnCls}
                >
                  Tolak setoran
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="mt-5 bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#edf2ed]">
          <h2 className="text-[15px] font-bold text-[#174c3c]">Antrean & riwayat setoran</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Kode</th>
                <th className="py-3 px-4">Penyetor</th>
                <th className="py-3 px-4">Titik Drop-off</th>
                <th className="py-3 px-4 text-right">Berat</th>
                <th className="py-3 px-4 text-right">Poin</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {data.transaksiSetoran.map((s) => (
                <tr key={s.id_setoran} className="hover:bg-[#f9fcf9]">
                  <td className="py-3 px-5 font-mono font-semibold text-[#174c3c]">
                    {s.kode_setoran}
                  </td>
                  <td className="py-3 px-4">{s.nama_penyetor}</td>
                  <td className="py-3 px-4 text-[#5a6c63]">
                    {data.titikDropoff.find((t) => t.id_titik === s.id_titik)?.nama_lokasi ||
                      s.id_titik}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">
                    {formatKg(s.total_berat_kg)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">
                    {formatNumber(s.total_poin_didapat)}
                  </td>
                  <td className="py-3 px-5">
                    <StatusText status={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
