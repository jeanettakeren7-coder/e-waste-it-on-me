import { useState } from 'react';
import { SCHEMA_ENTITIES, SCHEMA_RELATIONSHIPS } from '../data/schemaMeta';
import { useEwaste } from '../context/EwasteContext';
import { PageHeader, formatNumber } from '../components/ui/Helpers';

export function SchemaPage() {
  const { data } = useEwaste();
  const [selectedName, setSelectedName] = useState(SCHEMA_ENTITIES[0].name);
  const selected = SCHEMA_ENTITIES.find((e) => e.name === selectedName) || SCHEMA_ENTITIES[0];

  const getCount = (name: string): number => {
    switch (name) {
      case 'MASYARAKAT':
        return data.masyarakat.length;
      case 'PETUGAS_OPERATOR':
        return data.petugasOperator.length;
      case 'TITIK_DROPOFF':
        return data.titikDropoff.length;
      case 'FASILITAS_DAUR_ULANG':
        return data.fasilitasDaurUlang.length;
      case 'KATEGORI_EWASTE':
        return data.kategoriEwaste.length;
      case 'TRANSAKSI_SETORAN':
        return data.transaksiSetoran.length;
      case 'DETAIL_SETORAN':
        return data.transaksiSetoran.reduce((s, x) => s + (x.details?.length || 0), 0);
      case 'MANIFEST_PENGANGKUTAN':
        return data.manifestPengangkutan.length;
      case 'DETAIL_MANIFEST':
        return data.manifestPengangkutan.reduce((s, x) => s + (x.details?.length || 0), 0);
      case 'BATCH_PEMBONGKARAN':
        return data.batchPembongkaran.length;
      case 'AUDIT_KEPATUHAN':
        return data.auditKepatuhan.length;
      case 'PENUKARAN_POIN':
        return data.penukaranPoin.length;
      default:
        return 0;
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Database Model · Laporan DB Lab 2026"
        title="Skema 12 entitas E-Waste It On Me"
        description="Struktur atribut, kunci PK/FK, domain nilai, serta relasi kardinalitas dari dokumen COMP6852004 Database Technology."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start mb-6">
        <div className="xl:col-span-4 bg-white border border-[#dbe7de] rounded-2xl p-3">
          <p className="px-3 py-2 text-[11px] font-bold tracking-wider uppercase text-[#5a6c63]">
            Daftar Entitas ({SCHEMA_ENTITIES.length})
          </p>
          <div className="space-y-0.5">
            {SCHEMA_ENTITIES.map((ent) => {
              const active = ent.name === selected.name;
              return (
                <button
                  key={ent.name}
                  type="button"
                  onClick={() => setSelectedName(ent.name)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-mono transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#174c3c] text-white font-semibold'
                      : 'text-[#20352b] hover:bg-[#f1f6f2]'
                  }`}
                >
                  <span className="truncate">{ent.name}</span>
                  <span className={active ? 'text-[#b9d8c3]' : 'text-[#7e9188]'}>
                    {formatNumber(getCount(ent.name))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-8 bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#edf2ed]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold font-mono text-[#174c3c]">{selected.name}</h2>
              <span className="text-xs font-mono text-[#5a6c63]">
                Koleksi: {selected.collection} · {formatNumber(getCount(selected.name))} rekaman
              </span>
            </div>
            <p className="text-sm text-[#5a6c63] mt-1.5">{selected.description}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                  <th className="py-3 px-5">Atribut</th>
                  <th className="py-3 px-4">Tipe</th>
                  <th className="py-3 px-4">Panjang</th>
                  <th className="py-3 px-4">Key</th>
                  <th className="py-3 px-4">Null</th>
                  <th className="py-3 px-5">Domain Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf2ed]">
                {selected.attributes.map((attr) => (
                  <tr key={attr.name}>
                    <td className="py-3 px-5 font-mono text-xs font-semibold text-[#20352b]">
                      {attr.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#2f805b]">{attr.type}</td>
                    <td className="py-3 px-4 font-mono text-xs text-[#5a6c63]">{attr.length}</td>
                    <td className="py-3 px-4 font-mono text-xs font-bold text-[#174c3c]">
                      {attr.key || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#5a6c63]">
                      {attr.nullable ? 'Y' : 'N'}
                    </td>
                    <td className="py-3 px-5 font-mono text-[11px] text-[#5a6c63]">
                      {attr.domain || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#dbe7de] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#edf2ed]">
          <h2 className="text-[15px] font-bold text-[#174c3c]">
            Relasi antar entitas ({SCHEMA_RELATIONSHIPS.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#edf2ed] text-left text-[11px] font-semibold text-[#5a6c63] uppercase tracking-wider">
                <th className="py-3 px-5">Entitas Asal</th>
                <th className="py-3 px-4">Kardinalitas</th>
                <th className="py-3 px-4">Nama Relasi</th>
                <th className="py-3 px-4">Partisipasi</th>
                <th className="py-3 px-5">Entitas Tujuan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ed]">
              {SCHEMA_RELATIONSHIPS.map((rel, idx) => (
                <tr key={idx}>
                  <td className="py-2.5 px-5 font-mono text-xs font-semibold text-[#174c3c]">
                    {rel.from}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-xs">{rel.cardinality}</td>
                  <td className="py-2.5 px-4 text-xs font-medium text-[#20352b]">{rel.label}</td>
                  <td className="py-2.5 px-4 text-xs text-[#5a6c63]">{rel.participation}</td>
                  <td className="py-2.5 px-5 font-mono text-xs font-semibold text-[#174c3c]">
                    {rel.to}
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
