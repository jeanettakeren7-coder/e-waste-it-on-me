import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ADMIN_EMAIL, INITIAL_DEMO_DATA } from '../data/seedData';
import { db, handleFirestoreError } from '../lib/firebase';
import {
  AppDataState,
  AuditKepatuhan,
  BatchPembongkaran,
  DetailManifest,
  DetailSetoran,
  FasilitasDaurUlang,
  HasilAudit,
  KategoriEwaste,
  ManifestPengangkutan,
  Masyarakat,
  OperationType,
  PenukaranPoin,
  PetugasOperator,
  StatusManifest,
  StatusSetoran,
  TitikDropoff,
  TransaksiSetoran,
} from '../types/database';

const SAFE_ID_RE = /^[a-zA-Z0-9_-]+$/;

function sanitizeId(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
  if (!SAFE_ID_RE.test(cleaned)) {
    return `ID-${Date.now()}`;
  }
  return cleaned;
}

function clampStr(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export function isUserAdmin(email?: string | null, emailVerified?: boolean | null): boolean {
  return Boolean(emailVerified && email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
}

export async function ensureCitizenProfile(
  uid: string,
  displayName: string,
  email: string,
  phone?: string,
): Promise<Masyarakat> {
  const safeUid = sanitizeId(uid);
  const path = `masyarakat/${safeUid}`;
  try {
    const ref = doc(db, 'masyarakat', safeUid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as Masyarakat;
    }
    const profile: Masyarakat = {
      id_masyarakat: safeUid,
      owner_uid: safeUid,
      nama_lengkap: clampStr(displayName || email.split('@')[0] || 'Warga', 150),
      email: clampStr(email, 150),
      no_telepon: phone ? clampStr(phone, 25) : null,
      saldo_poin: 0,
    };
    await setDoc(ref, profile);
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadFirestoreData(
  uid: string,
  admin: boolean,
): Promise<{ data: Partial<AppDataState>; hasSeededMaster: boolean }> {
  const result: Partial<AppDataState> = {};

  try {
    const [petugasSnap, titikSnap, fasilitasSnap, kategoriSnap] = await Promise.all([
      getDocs(query(collection(db, 'petugas_operator'), limit(100))),
      getDocs(query(collection(db, 'titik_dropoff'), limit(100))),
      getDocs(query(collection(db, 'fasilitas_daur_ulang'), limit(100))),
      getDocs(query(collection(db, 'kategori_ewaste'), limit(100))),
    ]);

    result.petugasOperator = petugasSnap.docs.map((d) => d.data() as PetugasOperator);
    result.titikDropoff = titikSnap.docs.map((d) => d.data() as TitikDropoff);
    result.fasilitasDaurUlang = fasilitasSnap.docs.map((d) => d.data() as FasilitasDaurUlang);
    result.kategoriEwaste = kategoriSnap.docs.map((d) => d.data() as KategoriEwaste);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'master_collections');
  }

  try {
    const setoranQuery = admin
      ? query(collection(db, 'transaksi_setoran'), limit(100))
      : query(collection(db, 'transaksi_setoran'), where('owner_uid', '==', uid), limit(100));
    const setoranSnap = await getDocs(setoranQuery);
    const setoranList: TransaksiSetoran[] = [];
    for (const docSnap of setoranSnap.docs) {
      const base = docSnap.data() as TransaksiSetoran;
      const detSnap = await getDocs(
        query(collection(db, 'transaksi_setoran', docSnap.id, 'detail_setoran'), limit(30)),
      );
      setoranList.push({
        ...base,
        details: detSnap.docs.map((x) => x.data() as DetailSetoran),
      });
    }
    result.transaksiSetoran = setoranList;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'transaksi_setoran');
  }

  try {
    const manifestQuery = admin
      ? query(collection(db, 'manifest_pengangkutan'), limit(100))
      : query(
          collection(db, 'manifest_pengangkutan'),
          where('is_public_tracking', '==', true),
          limit(100),
        );
    const manifestSnap = await getDocs(manifestQuery);
    const manifestList: ManifestPengangkutan[] = [];
    for (const docSnap of manifestSnap.docs) {
      const base = docSnap.data() as ManifestPengangkutan;
      const detSnap = await getDocs(
        query(collection(db, 'manifest_pengangkutan', docSnap.id, 'detail_manifest'), limit(30)),
      );
      manifestList.push({
        ...base,
        details: detSnap.docs.map((x) => x.data() as DetailManifest),
      });
    }
    result.manifestPengangkutan = manifestList;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'manifest_pengangkutan');
  }

  try {
    const penukaranQuery = admin
      ? query(collection(db, 'penukaran_poin'), limit(100))
      : query(collection(db, 'penukaran_poin'), where('owner_uid', '==', uid), limit(100));
    const penukaranSnap = await getDocs(penukaranQuery);
    result.penukaranPoin = penukaranSnap.docs.map((d) => d.data() as PenukaranPoin);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'penukaran_poin');
  }

  if (admin) {
    try {
      const [masySnap, batchSnap, auditSnap] = await Promise.all([
        getDocs(query(collection(db, 'masyarakat'), limit(100))),
        getDocs(query(collection(db, 'batch_pembongkaran'), limit(100))),
        getDocs(query(collection(db, 'audit_kepatuhan'), limit(100))),
      ]);
      result.masyarakat = masySnap.docs.map((d) => d.data() as Masyarakat);
      result.batchPembongkaran = batchSnap.docs.map((d) => d.data() as BatchPembongkaran);
      result.auditKepatuhan = auditSnap.docs.map((d) => d.data() as AuditKepatuhan);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admin_collections');
    }
  } else {
    try {
      const mySnap = await getDoc(doc(db, 'masyarakat', sanitizeId(uid)));
      result.masyarakat = mySnap.exists() ? [mySnap.data() as Masyarakat] : [];
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `masyarakat/${uid}`);
    }
  }

  const hasSeededMaster = Boolean(
    result.titikDropoff && result.titikDropoff.length > 0 && result.kategoriEwaste && result.kategoriEwaste.length > 0,
  );

  return { data: result, hasSeededMaster };
}

