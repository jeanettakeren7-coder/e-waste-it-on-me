import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useEwaste } from '../context/EwasteContext';
import { ManifestPengangkutan } from '../types/database';
import {
  NoticeBox,
  PageHeader,
  StatTile,
  StatusText,
  formatKg,
  inputCls,
  labelCls,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

export function TransportPage() {
  const { data, createManifest, receiveManifest, isBusy } = useEwaste();
  const [showCreate, setShowCreate] = useState(false);
  const [kode, setKode] = useState(`MF-00${90 + data.manifestPengangkutan.length}`);
  const [asal, setAsal] = useState(data.titikDropoff[0]?.id_titik || 'TD-001');
  const [tujuan, setTujuan] = useState(data.fasilitasDaurUlang[0]?.id_fasilitas || 'FAS-001');
  const [kurir, setKurir] = useState(
    data.petugasOperator.find((p) => p.peran === 'KURIR_B3')?.id_petugas ||
      data.petugasOperator[0]?.id_petugas ||
      'PTG-002',
  );
  const [idKategori, setIdKategori] = useState(data.kategoriEwaste[0]?.id_kategori || 'KAT-001');
  const [wadah, setWadah] = useState('WDH-KDR-90A');
  const [beratKirim, setBeratKirim] = useState('65');

  const [receiving, setReceiving] = useState<ManifestPengangkutan | null>(null);
  const [beratTerima, setBeratTerima] = useState('');

  const aktifCount = data.manifestPengangkutan.filter((m) => m.status_manifest === 'DALAM_PERJALANAN').length;
  const kurirCount = data.petugasOperator.filter((p) => p.peran === 'KURIR_B3').length;
  const selisihCount = data.manifestPengangkutan.filter((m) => m.status_manifest === 'SELISIH_BERAT').length;

  const findTitik = (id: string) =>
    data.titikDropoff.find((t) => t.id_titik === id)?.nama_lokasi.replace('Drop-off Station ', '') || id;
  const findFasilitas = (id: string) =>
    data.fasilitasDaurUlang.find((f) => f.id_fasilitas === id)?.nama_perusahaan || id;
  const findKurir = (id: string) =>
    data.petugasOperator.find((p) => p.id_petugas === id);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const rec = await createManifest({
      kode_manifest: kode.trim().toUpperCase(),
      id_titik_asal: asal,
      id_fasilitas_tujuan: tujuan,
      id_kurir: kurir,
      items: [
        {
          id_kategori: idKategori,
          kode_wadah_segel: wadah.trim() || 'WDH-SEGEL-01',
          berat_kg: Math.max(1, Number(beratKirim) || 1),
        },
      ],
    });
    if (rec) {
      setShowCreate(false);
      setKode(`MF-00${91 + data.manifestPengangkutan.length}`);
    }
  };

  const handleReceive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiving) return;
    await receiveManifest({
      manifest: receiving,
      berat_terima_kg: Math.max(0, Number(beratTerima) || 0),
    });
    setReceiving(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Authorized Logistics"
        title="Pengangkutan berizin"
        description="Penugasan kurir B3 (KURIR_B3) dan pencatatan manifest perpindahan limbah elektronik."
        action={
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className={primaryBtnCls}
          >
            <Plus className="w-4 h-4" />
            Buat Manifest
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatTile label="Manifest aktif" value={String(aktifCount).padStart(2, '0')} />
        <StatTile label="Kurir bersertifikat" value={String(kurirCount).padStart(2, '0')} />
        <StatTile label="Total manifest" value={String(data.manifestPengangkutan.length).padStart(2, '0')} />
        <StatTile label="Kasus selisih berat" value={String(selisihCount).padStart(2, '0')} />
      </div>

      {showCreate ? (
        <div className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 mb-5">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">
            Buat manifest baru (MANIFEST_PENGANGKUTAN & DETAIL_MANIFEST)
          </h2>
          <form onSubmit={(e) => void handleCreate(e)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Kode manifest</label>
              <input
                required
                value={kode}
                onChange={(e) => setKode(e.target.value)}
                className={`${inputCls} font-mono uppercase`}
              />
            </div>
            <div>
              <label className={labelCls}>Titik asal</label>
              <select value={asal} onChange={(e) => setAsal(e.target.value)} className={inputCls}>
                {data.titikDropoff.map((t) => (
                  <option key={t.id_titik} value={t.id_titik}>
                    {t.nama_lokasi}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Fasilitas tujuan</label>
              <select value={tujuan} onChange={(e) => setTujuan(e.target.value)} className={inputCls}>
                {data.fasilitasDaurUlang.map((f) => (
                  <option key={f.id_fasilitas} value={f.id_fasilitas}>
                    {f.nama_perusahaan}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Kurir B3</label>
              <select value={kurir} onChange={(e) => setKurir(e.target.value)} className={inputCls}>
                {data.petugasOperator.map((p) => (
                  <option key={p.id_petugas} value={p.id_petugas}>
                    {p.nama_lengkap} ({p.peran})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Kategori limbah & kode segel</label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={idKategori}
                  onChange={(e) => setIdKategori(e.target.value)}
                  className={inputCls}
                >
                  {data.kategoriEwaste.map((k) => (
                    <option key={k.id_kategori} value={k.id_kategori}>
                      {k.kode_limbah_b3}
                    </option>
                  ))}
                </select>
                <input
                  required
                  value={wadah}
                  onChange={(e) => setWadah(e.target.value)}
                  placeholder="WDH-01"
                  className={`${inputCls} font-mono`}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Berat kirim (kg)</label>
              <input
                type="number"
                min={1}
                step={0.1}
                required
                value={beratKirim}
                onChange={(e) => setBeratKirim(e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex gap-2.5">
              <button type="submit" disabled={isBusy} className={primaryBtnCls}>
                Simpan manifest
              </button>
              <button type="button" onClick={() => setShowCreate(false)} className={softBtnCls}>
                Batal
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {receiving ? (
        <div className="bg-white border border-[#2f805b] rounded-2xl p-5 sm:p-6 mb-5">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">
            Serah terima manifest {receiving.kode_manifest}
          </h2>
          <form onSubmit={(e) => void handleReceive(e)} className="flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1 w-full">
              <label className={labelCls}>
                Berat diterima di fasilitas (kg) · Berat kirim:{' '}
                <span className="font-mono">{formatKg(receiving.berat_kirim_kg)}</span>
              </label>
              <input
                type="number"
                min={0}
                step={0.1}
                required
                value={beratTerima}
                onChange={(e) => setBeratTerima(e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <button type="submit" disabled={isBusy} className={primaryBtnCls}>
              Konfirmasi diterima
            </button>
            <button type="button" onClick={() => setReceiving(null)} className={softBtnCls}>
              Batal
            </button>
          </form>
        </div>
      ) : null}

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden mb-5">
        <div className="px-5 py-4 border-b border-[#edf2ed]">
          <h2 className="text-[15px] font-bold text-[#174c3c]">Daftar pengangkutan</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Manifest</th>
                <th className="py-3 px-4">Kurir</th>
                <th className="py-3 px-4">No. Sertifikat</th>
                <th className="py-3 px-4">Rute</th>
                <th className="py-3 px-4 text-right">Kirim / Terima</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {data.manifestPengangkutan.map((m) => {
                const kurirInfo = findKurir(m.id_kurir);
                return (
                  <tr key={m.id_manifest} className="hover:bg-[#f9fcf9]">
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#174c3c]">
                      {m.kode_manifest}
                    </td>
                    <td className="py-3.5 px-4">{kurirInfo?.nama_lengkap || m.id_kurir}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#5a6c63]">
                      {kurirInfo?.no_sertifikat || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-[#20352b]">
                      {findTitik(m.id_titik_asal)} → {findFasilitas(m.id_fasilitas_tujuan)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs">
                      {formatKg(m.berat_kirim_kg)} /{' '}
                      {m.berat_terima_kg != null ? formatKg(m.berat_terima_kg) : '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusText status={m.status_manifest} />
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      {m.status_manifest === 'DALAM_PERJALANAN' ? (
                        <button
                          type="button"
                          onClick={() => {
                            setReceiving(m);
                            setBeratTerima(String(m.berat_kirim_kg));
                          }}
                          className="text-xs font-semibold text-[#174c3c] hover:text-[#2f805b] underline cursor-pointer"
                        >
                          Serah terima
                        </button>
                      ) : (
                        <span className="text-xs text-[#7e9188]">Tercatat</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <NoticeBox>
        Identitas, nomor sertifikat, dan nomor izin hanya data contoh. Legalitas wajib diverifikasi
        melalui dokumen dan sumber resmi yang berwenang.
      </NoticeBox>
    </div>
  );
}
