import React, { useMemo, useState } from 'react';
import { MapPin, Plus, Trash2 } from 'lucide-react';
import { useEwaste } from '../context/EwasteContext';
import {
  NoticeBox,
  PageHeader,
  StatusText,
  formatDateTime,
  formatKg,
  formatNumber,
  inputCls,
  labelCls,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

interface DraftItem {
  id_kategori: string;
  deskripsi_perangkat: string;
  jumlah_unit: number;
  berat_kg: number;
  konfirmasi_hapus_data: boolean;
}

const PIN_POSITIONS: Record<string, { left: string; top: string; label: string }> = {
  'TD-001': { left: '22%', top: '34%', label: 'Kediri Kota' },
  'TD-002': { left: '72%', top: '28%', label: 'Pare' },
  'TD-003': { left: '42%', top: '68%', label: 'Mojoroto' },
  'TD-004': { left: '64%', top: '62%', label: 'Pesantren' },
};

export function SetorPage() {
  const { data, currentProfile, submitSetoran, isBusy, user } = useEwaste();
  const [namaPenyetor, setNamaPenyetor] = useState(currentProfile.nama_lengkap);
  const [noTelepon, setNoTelepon] = useState(currentProfile.no_telepon || '');
  const [idTitik, setIdTitik] = useState(data.titikDropoff[0]?.id_titik || 'TD-001');
  const [catatan, setCatatan] = useState('');
  const [items, setItems] = useState<DraftItem[]>([
    {
      id_kategori: data.kategoriEwaste[0]?.id_kategori || 'KAT-001',
      deskripsi_perangkat: '',
      jumlah_unit: 1,
      berat_kg: 1.0,
      konfirmasi_hapus_data: false,
    },
  ]);
  const [lastSubmitted, setLastSubmitted] = useState<{ kode: string; poin: number } | null>(null);

  const totals = useMemo(() => {
    return items.reduce(
      (acc, it) => {
        const kat = data.kategoriEwaste.find((k) => k.id_kategori === it.id_kategori);
        const berat = Number(it.berat_kg) || 0;
        return {
          berat: acc.berat + berat,
          poin: acc.poin + Math.round(berat * (kat?.poin_per_kg ?? 0)),
          co2: acc.co2 + berat * (kat?.hemat_co2_per_kg ?? 0),
        };
      },
      { berat: 0, poin: 0, co2: 0 },
    );
  }, [items, data.kategoriEwaste]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id_kategori: data.kategoriEwaste[0]?.id_kategori || 'KAT-001',
        deskripsi_perangkat: '',
        jumlah_unit: 1,
        berat_kg: 0.5,
        konfirmasi_hapus_data: false,
      },
    ]);
  };

  const updateItem = (idx: number, patch: Partial<DraftItem>) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = items.map((it) => ({
      ...it,
      deskripsi_perangkat: it.deskripsi_perangkat.trim() || 'Perangkat elektronik bekas',
      jumlah_unit: Math.max(1, Number(it.jumlah_unit) || 1),
      berat_kg: Math.max(0.1, Number(it.berat_kg) || 0.1),
    }));
    const rec = await submitSetoran({
      nama_penyetor: namaPenyetor.trim() || currentProfile.nama_lengkap,
      no_telepon: noTelepon.trim(),
      id_titik: idTitik,
      catatan_kondisi: catatan,
      items: cleaned,
    });
    if (rec) {
      setLastSubmitted({ kode: rec.kode_setoran, poin: rec.total_poin_didapat });
      setCatatan('');
      setItems([
        {
          id_kategori: data.kategoriEwaste[0]?.id_kategori || 'KAT-001',
          deskripsi_perangkat: '',
          jumlah_unit: 1,
          berat_kg: 1.0,
          konfirmasi_hapus_data: false,
        },
      ]);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Citizen Portal"
        title="Setorkan e-waste kamu"
        description="Daftarkan perangkat bekas beserta rincian kategori B3 untuk diarahkan ke titik drop-off."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">
            Formulir setoran limbah (TRANSAKSI_SETORAN & DETAIL_SETORAN)
          </h2>

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={labelCls}>Nama penyetor</label>
                <input
                  required
                  value={namaPenyetor}
                  onChange={(e) => setNamaPenyetor(e.target.value)}
                  placeholder="Nama lengkap"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Nomor telepon</label>
                <input
                  value={noTelepon}
                  onChange={(e) => setNoTelepon(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Titik drop-off tujuan</label>
              <select
                value={idTitik}
                onChange={(e) => setIdTitik(e.target.value)}
                className={inputCls}
              >
                {data.titikDropoff.map((t) => {
                  const pct = Math.round((t.beban_saat_ini_kg / t.kapasitas_maks_kg) * 100);
                  return (
                    <option key={t.id_titik} value={t.id_titik}>
                      {t.nama_lokasi} ({pct}% terpakai · {t.status})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="pt-2 border-t border-[#edf2ed]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#174c3c]">
                  Rincian perangkat ({items.length} item)
                </span>
                <button type="button" onClick={addItem} className={softBtnCls}>
                  <Plus className="w-3.5 h-3.5" />
                  Tambah item
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#f7faf7] border border-[#e3ece5] space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-6">
                        <label className={labelCls}>Kategori limbah B3</label>
                        <select
                          value={item.id_kategori}
                          onChange={(e) => updateItem(idx, { id_kategori: e.target.value })}
                          className={inputCls}
                        >
                          {data.kategoriEwaste.map((k) => (
                            <option key={k.id_kategori} value={k.id_kategori}>
                              {k.nama_kategori} ({k.kode_limbah_b3} · {k.poin_per_kg} pts/kg)
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelCls}>Jumlah unit</label>
                        <input
                          type="number"
                          min={1}
                          required
                          value={item.jumlah_unit}
                          onChange={(e) => updateItem(idx, { jumlah_unit: Number(e.target.value) })}
                          className={`${inputCls} font-mono tabular-nums`}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelCls}>Est. berat (kg)</label>
                        <input
                          type="number"
                          min={0.1}
                          step={0.1}
                          required
                          value={item.berat_kg}
                          onChange={(e) => updateItem(idx, { berat_kg: Number(e.target.value) })}
                          className={`${inputCls} font-mono tabular-nums`}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <input
                        value={item.deskripsi_perangkat}
                        onChange={(e) => updateItem(idx, { deskripsi_perangkat: e.target.value })}
                        placeholder="Deskripsi perangkat (contoh: ponsel mati, kabel adaptor)"
                        className={inputCls}
                      />
                      {items.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="p-2.5 rounded-xl text-[#a12626] hover:bg-[#faeaea] transition-colors shrink-0 cursor-pointer"
                          aria-label="Hapus item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : null}
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-[#3f574c] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.konfirmasi_hapus_data}
                        onChange={(e) =>
                          updateItem(idx, { konfirmasi_hapus_data: e.target.checked })
                        }
                        className="rounded border-[#b7c9bd] text-[#174c3c] focus:ring-[#2f805b]"
                      />
                      Konfirmasi penghapusan data pribadi pada perangkat (jika ada)
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>Catatan kondisi (opsional)</label>
              <textarea
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Misalnya: ponsel mati total, baterai menggembung..."
                className={inputCls}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 rounded-xl bg-[#e5f2e9] text-sm">
              <div className="text-[#174c3c]">
                Estimasi total:{' '}
                <strong className="font-mono tabular-nums">{formatKg(totals.berat)}</strong>
                <span className="mx-2 text-[#6b8e78]">·</span>
                <strong className="font-mono tabular-nums">{formatNumber(totals.poin)} poin</strong>
                <span className="mx-2 text-[#6b8e78]">·</span>
                <span className="font-mono tabular-nums">
                  {totals.co2.toFixed(1)} kg CO₂ (est.)
                </span>
              </div>
            </div>

            <NoticeBox>
              Jangan membongkar, membakar, atau mencampur limbah sendiri. Untuk baterai rusak, bocor,
              atau menggembung, minta arahan petugas sebelum dibawa ke drop-off station.
            </NoticeBox>

            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" disabled={isBusy} className={primaryBtnCls}>
                Kirim permintaan setoran
              </button>
              {!user ? (
                <span className="text-xs text-[#5a6c63]">
                  Mode simulasi aktif. Masuk Google di header untuk menyimpan ke Firestore.
                </span>
              ) : null}
            </div>
          </form>

          {lastSubmitted ? (
            <div className="mt-4">
              <NoticeBox tone="mint">
                Permintaan tercatat dengan kode{' '}
                <strong className="font-mono">{lastSubmitted.kode}</strong> · Estimasi{' '}
                <strong className="font-mono">{formatNumber(lastSubmitted.poin)} poin</strong> setelah
                diverifikasi petugas.
              </NoticeBox>
            </div>
          ) : null}
        </div>

        <div className="xl:col-span-5 space-y-5">
          <div className="bg-white border border-[#dbe7de] rounded-2xl p-5">
            <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">
              Lokasi drop-off (ilustrasi)
            </h2>
            <div className="relative h-[240px] rounded-xl bg-gradient-to-br from-[#e7f3e8] to-[#d3e6d6] overflow-hidden border border-[#d6e5d9]">
              <svg
                className="w-full h-full opacity-45"
                viewBox="0 0 400 240"
                fill="none"
                aria-hidden="true"
              >
                <path d="M-10 180 Q 120 130 220 140 T 420 90" stroke="#7ea88c" strokeWidth="3" />
                <path d="M40 -10 Q 140 90 190 250" stroke="#7ea88c" strokeWidth="2" />
                <path d="M290 -10 Q 250 110 310 250" stroke="#7ea88c" strokeWidth="2" />
                <circle cx="150" cy="110" r="38" stroke="#99bfa5" strokeDasharray="4 4" />
                <circle cx="290" cy="70" r="28" stroke="#99bfa5" strokeDasharray="4 4" />
              </svg>
              {data.titikDropoff.map((t) => {
                const pos = PIN_POSITIONS[t.id_titik] || { left: '50%', top: '50%', label: t.kota };
                const active = t.id_titik === idTitik;
                return (
                  <button
                    key={t.id_titik}
                    type="button"
                    onClick={() => setIdTitik(t.id_titik)}
                    style={{ left: pos.left, top: pos.top }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-transform cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#174c3c] text-white scale-105 shadow-md'
                        : 'bg-white text-[#174c3c] border border-[#bcd2c3] hover:scale-105'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    {pos.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#5a6c63] mt-2.5">
              Pilih pin untuk menentukan lokasi tujuan. Peta ini ilustrasi, bukan navigasi GPS real-time.
            </p>
          </div>

          <div className="bg-white border border-[#dbe7de] rounded-2xl p-5">
            <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">Riwayat setoran terbaru</h2>
            {data.transaksiSetoran.length === 0 ? (
              <p className="text-sm text-[#5a6c63]">Belum ada setoran tercatat.</p>
            ) : (
              <div className="divide-y divide-[#edf2ed]">
                {data.transaksiSetoran.slice(0, 5).map((s) => (
                  <div key={s.id_setoran} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#174c3c]">
                        {s.kode_setoran}
                      </span>
                      <StatusText status={s.status} />
                    </div>
                    <p className="text-xs text-[#5a6c63] mt-1">
                      {s.nama_penyetor} · {formatKg(s.total_berat_kg)} ·{' '}
                      {formatNumber(s.total_poin_didapat)} pts
                    </p>
                    <p className="text-[11px] text-[#7e9188] mt-0.5">{formatDateTime(s.waktu_setor)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