export async function seedDemoDataToFirestore(adminUid: string): Promise<boolean> {
  const sentinelRef = doc(db, 'app_meta', 'seed');
  try {
    const sentinel = await getDoc(sentinelRef);
    if (sentinel.exists()) {
      return false;
    }

    const batch = writeBatch(db);

    for (const p of INITIAL_DEMO_DATA.petugasOperator) {
      batch.set(doc(db, 'petugas_operator', p.id_petugas), p);
    }
    for (const t of INITIAL_DEMO_DATA.titikDropoff) {
      batch.set(doc(db, 'titik_dropoff', t.id_titik), t);
    }
    for (const f of INITIAL_DEMO_DATA.fasilitasDaurUlang) {
      batch.set(doc(db, 'fasilitas_daur_ulang', f.id_fasilitas), f);
    }
    for (const k of INITIAL_DEMO_DATA.kategoriEwaste) {
      batch.set(doc(db, 'kategori_ewaste', k.id_kategori), k);
    }
    for (const m of INITIAL_DEMO_DATA.manifestPengangkutan) {
      const { details, ...base } = m;
      batch.set(doc(db, 'manifest_pengangkutan', m.id_manifest), base);
      for (const dm of details || []) {
        batch.set(
          doc(db, 'manifest_pengangkutan', m.id_manifest, 'detail_manifest', dm.id_detail_manifest),
          dm,
        );
      }
    }
    for (const b of INITIAL_DEMO_DATA.batchPembongkaran) {
      batch.set(doc(db, 'batch_pembongkaran', b.id_batch), b);
    }
    for (const a of INITIAL_DEMO_DATA.auditKepatuhan) {
      batch.set(doc(db, 'audit_kepatuhan', a.id_audit), a);
    }

    batch.set(sentinelRef, {
      seeded: true,
      seeded_by: sanitizeId(adminUid),
      seeded_at: new Date().toISOString().slice(0, 30),
    });

    await batch.commit();
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'app_meta/seed');
  }
}

