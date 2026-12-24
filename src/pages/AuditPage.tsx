import React, { useState } from 'react';
import { useEwaste } from '../context/EwasteContext';
import { HasilAudit } from '../types/database';
import {
  NoticeBox,
  PageHeader,
  StatTile,
  StatusText,
  formatDate,
  inputCls,
  labelCls,
  primaryBtnCls,
} from '../components/ui/Helpers';

export function AuditPage() {
  const { data, createAudit, isBusy } = useEwaste();
  const [idFasilitas, setIdFasilitas] = useState(data.fasilitasDaurUlang[0]?.id_fasilitas || 'FAS-001');
  const [idAuditor, setIdAuditor] = useState(
    data.petugasOperator.find((p) => p.peran === 'AUDITOR_KLH')?.id_petugas ||
      data.petugasOperator[0]?.id_petugas ||
      'PTG-004',
  );
  const [emisiOk, setEmisiOk] = useState(true);
  const [tanahAirOk, setTanahAirOk] = useState(true);
  const [hasil, setHasil] = useState<HasilAudit>('MEMENUHI_SYARAT');
  const [catatan, setCatatan] = useState('');

  const patuhCount = data.fasilitasDaurUlang.filter((f) => f.status_kepatuhan === 'PATUH').length;
  const warningCount = data.fasilitasDaurUlang.filter((f) => f.status_kepatuhan !== 'PATUH').length;
  const temuanCount = data.auditKepatuhan.filter((a) => a.hasil_audit !== 'MEMENUHI_SYARAT').length;

  const findFasilitas = (id: string) =>
    data.fasilitasDaurUlang.find((f) => f.id_fasilitas === id)?.nama_perusahaan || id;
  const findAuditor = (id: string) =>
    data.petugasOperator.find((p) => p.id_petugas === id)?.nama_lengkap || id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createAudit({
      id_fasilitas: idFasilitas,
      id_auditor: idAuditor,
      tgl_audit: new Date().toISOString().slice(0, 10),
      lolos_uji_emisi_udara: emisiOk,
      lolos_uji_tanah_air: tanahAirOk,
      hasil_audit: hasil,
      catatan: catatan.trim(),
    });
    setCatatan('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Environmental Compliance"
        title="Audit & kepatuhan"
        description="Pantau kelengkapan dokumen mitra pengangkut dan pengolah melalui catatan AUDIT_KEPATUHAN."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatTile label="Mitra terdaftar" value={String(data.fasilitasDaurUlang.length).padStart(2, '0')} />
        <StatTile label="Berstatus patuh" value={String(patuhCount).padStart(2, '0')} />
        <StatTile label="Perlu pembaruan" value={String(warningCount).padStart(2, '0')} />
        <StatTile label="Temuan audit terbuka" value={String(temuanCount).padStart(2, '0')} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start mb-5">
        <div className="xl:col-span-7 bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#edf2ed]">
            <h2 className="text-[15px] font-bold text-[#174c3c]">Riwayat inspeksi kepatuhan</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                  <th className="py-3 px-5">Fasilitas</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Emisi Udara</th>
                  <th className="py-3 px-4">Tanah / Air</th>
                  <th className="py-3 px-5">Hasil Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf2ed]">
                {data.auditKepatuhan.map((a) => (
                  <tr key={a.id_audit} className="hover:bg-[#f9fcf9]">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#20352b]">{findFasilitas(a.id_fasilitas)}</p>
                      <p className="text-xs text-[#5a6c63]">
                        Auditor: {findAuditor(a.id_auditor)}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">{formatDate(a.tgl_audit)}</td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#174c3c]">
                      {a.lolos_uji_emisi_udara ? 'Lolos' : 'Tidak lolos'}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#174c3c]">
                      {a.lolos_uji_tanah_air ? 'Lolos' : 'Tidak lolos'}
                    </td>
                    <td className="py-3.5 px-5">
                      <StatusText status={a.hasil_audit} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">Catat audit kepatuhan baru</h2>
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
            <div>
              <label className={labelCls}>Fasilitas</label>
              <select
                value={idFasilitas}
                onChange={(e) => setIdFasilitas(e.target.value)}
                className={inputCls}
              >
                {data.fasilitasDaurUlang.map((f) => (
                  <option key={f.id_fasilitas} value={f.id_fasilitas}>
                    {f.nama_perusahaan}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Auditor</label>
              <select
                value={idAuditor}
                onChange={(e) => setIdAuditor(e.target.value)}
                className={inputCls}
              >
                {data.petugasOperator.map((p) => (
                  <option key={p.id_petugas} value={p.id_petugas}>
                    {p.nama_lengkap} ({p.peran})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2 py-1">
              <label className="flex items-center gap-2 text-sm text-[#20352b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={emisiOk}
                  onChange={(e) => setEmisiOk(e.target.checked)}
                  className="rounded border-[#b7c9bd] text-[#174c3c]"
                />
                Lolos uji emisi udara
              </label>
              <label className="flex items-center gap-2 text-sm text-[#20352b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={tanahAirOk}
                  onChange={(e) => setTanahAirOk(e.target.checked)}
                  className="rounded border-[#b7c9bd] text-[#174c3c]"
                />
                Lolos uji tanah / air
              </label>
            </div>
            <div>
              <label className={labelCls}>Hasil audit</label>
              <select
                value={hasil}
                onChange={(e) => setHasil(e.target.value as HasilAudit)}
                className={inputCls}
              >
                <option value="MEMENUHI_SYARAT">MEMENUHI_SYARAT</option>
                <option value="PERINGATAN">PERINGATAN</option>
                <option value="TIDAK_PATUH">TIDAK_PATUH</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Catatan inspeksi</label>
              <textarea
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Temuan teknis atau tenggat perbaikan..."
                className={inputCls}
              />
            </div>
            <button type="submit" disabled={isBusy} className={primaryBtnCls}>
              Simpan hasil audit
            </button>
          </form>
        </div>
      </div>

      <NoticeBox>
        Prototype ini tidak menyatakan mitra telah tersertifikasi KLH/BPLH. Verifikasi legalitas
        wajib dilakukan melalui dokumen dan sumber resmi terbaru.
      </NoticeBox>
    </div>
  );
}
