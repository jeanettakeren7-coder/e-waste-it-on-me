import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { INITIAL_DEMO_DATA } from '../data/seedData';
import { auth, googleProvider } from '../lib/firebase';
import {
  createAuditInFirestore,
  createBatchInFirestore,
  createManifestInFirestore,
  createSetoranInFirestore,
  ensureCitizenProfile,
  isUserAdmin,
  loadFirestoreData,
  receiveManifestInFirestore,
  redeemPointsInFirestore,
  seedDemoDataToFirestore,
  updatePenukaranStatusInFirestore,
  verifySetoranInFirestore,
} from '../services/ewasteService';
import {
  AppDataState,
  AppRoleView,
  AuditKepatuhan,
  BatchPembongkaran,
  HasilAudit,
  ManifestPengangkutan,
  Masyarakat,
  PageId,
  StatusSetoran,
  TransaksiSetoran,
} from '../types/database';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'ok' | 'warn' | 'err';
}

interface EwasteContextValue {
  data: AppDataState;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isCloudSynced: boolean;
  isBusy: boolean;
  hasSeededMaster: boolean;
  currentProfile: Masyarakat;
  roleView: AppRoleView;
  setRoleView: (role: AppRoleView) => void;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'ok' | 'warn' | 'err') => void;
  signInGoogle: () => Promise<void>;
  signOutGoogle: () => Promise<void>;
  seedCloudData: () => Promise<void>;
  refreshCloudData: () => Promise<void>;
  colabUrl: string;
  colabConnected: boolean;
  colabTableCounts: Record<string, number> | null;
  connectColab: (rawUrl: string) => Promise<boolean>;
  disconnectColab: () => void;
  syncFromColab: () => Promise<void>;
  submitSetoran: (payload: {
    nama_penyetor: string;
    no_telepon?: string;
    id_titik: string;
    catatan_kondisi?: string;
    items: Array<{
      id_kategori: string;
      deskripsi_perangkat: string;
      jumlah_unit: number;
      berat_kg: number;
      konfirmasi_hapus_data: boolean;
    }>;
  }) => Promise<TransaksiSetoran | null>;
  verifySetoran: (params: {
    setoran: TransaksiSetoran;
    beratTerukurKg: number;
    poinFinal: number;
    status: StatusSetoran;
    idPetugas: string;
  }) => Promise<void>;
  createManifest: (payload: {
    kode_manifest: string;
    id_titik_asal: string;
    id_fasilitas_tujuan: string;
    id_kurir: string;
    items: Array<{ id_kategori: string; kode_wadah_segel: string; berat_kg: number }>;
  }) => Promise<ManifestPengangkutan | null>;
  receiveManifest: (params: {
    manifest: ManifestPengangkutan;
    berat_terima_kg: number;
  }) => Promise<void>;
  createBatch: (payload: Omit<BatchPembongkaran, 'id_batch'>) => Promise<void>;
  createAudit: (payload: {
    id_fasilitas: string;
    id_auditor: string;
    tgl_audit: string;
    lolos_uji_emisi_udara: boolean;
    lolos_uji_tanah_air: boolean;
    hasil_audit: HasilAudit;
    catatan?: string;
  }) => Promise<void>;
  redeemReward: (nama_hadiah: string, poin_terpakai: number) => Promise<boolean>;
  completeRedemption: (id_penukaran: string) => Promise<void>;
}

const EwasteContext = createContext<EwasteContextValue | null>(null);