export async function createSetoranInFirestore(payload: {
  owner_uid: string;
  id_masyarakat: string;
  nama_penyetor: string;
  id_titik: string;
  catatan_kondisi?: string;
  items: Array<{
    id_kategori: string;
    deskripsi_perangkat: string;
    jumlah_unit: number;
    berat_kg: number;
    konfirmasi_hapus_data: boolean;
  }>;
  total_berat_kg: number;
  total_poin_didapat: number;
}): Promise<TransaksiSetoran> {
  const num = Math.floor(1000 + Math.random() * 9000);
  const kode = `EW-2026-${num}`;
  const setoranId = sanitizeId(kode);
  const waktu = new Date().toISOString().slice(0, 19);

  const record: TransaksiSetoran = {
    id_setoran: setoranId,
    kode_setoran: kode,
    owner_uid: sanitizeId(payload.owner_uid),
    id_masyarakat: sanitizeId(payload.id_masyarakat),
    nama_penyetor: clampStr(payload.nama_penyetor, 150),
    id_titik: sanitizeId(payload.id_titik),
    id_petugas_verifikator: null,
    waktu_setor: waktu,
    total_berat_kg: Number(payload.total_berat_kg.toFixed(2)),
    total_poin_didapat: Math.max(0, Math.round(payload.total_poin_didapat)),
    status: 'MENUNGGU',
    catatan_kondisi: payload.catatan_kondisi ? clampStr(payload.catatan_kondisi, 500) : null,
  };

  const details: DetailSetoran[] = payload.items.map((item, idx) => ({
    id_detail_setoran: sanitizeId(`DET-${num}-${idx + 1}`),
    id_setoran: setoranId,
    id_kategori: sanitizeId(item.id_kategori),
    deskripsi_perangkat: clampStr(item.deskripsi_perangkat, 255),
    jumlah_unit: Math.max(1, Math.round(item.jumlah_unit)),
    berat_kg: Number(item.berat_kg.toFixed(2)),
    konfirmasi_hapus_data: Boolean(item.konfirmasi_hapus_data),
  }));

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'transaksi_setoran', setoranId), {
      ...record,
      created_at: serverTimestamp(),
    });
    for (const d of details) {
      batch.set(doc(db, 'transaksi_setoran', setoranId, 'detail_setoran', d.id_detail_setoran), d);
    }
    await batch.commit();
    return { ...record, details };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `transaksi_setoran/${setoranId}`);
  }
}

export async function verifySetoranInFirestore(params: {
  setoran: TransaksiSetoran;
  beratTerukurKg: number;
  poinFinal: number;
  status: StatusSetoran;
  idPetugas: string;
}): Promise<void> {
  const path = `transaksi_setoran/${params.setoran.id_setoran}`;
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'transaksi_setoran', params.setoran.id_setoran), {
      status: params.status,
      id_petugas_verifikator: sanitizeId(params.idPetugas),
      total_berat_kg: Number(params.beratTerukurKg.toFixed(2)),
      total_poin_didapat: Math.max(0, Math.round(params.poinFinal)),
    });

    if (params.status === 'TERVERIFIKASI') {
      batch.update(doc(db, 'titik_dropoff', params.setoran.id_titik), {
        beban_saat_ini_kg: increment(Number(params.beratTerukurKg.toFixed(2))),
      });
      const masyRef = doc(db, 'masyarakat', params.setoran.id_masyarakat);
      const masySnap = await getDoc(masyRef);
      if (masySnap.exists()) {
        batch.update(masyRef, {
          saldo_poin: increment(Math.max(0, Math.round(params.poinFinal))),
        });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createManifestInFirestore(payload: {
  kode_manifest: string;
  id_titik_asal: string;
  id_fasilitas_tujuan: string;
  id_kurir: string;
  berat_kirim_kg: number;
  items: Array<{ id_kategori: string; kode_wadah_segel: string; berat_kg: number }>;
}): Promise<ManifestPengangkutan> {
  const manifestId = sanitizeId(payload.kode_manifest.toUpperCase());
  const record: ManifestPengangkutan = {
    id_manifest: manifestId,
    kode_manifest: clampStr(payload.kode_manifest.toUpperCase(), 50),
    id_titik_asal: sanitizeId(payload.id_titik_asal),
    id_fasilitas_tujuan: sanitizeId(payload.id_fasilitas_tujuan),
    id_kurir: sanitizeId(payload.id_kurir),
    waktu_berangkat: new Date().toISOString().slice(0, 19),
    waktu_tiba: null,
    berat_kirim_kg: Number(payload.berat_kirim_kg.toFixed(2)),
    berat_terima_kg: null,
    status_manifest: 'DALAM_PERJALANAN',
    is_public_tracking: true,
  };

  const details: DetailManifest[] = payload.items.map((item, idx) => ({
    id_detail_manifest: sanitizeId(`DM-${manifestId}-${idx + 1}`),
    id_manifest: manifestId,
    id_kategori: sanitizeId(item.id_kategori),
    kode_wadah_segel: clampStr(item.kode_wadah_segel, 60),
    berat_kg: Number(item.berat_kg.toFixed(2)),
  }));

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'manifest_pengangkutan', manifestId), record);
    for (const d of details) {
      batch.set(doc(db, 'manifest_pengangkutan', manifestId, 'detail_manifest', d.id_detail_manifest), d);
    }
    await batch.commit();
    return { ...record, details };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `manifest_pengangkutan/${manifestId}`);
  }
}

