import { Download, Printer } from 'lucide-react';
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
import { CATEGORY_REPORT_SUMMARY } from '../data/seedData';
import {
  NoticeBox,
  PageHeader,
  StatTile,
  formatKg,
  formatNumber,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

export function ReportsPage() {
  const { data } = useEwaste();

  const totalTerkumpul = CATEGORY_REPORT_SUMMARY.reduce((a, b) => a + b.berat, 0);
  const totalPulih = 1760;
  const totalResidu = 420;
  const estCo2 = CATEGORY_REPORT_SUMMARY.reduce((a, b) => a + b.berat * b.co2_faktor, 0);

  const exportCsv = () => {
    const headers = ['Kode B3', 'Kategori', 'Berat (kg)', 'Jumlah Setoran', 'Estimasi CO2 (kg)', 'Tujuan'];
    const rows = CATEGORY_REPORT_SUMMARY.map((c) => [
      c.kode,
      `"${c.nama}"`,
      c.berat,
      c.jumlah_setoran,
      (c.berat * c.co2_faktor).toFixed(1),
      `"${c.tujuan}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'laporan-ewaste-it-on-me.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Data & Impact Report"
        title="Laporan pengelolaan"
        description="Ringkasan volume, pemulihan material, dan kelengkapan rantai pengawasan manifest."
        action={
          <div className="flex items-center gap-2">
            <button type="button" onClick={exportCsv} className={softBtnCls}>
              <Download className="w-4 h-4" />
              Unduh CSV
            </button>
            <button type="button" onClick={() => window.print()} className={primaryBtnCls}>
              <Printer className="w-4 h-4" />
              Cetak laporan
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatTile label="Total terkumpul" value={formatKg(totalTerkumpul)} />
        <StatTile label="Material pulih" value={formatKg(totalPulih)} />
        <StatTile label="Residu tercatat" value={formatKg(totalResidu)} />
        <StatTile label="Manifest lengkap" value="96%" hint={`${data.manifestPengangkutan.length} aktif tercatat`} />
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6 mb-5 print-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-[15px] font-bold text-[#174c3c]">
            Distribusi berat berdasarkan kategori e-waste
          </h2>
          <span className="text-xs text-[#5a6c63]">
            Estimasi penghematan emisi (ilustrasi):{' '}
            <strong className="font-mono text-[#174c3c]">{formatNumber(Math.round(estCo2))} kg CO₂</strong>
          </span>
        </div>
        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CATEGORY_REPORT_SUMMARY} layout="vertical" margin={{ left: 24, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e9f0eb" horizontal={false} />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5a6c63', fontSize: 12 }}
              />
              <YAxis
                type="category"
                dataKey="nama"
                axisLine={false}
                tickLine={false}
                width={130}
                tick={{ fill: '#20352b', fontSize: 12 }}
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
              <Bar dataKey="berat" name="Berat (kg)" fill="#174c3c" radius={[0, 6, 6, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden mb-5 print-card">
        <div className="px-5 py-4 border-b border-[#edf2ed]">
          <h2 className="text-[15px] font-bold text-[#174c3c]">Ringkasan per kategori</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Kode B3</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">Berat</th>
                <th className="py-3 px-4 text-right">Jumlah Setoran</th>
                <th className="py-3 px-4 text-right">Faktor CO₂/kg</th>
                <th className="py-3 px-5">Tujuan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {CATEGORY_REPORT_SUMMARY.map((c) => (
                <tr key={c.kode}>
                  <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#174c3c]">
                    {c.kode}
                  </td>
                  <td className="py-3.5 px-4 font-medium">{c.nama}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    {formatKg(c.berat)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    {formatNumber(c.jumlah_setoran)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    {c.co2_faktor.toFixed(1)} kg
                  </td>
                  <td className="py-3.5 px-5 text-[#5a6c63]">{c.tujuan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <NoticeBox>
        Estimasi pengurangan CO₂ hanya boleh dihitung secara resmi jika metodologi, faktor emisi,
        batas sistem, dan sumber datanya sudah ditetapkan serta dapat diaudit.
      </NoticeBox>
    </div>
  );
}
