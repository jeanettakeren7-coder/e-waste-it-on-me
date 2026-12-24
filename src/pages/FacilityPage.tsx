import React, { useState } from 'react';
import { useEwaste } from '../context/EwasteContext';
import {
  NoticeBox,
  PageHeader,
  StatusText,
  formatDate,
  formatKg,
  inputCls,
  labelCls,
  primaryBtnCls,
} from '../components/ui/Helpers';

export function FacilityPage() {
  const { data, createBatch, isBusy } = useEwaste();
  const [kodeBatch, setKodeBatch] = useState(`PROC-02${62 + data.batchPembongkaran.length}`);
  const [idManifest, setIdManifest] = useState(
    data.manifestPengangkutan[1]?.id_manifest || data.manifestPengangkutan[0]?.id_manifest || 'MF-0087',
  );
  const [idFasilitas, setIdFasilitas] = useState(data.fasilitasDaurUlang[0]?.id_fasilitas || 'FAS-001');
  const [idTeknisi, setIdTeknisi] = useState(
    data.petugasOperator.find((p) => p.peran === 'TEKNISI_BONGKAR')?.id_petugas ||
      data.petugasOperator[0]?.id_petugas ||
      'PTG-003',
  );
  const [beratMasuk, setBeratMasuk] = useState('126');
  const [logamPulih, setLogamPulih] = useState('78');
  const [residuB3, setResiduB3] = useState('48');
  const [catatan, setCatatan] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const latestBatch = data.batchPembongkaran[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const masuk = Number(beratMasuk) || 0;
    const pulih = Number(logamPulih) || 0;
    const residu = Number(residuB3) || 0;
    if (pulih + residu > masuk + 0.01) {
      setErrorMsg('Total logam pulih + residu B3 tidak boleh melebihi berat masuk.');
      return;
    }
    setErrorMsg('');
    await createBatch({
      kode_batch: kodeBatch,
      id_manifest: idManifest,
      id_fasilitas: idFasilitas,
      id_teknisi: idTeknisi,
      tgl_proses: new Date().toISOString().slice(0, 10),
      berat_masuk_kg: masuk,
      logam_pulih_kg: pulih,
      residu_b3_kg: residu,
      catatan: catatan.trim() || null,
    });
    setKodeBatch(`PROC-02${63 + data.batchPembongkaran.length}`);
    setCatatan('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Recovery & Processing"
        title="Fasilitas pengolahan"
        description="Direktori fasilitas berizin (FASILITAS_DAUR_ULANG) serta pencatatan pemulihan material per batch."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        <div className="lg:col-span-5 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">
            Batch terbaru {latestBatch ? `· ${latestBatch.kode_batch}` : ''}
          </h2>
          {latestBatch ? (
            <div className="divide-y divide-[#edf2ed] text-sm">
              <div className="py-3 flex justify-between">
                <span className="text-[#5a6c63]">Manifest asal</span>
                <span className="font-mono font-semibold text-[#174c3c]">
                  {latestBatch.id_manifest}
                </span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#5a6c63]">Tanggal proses</span>
                <span className="font-mono">{formatDate(latestBatch.tgl_proses)}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#5a6c63]">Berat masuk</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatKg(latestBatch.berat_masuk_kg)}
                </span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#5a6c63]">Logam pulih</span>
                <span className="font-mono font-semibold text-[#2f805b] tabular-nums">
                  {formatKg(latestBatch.logam_pulih_kg)}
                </span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-[#5a6c63]">Residu B3 tercatat</span>
                <span className="font-mono font-semibold text-[#8a6510] tabular-nums">
                  {formatKg(latestBatch.residu_b3_kg)}
                </span>
              </div>
              {latestBatch.catatan ? (
                <p className="pt-3 text-xs text-[#5a6c63]">{latestBatch.catatan}</p>
              ) : null}
            </div>
          ) : (
            <p className="text-sm text-[#5a6c63]">Belum ada batch tercatat.</p>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">
            Input hasil pembongkaran (BATCH_PEMBONGKARAN)
          </h2>
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={labelCls}>Kode batch</label>
                <input
                  required
                  value={kodeBatch}
                  onChange={(e) => setKodeBatch(e.target.value)}
                  className={`${inputCls} font-mono uppercase`}
                />
              </div>
              <div>
                <label className={labelCls}>Manifest asal</label>
                <select
                  value={idManifest}
                  onChange={(e) => setIdManifest(e.target.value)}
                  className={inputCls}
                >
                  {data.manifestPengangkutan.map((m) => (
                    <option key={m.id_manifest} value={m.id_manifest}>
                      {m.kode_manifest} ({formatKg(m.berat_terima_kg ?? m.berat_kirim_kg)})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Fasilitas pengolahan</label>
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
                <label className={labelCls}>Teknisi penanggung jawab</label>
                <select
                  value={idTeknisi}
                  onChange={(e) => setIdTeknisi(e.target.value)}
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className={labelCls}>Berat masuk (kg)</label>
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  required
                  value={beratMasuk}
                  onChange={(e) => setBeratMasuk(e.target.value)}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={labelCls}>Logam pulih (kg)</label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  required
                  value={logamPulih}
                  onChange={(e) => setLogamPulih(e.target.value)}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={labelCls}>Residu B3 (kg)</label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  required
                  value={residuB3}
                  onChange={(e) => setResiduB3(e.target.value)}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Catatan proses</label>
              <textarea
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Nomor berita acara, pemisahan logam mulia/tembaga..."
                className={inputCls}
              />
            </div>

            {errorMsg ? <NoticeBox>{errorMsg}</NoticeBox> : null}

            <button type="submit" disabled={isBusy} className={primaryBtnCls}>
              Simpan catatan batch
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#edf2ed]">
          <h2 className="text-[15px] font-bold text-[#174c3c]">Daftar fasilitas daur ulang</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Perusahaan</th>
                <th className="py-3 px-4">No. Izin B3 KLH</th>
                <th className="py-3 px-4">Jenis Fasilitas</th>
                <th className="py-3 px-4">Kadaluarsa Izin</th>
                <th className="py-3 px-5">Status Kepatuhan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {data.fasilitasDaurUlang.map((f) => (
                <tr key={f.id_fasilitas} className="hover:bg-[#f9fcf9]">
                  <td className="py-3.5 px-5 font-semibold text-[#20352b]">{f.nama_perusahaan}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#5a6c63]">
                    {f.no_izin_b3_klh}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#3f574c]">
                    {f.jenis_fasilitas.replace(/_/g, ' ')}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">
                    {formatDate(f.tgl_kadaluarsa_izin)}
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusText status={f.status_kepatuhan} />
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
