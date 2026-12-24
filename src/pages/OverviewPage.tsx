import { Plus } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useEwaste } from '../context/EwasteContext';
import { MONTHLY_VOLUME_SERIES } from '../data/seedData';
import {
  PageHeader,
  StatTile,
  StatusText,
  formatKg,
  formatNumber,
  primaryBtnCls,
} from '../components/ui/Helpers';

export function OverviewPage() {
  const { data, setActivePage, currentProfile } = useEwaste();

  const totalExtraSetoran = data.transaksiSetoran.reduce(
    (sum, s) => (s.status === 'TERVERIFIKASI' ? sum + s.total_berat_kg : sum),
    0,
  );
  const totalTerkumpul = Math.round(2835.3 + totalExtraSetoran);
  const manifestCount = 125 + data.manifestPengangkutan.length;
  const fasilitasCount = data.fasilitasDaurUlang.length;

  const findTitik = (id: string) =>
    data.titikDropoff.find((t) => t.id_titik === id)?.nama_lokasi.replace('Drop-off Station ', 'Drop-off ') || id;
  const findFasilitas = (id: string) =>
    data.fasilitasDaurUlang.find((f) => f.id_fasilitas === id)?.nama_perusahaan || id;

  const recentActivity = [
    data.transaksiSetoran[0]
      ? {
          id: 'act-1',
          title: `${data.transaksiSetoran[0].kode_setoran} ${
            data.transaksiSetoran[0].status === 'TERVERIFIKASI' ? 'terverifikasi' : 'menunggu verifikasi'
          }`,
          meta: `${findTitik(data.transaksiSetoran[0].id_titik)} · ${formatKg(data.transaksiSetoran[0].total_berat_kg)}`,
        }
      : null,
    data.manifestPengangkutan[0]
      ? {
          id: 'act-2',
          title: `${data.manifestPengangkutan[0].kode_manifest} ${
            data.manifestPengangkutan[0].status_manifest === 'DALAM_PERJALANAN'
              ? 'dalam perjalanan'
              : 'telah diterima'
          }`,
          meta: `Menuju ${findFasilitas(data.manifestPengangkutan[0].id_fasilitas_tujuan)}`,
        }
      : null,
    data.auditKepatuhan[1] || data.auditKepatuhan[0]
      ? {
          id: 'act-3',
          title: `Audit kepatuhan ${findFasilitas((data.auditKepatuhan[1] || data.auditKepatuhan[0]).id_fasilitas)}`,
          meta: `Hasil: ${(data.auditKepatuhan[1] || data.auditKepatuhan[0]).hasil_audit.replace(/_/g, ' ')}`,
        }
      : null,
  ].filter(Boolean) as { id: string; title: string; meta: string }[];

  return (
    <div>
      <PageHeader
        eyebrow="Good for the planet"
        title="Waste less. Recover more."
        description="Pengelolaan limbah elektronik dalam satu sistem terintegrasi berbasis 12 entitas data."
        action={
          <button type="button" onClick={() => setActivePage('setor')} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            Buat Setoran
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        <StatTile
          label="Total limbah terkumpul"
          value={`${formatNumber(totalTerkumpul)} kg`}
          hint="Naik 12% dibanding bulan lalu"
        />
        <StatTile
          label="Manifest terlacak"
          value={formatNumber(manifestCount)}
          hint="Jejak perpindahan tercatat"
        />
        <StatTile
          label="Fasilitas dalam daftar"
          value={String(fasilitasCount).padStart(2, '0')}
          hint="Izin B3 terpantau di sistem"
        />
        <StatTile
          label="Poin akun aktif"
          value={formatNumber(currentProfile.saldo_poin)}
          hint="Poin setoran terkonfirmasi"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 flex flex-col">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <h2 className="text-[15px] font-bold text-[#174c3c]">Volume pengumpulan · 6 bulan</h2>
            <span className="text-xs text-[#5a6c63]">Data ilustrasi (kg)</span>
          </div>
          <div className="h-[220px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_VOLUME_SERIES} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9f0eb" vertical={false} />
                <XAxis
                  dataKey="bulan"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#5a6c63', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#5a6c63', fontSize: 12 }}
                  width={38}
                />
                <Tooltip
                  cursor={{ fill: '#f4f8f4' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #dbe7de',
                    boxShadow: 'none',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="berat" name="Terkumpul (kg)" fill="#2f805b" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pulih" name="Material pulih (kg)" fill="#9fd0ad" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#dbe7de] rounded-2xl p-5 flex flex-col">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">Aktivitas terbaru</h2>
          <div className="divide-y divide-[#edf2ed] flex-1">
            {recentActivity.map((act) => (
              <div key={act.id} className="py-3.5 first:pt-1 last:pb-1">
                <p className="text-sm font-semibold text-[#20352b]">{act.title}</p>
                <p className="text-xs text-[#5a6c63] mt-0.5">{act.meta}</p>
              </div>
            ))}
          </div>
          <div className="pt-3 mt-2 border-t border-[#edf2ed]">
            <button
              type="button"
              onClick={() => setActivePage('schema')}
              className="text-xs font-semibold text-[#2f805b] hover:text-[#174c3c] transition-colors cursor-pointer"
            >
              Lihat 12 entitas database
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#edf2ed] flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-bold text-[#174c3c]">Manifest terbaru</h2>
          <button
            type="button"
            onClick={() => setActivePage('tracking')}
            className="text-xs font-semibold text-[#2f805b] hover:text-[#174c3c] cursor-pointer"
          >
            Lacak semua manifest
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Kode Manifest</th>
                <th className="py-3 px-4">Asal</th>
                <th className="py-3 px-4">Tujuan</th>
                <th className="py-3 px-4 text-right">Berat Kirim</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {data.manifestPengangkutan.slice(0, 6).map((m) => (
                <tr
                  key={m.id_manifest}
                  className="hover:bg-[#f9fcf9] transition-colors cursor-pointer"
                  onClick={() => setActivePage('tracking')}
                >
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#174c3c]">
                    {m.kode_manifest}
                  </td>
                  <td className="py-3.5 px-4 text-[#20352b]">{findTitik(m.id_titik_asal)}</td>
                  <td className="py-3.5 px-4 text-[#20352b]">{findFasilitas(m.id_fasilitas_tujuan)}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#20352b]">
                    {formatKg(m.berat_kirim_kg)}
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusText status={m.status_manifest} />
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