export function EwasteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppDataState>(INITIAL_DEMO_DATA);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isCloudSynced, setIsCloudSynced] = useState(false);
  const [hasSeededMaster, setHasSeededMaster] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [roleView, setRoleViewState] = useState<AppRoleView>('Warga Sipil');
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [colabUrl, setColabUrl] = useState('');
  const [colabConnected, setColabConnected] = useState(false);
  const [colabTableCounts, setColabTableCounts] = useState<Record<string, number> | null>(null);

  const isAdmin = useMemo(
    () => isUserAdmin(user?.email, user?.emailVerified),
    [user],
  );

  const showToast = useCallback((text: string, tone: 'ok' | 'warn' | 'err' = 'ok') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  const syncFromCloud = useCallback(
    async (u: User) => {
      const admin = isUserAdmin(u.email, u.emailVerified);
      setIsBusy(true);
      try {
        await ensureCitizenProfile(u.uid, u.displayName || '', u.email || '');
        const { data: cloud, hasSeededMaster: seeded } = await loadFirestoreData(u.uid, admin);
        setHasSeededMaster(seeded);
        setData({
          masyarakat:
            cloud.masyarakat && cloud.masyarakat.length > 0
              ? cloud.masyarakat
              : INITIAL_DEMO_DATA.masyarakat,
          petugasOperator:
            cloud.petugasOperator && cloud.petugasOperator.length > 0
              ? cloud.petugasOperator
              : INITIAL_DEMO_DATA.petugasOperator,
          titikDropoff:
            cloud.titikDropoff && cloud.titikDropoff.length > 0
              ? cloud.titikDropoff
              : INITIAL_DEMO_DATA.titikDropoff,
          fasilitasDaurUlang:
            cloud.fasilitasDaurUlang && cloud.fasilitasDaurUlang.length > 0
              ? cloud.fasilitasDaurUlang
              : INITIAL_DEMO_DATA.fasilitasDaurUlang,
          kategoriEwaste:
            cloud.kategoriEwaste && cloud.kategoriEwaste.length > 0
              ? cloud.kategoriEwaste
              : INITIAL_DEMO_DATA.kategoriEwaste,
          transaksiSetoran:
            seeded && cloud.transaksiSetoran ? cloud.transaksiSetoran : INITIAL_DEMO_DATA.transaksiSetoran,
          manifestPengangkutan:
            seeded && cloud.manifestPengangkutan && cloud.manifestPengangkutan.length > 0
              ? cloud.manifestPengangkutan
              : INITIAL_DEMO_DATA.manifestPengangkutan,
          batchPembongkaran:
            admin && seeded && cloud.batchPembongkaran && cloud.batchPembongkaran.length > 0
              ? cloud.batchPembongkaran
              : INITIAL_DEMO_DATA.batchPembongkaran,
          auditKepatuhan:
            admin && seeded && cloud.auditKepatuhan && cloud.auditKepatuhan.length > 0
              ? cloud.auditKepatuhan
              : INITIAL_DEMO_DATA.auditKepatuhan,
          penukaranPoin:
            seeded && cloud.penukaranPoin ? cloud.penukaranPoin : INITIAL_DEMO_DATA.penukaranPoin,
        });
        setIsCloudSynced(true);
      } catch (err) {
        console.error(err);
        showToast('Tidak dapat memuat sebagian data cloud. Menampilkan data lokal.', 'warn');
        setIsCloudSynced(false);
      } finally {
        setIsBusy(false);
      }
    },
    [showToast],
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && u.emailVerified) {
        void syncFromCloud(u);
      } else {
        setIsCloudSynced(false);
        setHasSeededMaster(false);
        setData(INITIAL_DEMO_DATA);
      }
    });
    return unsub;
  }, [syncFromCloud]);

  const currentProfile = useMemo<Masyarakat>(() => {
    if (user) {
      const found = data.masyarakat.find((m) => m.owner_uid === user.uid || m.id_masyarakat === user.uid);
      if (found) return found;
      return {
        id_masyarakat: user.uid,
        owner_uid: user.uid,
        nama_lengkap: user.displayName || user.email?.split('@')[0] || 'Warga',
        email: user.email || '',
        no_telepon: null,
        saldo_poin: 0,
      };
    }
    return INITIAL_DEMO_DATA.masyarakat[0];
  }, [data.masyarakat, user]);

  const setRoleView = useCallback(
    (role: AppRoleView) => {
      setRoleViewState(role);
      const map: Record<AppRoleView, PageId> = {
        'Warga Sipil': 'dashboard',
        'Petugas Drop-off': 'dropoff',
        'Driver Terverifikasi': 'transport',
        'Teknisi Pengolah': 'facility',
        'Pengawas Lingkungan': 'audit',
      };
      setActivePage(map[role]);
      showToast(`Tampilan peran: ${role}`);
    },
    [showToast],
  );

  const signInGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Berhasil masuk dengan Google.');
    } catch (err) {
      console.error(err);
      showToast('Gagal masuk dengan Google.', 'err');
    }
  }, [showToast]);

  const signOutGoogle = useCallback(async () => {
    await signOut(auth);
    showToast('Berhasil keluar dari akun.');
  }, [showToast]);

  const refreshCloudData = useCallback(async () => {
    if (!user) return;
    await syncFromCloud(user);
    showToast('Data cloud diperbarui.');
  }, [syncFromCloud, user, showToast]);

  const seedCloudData = useCallback(async () => {
    if (!user || !isAdmin) {
      showToast('Hanya admin yang dapat memuat data contoh ke Firestore.', 'warn');
      return;
    }
    setIsBusy(true);
    try {
      const seeded = await seedDemoDataToFirestore(user.uid);
      if (seeded) {
        await syncFromCloud(user);
        showToast('Data awal 12 entitas berhasil dimuat ke Firestore.');
      } else {
        showToast('Data awal sudah pernah dimuat sebelumnya.', 'warn');
      }
    } catch {
      showToast('Gagal memuat data awal ke Firestore.', 'err');
    } finally {
      setIsBusy(false);
    }
  }, [user, isAdmin, syncFromCloud, showToast]);

  const COLAB_HEADERS = useMemo(
    () => ({
      'ngrok-skip-browser-warning': 'true',
      'Content-Type': 'application/json',
    }),
    [],
  );

  const fetchColabBootstrap = useCallback(async (baseUrl: string) => {
    const res = await fetch(`${baseUrl}/api/bootstrap`, { headers: COLAB_HEADERS });
    if (!res.ok) throw new Error('Bootstrap gagal');
    const json = (await res.json()) as AppDataState;
    setData(json);
  }, [COLAB_HEADERS]);

  const syncFromColab = useCallback(async () => {
    if (!colabUrl) return;
    setIsBusy(true);
    try {
      const hRes = await fetch(`${colabUrl}/api/health`, { headers: COLAB_HEADERS });
      if (!hRes.ok) throw new Error('Health check gagal');
      const health = (await hRes.json()) as { ok: boolean; tables?: Record<string, number> };
      await fetchColabBootstrap(colabUrl);
      setColabTableCounts(health.tables || null);
      showToast('Data berhasil disinkronkan dari Google Colab.');
    } catch {
      showToast('Gagal mengambil data dari server Google Colab.', 'err');
    } finally {
      setIsBusy(false);
    }
  }, [colabUrl, fetchColabBootstrap, showToast]);

  const connectColab = useCallback(
    async (rawUrl: string) => {
      const cleaned = rawUrl.trim().replace(/\/+$/, '');
      if (
        !cleaned.startsWith('https://') &&
        !cleaned.startsWith('http://localhost') &&
        !cleaned.startsWith('http://127.0.0.1')
      ) {
        showToast('Gunakan URL HTTPS tunnel Colab (atau http://localhost).', 'warn');
        return false;
      }
      setIsBusy(true);
      try {
        const res = await fetch(`${cleaned}/api/health`, { headers: COLAB_HEADERS });
        if (!res.ok) throw new Error('Server tidak merespons');
        const health = (await res.json()) as { ok: boolean; tables?: Record<string, number> };
        if (!health.ok) throw new Error('Status server tidak valid');
        await fetchColabBootstrap(cleaned);
        setColabUrl(cleaned);
        setColabConnected(true);
        setColabTableCounts(health.tables || null);
        showToast('Berhasil terhubung ke backend Google Colab.');
        return true;
      } catch {
        setColabConnected(false);
        showToast('Tidak dapat menghubungi URL Colab. Pastikan cell 8 sedang berjalan.', 'err');
        return false;
      } finally {
        setIsBusy(false);
      }
    },
    [fetchColabBootstrap, showToast],
  );

  const disconnectColab = useCallback(() => {
    setColabConnected(false);
    setColabTableCounts(null);
    showToast('Koneksi Google Colab diputuskan.');
  }, [showToast]);

  const submitSetoran: EwasteContextValue['submitSetoran'] = useCallback(
    async (payload) => {
      const totalBerat = payload.items.reduce((acc, it) => acc + it.berat_kg, 0);
      const totalPoin = payload.items.reduce((acc, it) => {
        const kat = data.kategoriEwaste.find((k) => k.id_kategori === it.id_kategori);
        return acc + Math.round(it.berat_kg * (kat?.poin_per_kg ?? 80));
      }, 0);

      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(`${colabUrl}/api/setoran`, {
            method: 'POST',
            headers: COLAB_HEADERS,
            body: JSON.stringify({
              nama_penyetor: payload.nama_penyetor,
              id_masyarakat: currentProfile.id_masyarakat,
              id_titik: payload.id_titik,
              catatan_kondisi: payload.catatan_kondisi || null,
              items: payload.items,
            }),
          });
          if (!res.ok) throw new Error('Colab error');
          const created = (await res.json()) as { kode_setoran: string; total_poin_didapat: number };
          await syncFromColab();
          showToast(`Setoran ${created.kode_setoran} tersimpan ke SQLite Colab.`);
          return {
            id_setoran: created.kode_setoran,
            kode_setoran: created.kode_setoran,
            owner_uid: 'colab-user',
            id_masyarakat: currentProfile.id_masyarakat,
            nama_penyetor: payload.nama_penyetor,
            id_titik: payload.id_titik,
            waktu_setor: new Date().toISOString().slice(0, 19),
            total_berat_kg: totalBerat,
            total_poin_didapat: created.total_poin_didapat,
            status: 'MENUNGGU',
          };
        } catch {
          showToast('Gagal menyimpan setoran ke Colab.', 'err');
          return null;
        } finally {
          setIsBusy(false);
        }
      }

      if (user && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          const rec = await createSetoranInFirestore({
            owner_uid: user.uid,
            id_masyarakat: currentProfile.id_masyarakat,
            nama_penyetor: payload.nama_penyetor,
            id_titik: payload.id_titik,
            catatan_kondisi: payload.catatan_kondisi,
            items: payload.items,
            total_berat_kg: totalBerat,
            total_poin_didapat: totalPoin,
          });
          setData((prev) => ({
            ...prev,
            transaksiSetoran: [rec, ...prev.transaksiSetoran],
          }));
          showToast(`Setoran ${rec.kode_setoran} tersimpan ke Firestore.`);
          return rec;
        } catch {
          showToast('Gagal menyimpan setoran ke Firestore.', 'err');
          return null;
        } finally {
          setIsBusy(false);
        }
      }

      const num = Math.floor(1000 + Math.random() * 9000);
      const kode = `EW-2026-${num}`;
      const rec: TransaksiSetoran = {
        id_setoran: kode,
        kode_setoran: kode,
        owner_uid: currentProfile.owner_uid,
        id_masyarakat: currentProfile.id_masyarakat,
        nama_penyetor: payload.nama_penyetor.trim(),
        id_titik: payload.id_titik,
        id_petugas_verifikator: null,
        waktu_setor: new Date().toISOString().slice(0, 19),
        total_berat_kg: Number(totalBerat.toFixed(2)),
        total_poin_didapat: totalPoin,
        status: 'MENUNGGU',
        catatan_kondisi: payload.catatan_kondisi?.trim() || null,
        details: payload.items.map((it, i) => ({
          id_detail_setoran: `DET-${num}-${i + 1}`,
          id_setoran: kode,
          id_kategori: it.id_kategori,
          deskripsi_perangkat: it.deskripsi_perangkat.trim(),
          jumlah_unit: it.jumlah_unit,
          berat_kg: it.berat_kg,
          konfirmasi_hapus_data: it.konfirmasi_hapus_data,
        })),
      };
      setData((prev) => ({
        ...prev,
        transaksiSetoran: [rec, ...prev.transaksiSetoran],
      }));
      showToast(`Permintaan setoran ${kode} tercatat (simulasi).`);
      return rec;
    },
    [data.kategoriEwaste, user, isCloudSynced, hasSeededMaster, currentProfile, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const verifySetoran: EwasteContextValue['verifySetoran'] = useCallback(
    async ({ setoran, beratTerukurKg, poinFinal, status, idPetugas }) => {
      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(
            `${colabUrl}/api/setoran/${encodeURIComponent(setoran.id_setoran)}/verifikasi`,
            {
              method: 'PATCH',
              headers: COLAB_HEADERS,
              body: JSON.stringify({
                id_petugas: idPetugas,
                berat_terukur_kg: beratTerukurKg,
                status,
              }),
            },
          );
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast(`Setoran ${setoran.kode_setoran} diperbarui di SQLite Colab.`);
        } catch {
          showToast('Gagal memverifikasi setoran di Colab.', 'err');
        } finally {
          setIsBusy(false);
        }
        return;
      }

      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          await verifySetoranInFirestore({ setoran, beratTerukurKg, poinFinal, status, idPetugas });
        } catch {
          showToast('Gagal memverifikasi setoran di Firestore.', 'err');
          setIsBusy(false);
          return;
        }
        setIsBusy(false);
      }

      setData((prev) => ({
        ...prev,
        transaksiSetoran: prev.transaksiSetoran.map((s) =>
          s.id_setoran === setoran.id_setoran
            ? {
                ...s,
                status,
                id_petugas_verifikator: idPetugas,
                total_berat_kg: Number(beratTerukurKg.toFixed(2)),
                total_poin_didapat: poinFinal,
              }
            : s,
        ),
        titikDropoff:
          status === 'TERVERIFIKASI'
            ? prev.titikDropoff.map((t) =>
                t.id_titik === setoran.id_titik
                  ? {
                      ...t,
                      beban_saat_ini_kg: Number((t.beban_saat_ini_kg + beratTerukurKg).toFixed(2)),
                    }
                  : t,
              )
            : prev.titikDropoff,
        masyarakat:
          status === 'TERVERIFIKASI'
            ? prev.masyarakat.map((m) =>
                m.id_masyarakat === setoran.id_masyarakat
                  ? { ...m, saldo_poin: m.saldo_poin + poinFinal }
                  : m,
              )
            : prev.masyarakat,
      }));
      showToast(
        status === 'TERVERIFIKASI'
          ? `Setoran ${setoran.kode_setoran} terverifikasi (+${poinFinal} poin).`
          : `Setoran ${setoran.kode_setoran} ditolak.`,
        status === 'TERVERIFIKASI' ? 'ok' : 'warn',
      );
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const createManifest: EwasteContextValue['createManifest'] = useCallback(
    async (payload) => {
      const beratKirim = payload.items.reduce((acc, it) => acc + it.berat_kg, 0);
      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(`${colabUrl}/api/manifest`, {
            method: 'POST',
            headers: COLAB_HEADERS,
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast(`Manifest ${payload.kode_manifest.toUpperCase()} disimpan ke SQLite Colab.`);
          return {
            id_manifest: payload.kode_manifest.toUpperCase(),
            kode_manifest: payload.kode_manifest.toUpperCase(),
            id_titik_asal: payload.id_titik_asal,
            id_fasilitas_tujuan: payload.id_fasilitas_tujuan,
            id_kurir: payload.id_kurir,
            waktu_berangkat: new Date().toISOString().slice(0, 19),
            berat_kirim_kg: beratKirim,
            status_manifest: 'DALAM_PERJALANAN',
            is_public_tracking: true,
          };
        } catch {
          showToast('Gagal membuat manifest di Colab.', 'err');
          return null;
        } finally {
          setIsBusy(false);
        }
      }

      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          const rec = await createManifestInFirestore({ ...payload, berat_kirim_kg: beratKirim });
          setData((prev) => ({
            ...prev,
            manifestPengangkutan: [rec, ...prev.manifestPengangkutan],
          }));
          showToast(`Manifest ${rec.kode_manifest} dibuat di Firestore.`);
          return rec;
        } catch {
          showToast('Gagal membuat manifest di Firestore.', 'err');
          return null;
        } finally {
          setIsBusy(false);
        }
      }

      const id = payload.kode_manifest.toUpperCase().trim();
      const rec: ManifestPengangkutan = {
        id_manifest: id,
        kode_manifest: id,
        id_titik_asal: payload.id_titik_asal,
        id_fasilitas_tujuan: payload.id_fasilitas_tujuan,
        id_kurir: payload.id_kurir,
        waktu_berangkat: new Date().toISOString().slice(0, 19),
        waktu_tiba: null,
        berat_kirim_kg: Number(beratKirim.toFixed(2)),
        berat_terima_kg: null,
        status_manifest: 'DALAM_PERJALANAN',
        is_public_tracking: true,
        details: payload.items.map((it, idx) => ({
          id_detail_manifest: `DM-${id}-${idx + 1}`,
          id_manifest: id,
          id_kategori: it.id_kategori,
          kode_wadah_segel: it.kode_wadah_segel.trim(),
          berat_kg: it.berat_kg,
        })),
      };
      setData((prev) => ({
        ...prev,
        manifestPengangkutan: [rec, ...prev.manifestPengangkutan],
      }));
      showToast(`Manifest ${id} dibuat (simulasi).`);
      return rec;
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const receiveManifest: EwasteContextValue['receiveManifest'] = useCallback(
    async ({ manifest, berat_terima_kg }) => {
      const selisih = Math.abs(manifest.berat_kirim_kg - berat_terima_kg);
      const status_manifest = selisih <= 0.1 ? 'DITERIMA_SESUAI' : 'SELISIH_BERAT';

      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(
            `${colabUrl}/api/manifest/${encodeURIComponent(manifest.id_manifest)}/terima`,
            {
              method: 'PATCH',
              headers: COLAB_HEADERS,
              body: JSON.stringify({ berat_terima_kg }),
            },
          );
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast(`Serah terima ${manifest.kode_manifest} tersimpan di SQLite Colab.`);
        } catch {
          showToast('Gagal memperbarui manifest di Colab.', 'err');
        } finally {
          setIsBusy(false);
        }
        return;
      }

      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          await receiveManifestInFirestore({
            id_manifest: manifest.id_manifest,
            berat_terima_kg,
            status_manifest,
          });
        } catch {
          showToast('Gagal memperbarui serah terima manifest.', 'err');
          setIsBusy(false);
          return;
        }
        setIsBusy(false);
      }

      setData((prev) => ({
        ...prev,
        manifestPengangkutan: prev.manifestPengangkutan.map((m) =>
          m.id_manifest === manifest.id_manifest
            ? {
                ...m,
                waktu_tiba: new Date().toISOString().slice(0, 19),
                berat_terima_kg: Number(berat_terima_kg.toFixed(2)),
                status_manifest,
              }
            : m,
        ),
      }));
      showToast(
        status_manifest === 'DITERIMA_SESUAI'
          ? `Manifest ${manifest.kode_manifest} diterima sesuai berat.`
          : `Manifest ${manifest.kode_manifest} tercatat selisih ${selisih.toFixed(2)} kg.`,
        status_manifest === 'DITERIMA_SESUAI' ? 'ok' : 'warn',
      );
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const createBatch: EwasteContextValue['createBatch'] = useCallback(
    async (payload) => {
      const id = payload.kode_batch.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '-');
      const rec: BatchPembongkaran = { ...payload, id_batch: id, kode_batch: id };
      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(`${colabUrl}/api/batch`, {
            method: 'POST',
            headers: COLAB_HEADERS,
            body: JSON.stringify({ ...payload, kode_batch: id }),
          });
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast(`Batch ${id} tersimpan ke SQLite Colab.`);
        } catch {
          showToast('Gagal menyimpan batch (cek validasi massa trigger).', 'err');
        } finally {
          setIsBusy(false);
        }
        return;
      }

      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          await createBatchInFirestore(rec);
        } catch {
          showToast('Gagal menyimpan batch pembongkaran.', 'err');
          setIsBusy(false);
          return;
        }
        setIsBusy(false);
      }
      setData((prev) => ({
        ...prev,
        batchPembongkaran: [rec, ...prev.batchPembongkaran],
      }));
      showToast(`Batch ${id} berhasil dicatat.`);
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const createAudit: EwasteContextValue['createAudit'] = useCallback(
    async (payload) => {
      const id = `AUD-2026-${Math.floor(10 + Math.random() * 89)}`;
      const rec: AuditKepatuhan = { ...payload, id_audit: id, catatan: payload.catatan || null };
      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(`${colabUrl}/api/audit`, {
            method: 'POST',
            headers: COLAB_HEADERS,
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast('Hasil audit tersimpan ke SQLite Colab.');
        } catch {
          showToast('Gagal menyimpan audit ke Colab.', 'err');
        } finally {
          setIsBusy(false);
        }
        return;
      }

      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          await createAuditInFirestore(rec);
        } catch {
          showToast('Gagal menyimpan audit kepatuhan.', 'err');
          setIsBusy(false);
          return;
        }
        setIsBusy(false);
      }
      setData((prev) => ({
        ...prev,
        auditKepatuhan: [rec, ...prev.auditKepatuhan],
      }));
      showToast(`Audit ${id} berhasil dicatat.`);
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const redeemReward: EwasteContextValue['redeemReward'] = useCallback(
    async (nama_hadiah, poin_terpakai) => {
      if (currentProfile.saldo_poin < poin_terpakai) {
        showToast('Saldo poin belum mencukupi untuk penukaran ini.', 'warn');
        return false;
      }

      if (colabConnected && colabUrl) {
        setIsBusy(true);
        try {
          const res = await fetch(`${colabUrl}/api/reward/tukar`, {
            method: 'POST',
            headers: COLAB_HEADERS,
            body: JSON.stringify({
              id_masyarakat: currentProfile.id_masyarakat,
              nama_hadiah,
              poin_terpakai,
            }),
          });
          if (!res.ok) throw new Error('Colab error');
          await syncFromColab();
          showToast(`Penukaran "${nama_hadiah}" tersimpan ke SQLite Colab.`);
          return true;
        } catch {
          showToast('Gagal menukar poin di Colab.', 'err');
          return false;
        } finally {
          setIsBusy(false);
        }
      }

      if (user && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          const rec = await redeemPointsInFirestore({
            owner_uid: user.uid,
            id_masyarakat: currentProfile.id_masyarakat,
            nama_hadiah,
            poin_terpakai,
            saldo_sekarang: currentProfile.saldo_poin,
          });
          setData((prev) => ({
            ...prev,
            penukaranPoin: [rec, ...prev.penukaranPoin],
            masyarakat: prev.masyarakat.map((m) =>
              m.id_masyarakat === currentProfile.id_masyarakat
                ? { ...m, saldo_poin: Math.max(0, m.saldo_poin - poin_terpakai) }
                : m,
            ),
          }));
          showToast(`Penukaran "${nama_hadiah}" tersimpan ke Firestore.`);
          return true;
        } catch {
          showToast('Gagal menukar poin di Firestore.', 'err');
          return false;
        } finally {
          setIsBusy(false);
        }
      }

      const rec = {
        id_penukaran: `PNK-${Date.now().toString().slice(-4)}`,
        owner_uid: currentProfile.owner_uid,
        id_masyarakat: currentProfile.id_masyarakat,
        nama_hadiah,
        poin_terpakai,
        waktu_tukar: new Date().toISOString().slice(0, 19),
        status: 'DIPROSES' as const,
      };
      setData((prev) => ({
        ...prev,
        penukaranPoin: [rec, ...prev.penukaranPoin],
        masyarakat: prev.masyarakat.map((m) =>
          m.id_masyarakat === currentProfile.id_masyarakat
            ? { ...m, saldo_poin: Math.max(0, m.saldo_poin - poin_terpakai) }
            : m,
        ),
      }));
      showToast(`Penukaran "${nama_hadiah}" tercatat (simulasi).`);
      return true;
    },
    [currentProfile, user, isCloudSynced, hasSeededMaster, showToast, colabConnected, colabUrl, syncFromColab],
  );

  const completeRedemption: EwasteContextValue['completeRedemption'] = useCallback(
    async (id_penukaran) => {
      if (user && isAdmin && isCloudSynced && hasSeededMaster) {
        setIsBusy(true);
        try {
          await updatePenukaranStatusInFirestore(id_penukaran, 'SELESAI');
        } catch {
          showToast('Gagal memperbarui status penukaran.', 'err');
          setIsBusy(false);
          return;
        }
        setIsBusy(false);
      }
      setData((prev) => ({
        ...prev,
        penukaranPoin: prev.penukaranPoin.map((p) =>
          p.id_penukaran === id_penukaran ? { ...p, status: 'SELESAI' } : p,
        ),
      }));
      showToast(`Penukaran ${id_penukaran} ditandai selesai.`);
    },
    [user, isAdmin, isCloudSynced, hasSeededMaster, showToast],
  );

  const value: EwasteContextValue = {
    data,
    user,
    authReady,
    isAdmin,
    isCloudSynced,
    isBusy,
    hasSeededMaster,
    currentProfile,
    roleView,
    setRoleView,
    activePage,
    setActivePage,
    toast,
    showToast,
    signInGoogle,
    signOutGoogle,
    seedCloudData,
    refreshCloudData,
    colabUrl,
    colabConnected,
    colabTableCounts,
    connectColab,
    disconnectColab,
    syncFromColab,
    submitSetoran,
    verifySetoran,
    createManifest,
    receiveManifest,
    createBatch,
    createAudit,
    redeemReward,
    completeRedemption,
  };

  return <EwasteContext.Provider value={value}>{children}</EwasteContext.Provider>;
}

export function useEwaste(): EwasteContextValue {
  const ctx = useContext(EwasteContext);
  if (!ctx) throw new Error('useEwaste must be used inside EwasteProvider');
  return ctx;
}