export async function receiveManifestInFirestore(params: {
  id_manifest: string;
  berat_terima_kg: number;
  status_manifest: StatusManifest;
}): Promise<void> {
  const path = `manifest_pengangkutan/${params.id_manifest}`;
  try {
    await updateDoc(doc(db, 'manifest_pengangkutan', params.id_manifest), {
      waktu_tiba: new Date().toISOString().slice(0, 19),
      berat_terima_kg: Number(params.berat_terima_kg.toFixed(2)),
      status_manifest: params.status_manifest,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createBatchInFirestore(batchRec: BatchPembongkaran): Promise<void> {
  const id = sanitizeId(batchRec.id_batch);
  try {
    await setDoc(doc(db, 'batch_pembongkaran', id), {
      ...batchRec,
      id_batch: id,
      catatan: batchRec.catatan ? clampStr(batchRec.catatan, 500) : null,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `batch_pembongkaran/${id}`);
  }
}

export async function createAuditInFirestore(auditRec: {
  id_audit: string;
  id_fasilitas: string;
  id_auditor: string;
  tgl_audit: string;
  lolos_uji_emisi_udara: boolean;
  lolos_uji_tanah_air: boolean;
  hasil_audit: HasilAudit;
  catatan?: string | null;
}): Promise<void> {
  const id = sanitizeId(auditRec.id_audit);
  try {
    await setDoc(doc(db, 'audit_kepatuhan', id), {
      ...auditRec,
      id_audit: id,
      catatan: auditRec.catatan ? clampStr(auditRec.catatan, 500) : null,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `audit_kepatuhan/${id}`);
  }
}

export async function redeemPointsInFirestore(params: {
  owner_uid: string;
  id_masyarakat: string;
  nama_hadiah: string;
  poin_terpakai: number;
  saldo_sekarang: number;
}): Promise<PenukaranPoin> {
  const id = sanitizeId(`PNK-${Date.now().toString().slice(-6)}`);
  const rec: PenukaranPoin = {
    id_penukaran: id,
    owner_uid: sanitizeId(params.owner_uid),
    id_masyarakat: sanitizeId(params.id_masyarakat),
    nama_hadiah: clampStr(params.nama_hadiah, 150),
    poin_terpakai: Math.round(params.poin_terpakai),
    waktu_tukar: new Date().toISOString().slice(0, 19),
    status: 'DIPROSES',
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'penukaran_poin', id), rec);
    batch.update(doc(db, 'masyarakat', sanitizeId(params.id_masyarakat)), {
      saldo_poin: Math.max(0, params.saldo_sekarang - rec.poin_terpakai),
    });
    await batch.commit();
    return rec;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `penukaran_poin/${id}`);
  }
}

export async function updatePenukaranStatusInFirestore(
  id_penukaran: string,
  status: 'DIPROSES' | 'SELESAI',
): Promise<void> {
  try {
    await updateDoc(doc(db, 'penukaran_poin', sanitizeId(id_penukaran)), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `penukaran_poin/${id_penukaran}`);
  }
}
