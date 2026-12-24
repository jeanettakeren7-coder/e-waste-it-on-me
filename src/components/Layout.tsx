import React, { useState } from 'react';
import {
  Award,
  Building2,
  Database,
  FileBarChart2,
  Gift,
  Layers,
  LayoutGrid,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  PlusCircle,
  Recycle,
  Route,
  ShieldCheck,
  Terminal,
  Truck,
  UploadCloud,
  X,
} from 'lucide-react';
import { useEwaste } from '../context/EwasteContext';
import { AppRoleView, PageId } from '../types/database';

const NAV_WORKSPACE: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Overview', icon: LayoutGrid },
  { id: 'setor', label: 'Setor Limbah', icon: PlusCircle },
  { id: 'tracking', label: 'Lacak Manifest', icon: Route },
  { id: 'dropoff', label: 'Drop-off Station', icon: MapPin },
];

const NAV_OPS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'transport', label: 'Pengangkutan', icon: Truck },
  { id: 'facility', label: 'Fasilitas Pengolahan', icon: Building2 },
  { id: 'audit', label: 'Audit & Kepatuhan', icon: ShieldCheck },
  { id: 'reward', label: 'Poin & Reward', icon: Gift },
  { id: 'reports', label: 'Laporan', icon: FileBarChart2 },
  { id: 'schema', label: 'Skema Database', icon: Database },
  { id: 'colab', label: 'Backend Colab', icon: Terminal },
  { id: 'figma', label: 'UI Kit Figma', icon: Layers },
];

const PAGE_LABELS: Record<PageId, string> = {
  dashboard: 'Overview',
  setor: 'Setor Limbah',
  tracking: 'Lacak Manifest',
  dropoff: 'Drop-off Station',
  transport: 'Pengangkutan',
  facility: 'Fasilitas Pengolahan',
  audit: 'Audit & Kepatuhan',
  reward: 'Poin & Reward',
  reports: 'Laporan',
  schema: 'Skema Database',
  colab: 'Backend Colab',
  figma: 'UI Kit Figma',
};

const ROLE_OPTIONS: AppRoleView[] = [
  'Warga Sipil',
  'Petugas Drop-off',
  'Driver Terverifikasi',
  'Teknisi Pengolah',
  'Pengawas Lingkungan',
];

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    activePage,
    setActivePage,
    roleView,
    setRoleView,
    user,
    isAdmin,
    isCloudSynced,
    hasSeededMaster,
    isBusy,
    signInGoogle,
    signOutGoogle,
    seedCloudData,
    colabConnected,
    toast,
  } = useEwaste();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageId) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 pt-6 pb-7">
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Recycle className="w-5 h-5 text-white" />
          </span>
          <span className="min-w-0">
            <span className="block text-[14px] font-extrabold text-white tracking-tight leading-tight whitespace-nowrap">
              E-Waste It On Me
            </span>
            <span className="block text-[10px] font-medium text-[#b9d8c3] tracking-[0.12em] uppercase mt-0.5 whitespace-nowrap">
              Smart E-Waste
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-white/80 hover:bg-white/10 cursor-pointer"
          aria-label="Tutup menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-5">
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold tracking-[0.14em] text-[#9bbda8] uppercase">
            Workspace
          </p>
          <div className="space-y-0.5">
            {NAV_WORKSPACE.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white/18 text-white font-semibold'
                      : 'text-[#dcebe0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[10px] font-bold tracking-[0.14em] text-[#9bbda8] uppercase">
            Operasional
          </p>
          <div className="space-y-0.5">
            {NAV_OPS.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white/18 text-white font-semibold'
                      : 'text-[#dcebe0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="px-5 py-4 border-t border-white/10 text-[11px] text-[#b9d8c3]">
        <div className="flex items-center gap-2">
          <Award className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {colabConnected
              ? 'Terhubung ke Colab SQLite'
              : isCloudSynced
                ? hasSeededMaster
                  ? 'Tersambung ke Firestore'
                  : 'Akun aktif · Demo siap dimuat'
                : 'Mode pratinjau lokal'}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f8f4] text-[#20352b]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[248px] bg-[#174c3c] z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[264px] max-w-[82vw] bg-[#174c3c] h-full z-10">
            {renderSidebarContent()}
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="lg:pl-[248px] min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 h-[64px] bg-white border-b border-[#dbe7de] px-4 sm:px-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#174c3c] hover:bg-[#e5f2e9] cursor-pointer"
              aria-label="Buka navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm text-[#5a6c63] truncate whitespace-nowrap">
              <span>Workspace</span>
              <span className="mx-2 text-[#a3b5ab]">/</span>
              <span className="font-semibold text-[#174c3c]">{PAGE_LABELS[activePage]}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {user && isAdmin && !hasSeededMaster ? (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void seedCloudData()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#fff6dc] text-[#7a5c14] border border-[#f2e2b2] text-xs font-semibold hover:bg-[#fceec2] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                Muat Data ke Cloud
              </button>
            ) : null}

            <select
              value={roleView}
              onChange={(e) => setRoleView(e.target.value as AppRoleView)}
              aria-label="Pilih tampilan peran"
              className="px-3 py-2 text-xs sm:text-[13px] font-medium text-[#174c3c] bg-[#f4f8f4] border border-[#dbe7de] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2f805b]/25 cursor-pointer max-w-[165px] sm:max-w-none"
            >
              {ROLE_OPTIONS.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            {user ? (
              <button
                type="button"
                onClick={() => void signOutGoogle()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#e5f2e9] text-[#174c3c] text-xs font-semibold hover:bg-[#d6eadc] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={user.email || 'Keluar'}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Keluar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInGoogle()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#174c3c] text-white text-xs font-semibold hover:bg-[#10372b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Masuk Google</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-7 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Toast */}
      {toast ? (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl text-sm font-medium shadow-lg transition-transform ${
            toast.tone === 'err'
              ? 'bg-[#a12626] text-white'
              : toast.tone === 'warn'
                ? 'bg-[#7a5c14] text-white'
                : 'bg-[#174c3c] text-white'
          }`}
        >
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}
