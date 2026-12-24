import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, Info, XCircle } from 'lucide-react';

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#2f805b] uppercase mb-1">
          {eyebrow}
        </p>
        <h1 className="text-2xl sm:text-[28px] font-bold text-[#174c3c] tracking-tight leading-tight text-balance">
          {title}
        </h1>
        <p className="text-sm text-[#5a6c63] mt-1 max-w-2xl">{description}</p>
      </div>
      {action ? <div className="shrink-0 no-print">{action}</div> : null}
    </div>
  );
}

export function StatTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="bg-white border border-[#dbe7de] rounded-2xl p-5 print-card">
      <p className="text-xs font-medium text-[#5a6c63]">{label}</p>
      <p className="text-2xl sm:text-[26px] font-bold text-[#174c3c] mt-2 font-mono tabular-nums tracking-tight">
        {value}
      </p>
      {hint ? <p className="text-xs text-[#5a6c63] mt-1">{hint}</p> : null}
    </div>
  );
}

export function StatusText({
  status,
  label,
}: {
  status: string;
  label?: string;
}) {
  const s = status.toUpperCase();
  const isOk =
    s === 'AKTIF' ||
    s === 'PATUH' ||
    s === 'TERVERIFIKASI' ||
    s === 'DITERIMA_SESUAI' ||
    s === 'MEMENUHI_SYARAT' ||
    s === 'SELESAI';
  const isWarn =
    s === 'PENUH' ||
    s === 'PEMELIHARAAN' ||
    s === 'PERINGATAN' ||
    s === 'MENUNGGU' ||
    s === 'DALAM_PERJALANAN' ||
    s === 'DIPROSES' ||
    s === 'SELISIH_BERAT';
  const isErr = s === 'DICABUT' || s === 'DITOLAK' || s === 'TIDAK_PATUH';

  const display =
    label ||
    status
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  if (isOk) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174c3c] whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#2f805b] shrink-0" />
        {display}
      </span>
    );
  }
  if (isWarn) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8a6510] whitespace-nowrap">
        {s === 'DALAM_PERJALANAN' || s === 'MENUNGGU' || s === 'DIPROSES' ? (
          <Clock className="w-3.5 h-3.5 text-[#b58516] shrink-0" />
        ) : (
          <AlertTriangle className="w-3.5 h-3.5 text-[#b58516] shrink-0" />
        )}
        {display}
      </span>
    );
  }
  if (isErr) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a12626] whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5 shrink-0" />
        {display}
      </span>
    );
  }
  return <span className="text-xs font-medium text-[#5a6c63] whitespace-nowrap">{display}</span>;
}

export function NoticeBox({
  children,
  tone = 'amber',
}: {
  children: React.ReactNode;
  tone?: 'amber' | 'mint';
}) {
  const styles =
    tone === 'mint'
      ? 'bg-[#e5f2e9] text-[#174c3c] border-[#cce2d3]'
      : 'bg-[#fff6dc] text-[#735714] border-[#f2e2b2]';
  return (
    <div className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${styles}`}>
      {tone === 'mint' ? (
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#2f805b]" />
      ) : (
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#b58516]" />
      )}
      <div>{children}</div>
    </div>
  );
}

export function formatKg(val: number): string {
  return `${Number(val).toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg`;
}

export function formatNumber(val: number): string {
  return Number(val).toLocaleString('id-ID');
}

export function formatDateTime(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const inputCls =
  'w-full px-3 py-2.5 text-sm bg-[#fcfdfb] border border-[#dbe7de] rounded-xl text-[#20352b] placeholder:text-[#7e9188] focus:outline-none focus:ring-2 focus:ring-[#2f805b]/25 focus:border-[#2f805b] transition-colors';

export const labelCls = 'block text-xs font-semibold text-[#3f574c] mb-1.5';

export const primaryBtnCls =
  'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#174c3c] text-white text-sm font-semibold hover:bg-[#10372b] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer';

export const softBtnCls =
  'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#e5f2e9] text-[#174c3c] text-sm font-semibold hover:bg-[#d6eadc] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer';
