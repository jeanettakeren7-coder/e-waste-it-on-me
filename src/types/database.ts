export type PeranOperator =
  | 'PETUGAS_DROPOFF'
  | 'KURIR_B3'
  | 'TEKNISI_BONGKAR'
  | 'AUDITOR_KLH';

export type StatusTitikDropoff = 'AKTIF' | 'PENUH' | 'PEMELIHARAAN';
export type JenisFasilitas = 'PEMBONGKARAN' | 'SMELTER' | 'PEMROSESAN_B3';
export type StatusKepatuhan = 'PATUH' | 'PERINGATAN' | 'DICABUT';
export type StatusSetoran = 'MENUNGGU' | 'TERVERIFIKASI' | 'DITOLAK';
export type StatusManifest = 'DALAM_PERJALANAN' | 'DITERIMA_SESUAI' | 'SELISIH_BERAT';
export type HasilAudit = 'MEMENUHI_SYARAT' | 'PERINGATAN' | 'TIDAK_PATUH';
export type StatusPenukaran = 'DIPROSES' | 'SELESAI';

export type AppRoleView =
  | 'Warga Sipil'
  | 'Petugas Drop-off'
  | 'Driver Terverifikasi'
  | 'Teknisi Pengolah'
  | 'Pengawas Lingkungan';

export type PageId =
  | 'dashboard'
  | 'setor'
  | 'tracking'
  | 'dropoff'
  | 'transport'
  | 'facility'
  | 'audit'
  | 'reward'
  | 'reports'
  | 'schema'
  | 'colab'
  | 'figma';

export interface Masyarakat {
  id_masyarakat: string;
  owner_uid: string;
  nama_lengkap: string;
  email: string;
  no_telepon?: string | null;
  saldo_poin: number;
}

export interface PetugasOperator {
  id_petugas: string;
  nama_lengkap: string;
  peran: PeranOperator;
  no_sertifikat: string;
}

export interface TitikDropoff {
  id_titik: string;
  id_petugas_pj: string;
  nama_lokasi: string;
  kota: string;
  alamat: string;
  kapasitas_maks_kg: number;
  beban_saat_ini_kg: number;
  status: StatusTitikDropoff;
}

export interface FasilitasDaurUlang {
  id_fasilitas: string;
  nama_perusahaan: string;
  no_izin_b3_klh: string;
  tgl_kadaluarsa_izin: string;
  jenis_fasilitas: JenisFasilitas;
  status_kepatuhan: StatusKepatuhan;
}

export interface KategoriEwaste {
  id_kategori: string;
  kode_limbah_b3: string;
  nama_kategori: string;
  kandungan_beracun: string;
  poin_per_kg: number;
  hemat_co2_per_kg: number;
}

export interface DetailSetoran {
  id_detail_setoran: string;
  id_setoran: string;
  id_kategori: string;
  deskripsi_perangkat: string;
  jumlah_unit: number;
  berat_kg: number;
  konfirmasi_hapus_data: boolean;
}

export interface TransaksiSetoran {
  id_setoran: string;
  kode_setoran: string;
  owner_uid: string;
  id_masyarakat: string;
  nama_penyetor: string;
  id_titik: string;
  id_petugas_verifikator?: string | null;
  waktu_setor: string;
  total_berat_kg: number;
  total_poin_didapat: number;
  status: StatusSetoran;
  catatan_kondisi?: string | null;
  created_at?: unknown;
  details?: DetailSetoran[];
}

export interface DetailManifest {
  id_detail_manifest: string;
  id_manifest: string;
  id_kategori: string;
  kode_wadah_segel: string;
  berat_kg: number;
}

export interface ManifestPengangkutan {
  id_manifest: string;
  kode_manifest: string;
  id_titik_asal: string;
  id_fasilitas_tujuan: string;
  id_kurir: string;
  waktu_berangkat: string;
  waktu_tiba?: string | null;
  berat_kirim_kg: number;
  berat_terima_kg?: number | null;
  status_manifest: StatusManifest;
  is_public_tracking: boolean;
  details?: DetailManifest[];
}

export interface BatchPembongkaran {
  id_batch: string;
  kode_batch: string;
  id_manifest: string;
  id_fasilitas: string;
  id_teknisi: string;
  tgl_proses: string;
  berat_masuk_kg: number;
  logam_pulih_kg: number;
  residu_b3_kg: number;
  catatan?: string | null;
}

export interface AuditKepatuhan {
  id_audit: string;
  id_fasilitas: string;
  id_auditor: string;
  tgl_audit: string;
  lolos_uji_emisi_udara: boolean;
  lolos_uji_tanah_air: boolean;
  hasil_audit: HasilAudit;
  catatan?: string | null;
}

export interface PenukaranPoin {
  id_penukaran: string;
  owner_uid: string;
  id_masyarakat: string;
  nama_hadiah: string;
  poin_terpakai: number;
  waktu_tukar: string;
  status: StatusPenukaran;
}

export interface RewardCatalogItem {
  id: string;
  nama_hadiah: string;
  deskripsi: string;
  poin_dibutuhkan: number;
  mitra: string;
}

export interface AppDataState {
  masyarakat: Masyarakat[];
  petugasOperator: PetugasOperator[];
  titikDropoff: TitikDropoff[];
  fasilitasDaurUlang: FasilitasDaurUlang[];
  kategoriEwaste: KategoriEwaste[];
  transaksiSetoran: TransaksiSetoran[];
  manifestPengangkutan: ManifestPengangkutan[];
  batchPembongkaran: BatchPembongkaran[];
  auditKepatuhan: AuditKepatuhan[];
  penukaranPoin: PenukaranPoin[];
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
