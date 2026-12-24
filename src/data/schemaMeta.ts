export interface SchemaAttribute {
  name: string;
  type: string;
  length: string;
  nullable: boolean;
  key?: 'PK' | 'FK' | 'UK' | 'PK, FK';
  domain?: string;
}

export interface SchemaEntityMeta {
  name: string;
  collection: string;
  description: string;
  attributes: SchemaAttribute[];
}

export interface SchemaRelationshipMeta {
  from: string;
  cardinality: string;
  label: string;
  participation: 'Mandatory' | 'Optional';
  to: string;
}

export const SCHEMA_ENTITIES: SchemaEntityMeta[] = [
  {
    name: 'MASYARAKAT',
    collection: 'masyarakat',
    description: 'Menampung profil dan saldo poin hadiah milik warga atau penyetor yang menyerahkan limbah elektronik di lokasi drop-off.',
    attributes: [
      { name: 'id_masyarakat', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'nama_lengkap', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'email', type: 'VARCHAR', length: '150', nullable: false, key: 'UK' },
      { name: 'no_telepon', type: 'VARCHAR', length: '25', nullable: true },
      { name: 'saldo_poin', type: 'INT', length: '-', nullable: false },
    ],
  },
  {
    name: 'PETUGAS_OPERATOR',
    collection: 'petugas_operator',
    description: 'Menampung staf operasional dan personil bersertifikat yang menangani penerimaan, pengangkutan limbah B3, pembongkaran, atau audit kepatuhan.',
    attributes: [
      { name: 'id_petugas', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'nama_lengkap', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'peran', type: 'VARCHAR', length: '30', nullable: false, domain: 'PETUGAS_DROPOFF | KURIR_B3 | TEKNISI_BONGKAR | AUDITOR_KLH' },
      { name: 'no_sertifikat', type: 'VARCHAR', length: '50', nullable: false, key: 'UK' },
    ],
  },
  {
    name: 'TITIK_DROPOFF',
    collection: 'titik_dropoff',
    description: 'Mewakili titik penyerahan di mana warga menitipkan limbah elektronik serta memantau kapasitas, beban saat ini, dan status operasional.',
    attributes: [
      { name: 'id_titik', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_petugas_pj', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'nama_lokasi', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'kota', type: 'VARCHAR', length: '100', nullable: false },
      { name: 'alamat', type: 'TEXT', length: '-', nullable: false },
      { name: 'kapasitas_maks_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'beban_saat_ini_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'status', type: 'VARCHAR', length: '20', nullable: false, domain: 'AKTIF | PENUH | PEMELIHARAAN' },
    ],
  },
  {
    name: 'FASILITAS_DAUR_ULANG',
    collection: 'fasilitas_daur_ulang',
    description: 'Mewakili fasilitas pengolahan, pembongkaran, atau peleburan termasuk rincian izin B3 dari KLH, tanggal kadaluarsa izin, dan status kepatuhan.',
    attributes: [
      { name: 'id_fasilitas', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'nama_perusahaan', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'no_izin_b3_klh', type: 'VARCHAR', length: '60', nullable: false, key: 'UK' },
      { name: 'tgl_kadaluarsa_izin', type: 'DATE', length: '-', nullable: false },
      { name: 'jenis_fasilitas', type: 'VARCHAR', length: '30', nullable: false, domain: 'PEMBONGKARAN | SMELTER | PEMROSESAN_B3' },
      { name: 'status_kepatuhan', type: 'VARCHAR', length: '25', nullable: false, domain: 'PATUH | PERINGATAN | DICABUT' },
    ],
  },
  {
    name: 'KATEGORI_EWASTE',
    collection: 'kategori_ewaste',
    description: 'Klasifikasi induk jenis limbah elektronik merujuk pada kode limbah B3, zat berbahaya, nilai poin per kg, serta estimasi penghematan CO2 per kg.',
    attributes: [
      { name: 'id_kategori', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'kode_limbah_b3', type: 'VARCHAR', length: '40', nullable: false },
      { name: 'nama_kategori', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'kandungan_beracun', type: 'TEXT', length: '-', nullable: false },
      { name: 'poin_per_kg', type: 'INT', length: '-', nullable: false },
      { name: 'hemat_co2_per_kg', type: 'NUMERIC', length: '10,2', nullable: false },
    ],
  },
  {
    name: 'TRANSAKSI_SETORAN',
    collection: 'transaksi_setoran',
    description: 'Mencatat setiap transaksi penyerahan limbah elektronik oleh warga termasuk total berat, poin yang diberikan, staf verifikasi, waktu, dan status.',
    attributes: [
      { name: 'id_setoran', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_masyarakat', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_titik', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_petugas_verifikator', type: 'INT', length: '-', nullable: true, key: 'FK' },
      { name: 'waktu_setor', type: 'TIMESTAMP', length: '-', nullable: false },
      { name: 'total_berat_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'total_poin_didapat', type: 'INT', length: '-', nullable: false },
      { name: 'status', type: 'VARCHAR', length: '20', nullable: false, domain: 'MENUNGGU | TERVERIFIKASI | DITOLAK' },
    ],
  },
  {
    name: 'DETAIL_SETORAN',
    collection: 'detail_setoran',
    description: 'Entitas asosiatif yang menguraikan transaksi penyetoran ke dalam kategori e-waste, deskripsi barang, jumlah unit, berat, dan konfirmasi penghapusan data.',
    attributes: [
      { name: 'id_detail_setoran', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_setoran', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_kategori', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'deskripsi_perangkat', type: 'VARCHAR', length: '255', nullable: false },
      { name: 'jumlah_unit', type: 'INT', length: '-', nullable: false },
      { name: 'berat_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'konfirmasi_hapus_data', type: 'BOOLEAN', length: '-', nullable: false },
    ],
  },
  {
    name: 'MANIFEST_PENGANGKUTAN',
    collection: 'manifest_pengangkutan',
    description: 'Melacak pengiriman limbah berbahaya dari stasiun penyerahan ke fasilitas daur ulang melalui kurir beserta waktu, bobot, dan status manifest.',
    attributes: [
      { name: 'id_manifest', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'kode_manifest', type: 'VARCHAR', length: '50', nullable: false, key: 'UK' },
      { name: 'id_titik_asal', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_fasilitas_tujuan', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_kurir', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'waktu_berangkat', type: 'TIMESTAMP', length: '-', nullable: false },
      { name: 'waktu_tiba', type: 'TIMESTAMP', length: '-', nullable: true },
      { name: 'berat_kirim_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'berat_terima_kg', type: 'NUMERIC', length: '10,2', nullable: true },
      { name: 'status_manifest', type: 'VARCHAR', length: '30', nullable: false, domain: 'DALAM_PERJALANAN | DITERIMA_SESUAI | SELISIH_BERAT' },
    ],
  },
  {
    name: 'DETAIL_MANIFEST',
    collection: 'detail_manifest',
    description: 'Entitas asosiatif yang merinci kategori limbah elektronik, kode wadah tertutup bersegel, serta bobot yang tercakup dalam manifest pengangkutan.',
    attributes: [
      { name: 'id_detail_manifest', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_manifest', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_kategori', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'kode_wadah_segel', type: 'VARCHAR', length: '60', nullable: false },
      { name: 'berat_kg', type: 'NUMERIC', length: '10,2', nullable: false },
    ],
  },
  {
    name: 'BATCH_PEMBONGKARAN',
    collection: 'batch_pembongkaran',
    description: 'Mencatat proses pembongkaran dan pemulihan material dalam kelompok kerja (batch) di fasilitas daur ulang beserta logam pulih dan residu B3.',
    attributes: [
      { name: 'id_batch', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_manifest', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_fasilitas', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_teknisi', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'tgl_proses', type: 'DATE', length: '-', nullable: false },
      { name: 'berat_masuk_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'logam_pulih_kg', type: 'NUMERIC', length: '10,2', nullable: false },
      { name: 'residu_b3_kg', type: 'NUMERIC', length: '10,2', nullable: false },
    ],
  },
  {
    name: 'AUDIT_KEPATUHAN',
    collection: 'audit_kepatuhan',
    description: 'Mencatat inspeksi kepatuhan lingkungan dan regulasi di fasilitas daur ulang mencakup uji emisi udara, pengujian tanah/air, hasil audit, dan catatan.',
    attributes: [
      { name: 'id_audit', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_fasilitas', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'id_auditor', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'tgl_audit', type: 'DATE', length: '-', nullable: false },
      { name: 'lolos_uji_emisi_udara', type: 'BOOLEAN', length: '-', nullable: false },
      { name: 'lolos_uji_tanah_air', type: 'BOOLEAN', length: '-', nullable: false },
      { name: 'hasil_audit', type: 'VARCHAR', length: '25', nullable: false, domain: 'MEMENUHI_SYARAT | PERINGATAN | TIDAK_PATUH' },
      { name: 'catatan', type: 'TEXT', length: '-', nullable: true },
    ],
  },
  {
    name: 'PENUKARAN_POIN',
    collection: 'penukaran_poin',
    description: 'Mencatat penukaran poin oleh warga untuk mendapatkan hadiah, melacak jumlah poin terpakai, waktu penukaran, dan status pemenuhan.',
    attributes: [
      { name: 'id_penukaran', type: 'INT', length: '-', nullable: false, key: 'PK' },
      { name: 'id_masyarakat', type: 'INT', length: '-', nullable: false, key: 'FK' },
      { name: 'nama_hadiah', type: 'VARCHAR', length: '150', nullable: false },
      { name: 'poin_terpakai', type: 'INT', length: '-', nullable: false },
      { name: 'waktu_tukar', type: 'TIMESTAMP', length: '-', nullable: false },
      { name: 'status', type: 'VARCHAR', length: '20', nullable: false, domain: 'DIPROSES | SELESAI' },
    ],
  },
];

export const SCHEMA_RELATIONSHIPS: SchemaRelationshipMeta[] = [
  { from: 'PETUGAS_OPERATOR', cardinality: '1 : N', label: 'mengelola', participation: 'Mandatory', to: 'TITIK_DROPOFF' },
  { from: 'PETUGAS_OPERATOR', cardinality: '1 : N', label: 'memverifikasi', participation: 'Optional', to: 'TRANSAKSI_SETORAN' },
  { from: 'PETUGAS_OPERATOR', cardinality: '1 : N', label: 'mengangkut', participation: 'Mandatory', to: 'MANIFEST_PENGANGKUTAN' },
  { from: 'PETUGAS_OPERATOR', cardinality: '1 : N', label: 'memproses', participation: 'Mandatory', to: 'BATCH_PEMBONGKARAN' },
  { from: 'PETUGAS_OPERATOR', cardinality: '1 : N', label: 'mengaudit', participation: 'Mandatory', to: 'AUDIT_KEPATUHAN' },
  { from: 'MASYARAKAT', cardinality: '1 : N', label: 'menyetor', participation: 'Mandatory', to: 'TRANSAKSI_SETORAN' },
  { from: 'MASYARAKAT', cardinality: '1 : N', label: 'menukar', participation: 'Mandatory', to: 'PENUKARAN_POIN' },
  { from: 'TITIK_DROPOFF', cardinality: '1 : N', label: 'menerima', participation: 'Mandatory', to: 'TRANSAKSI_SETORAN' },
  { from: 'TITIK_DROPOFF', cardinality: '1 : N', label: 'mengirim_dari', participation: 'Mandatory', to: 'MANIFEST_PENGANGKUTAN' },
  { from: 'FASILITAS_DAUR_ULANG', cardinality: '1 : N', label: 'menerima_di', participation: 'Mandatory', to: 'MANIFEST_PENGANGKUTAN' },
  { from: 'FASILITAS_DAUR_ULANG', cardinality: '1 : N', label: 'mengolah', participation: 'Mandatory', to: 'BATCH_PEMBONGKARAN' },
  { from: 'FASILITAS_DAUR_ULANG', cardinality: '1 : N', label: 'diaudit', participation: 'Mandatory', to: 'AUDIT_KEPATUHAN' },
  { from: 'TRANSAKSI_SETORAN', cardinality: '1 : N', label: 'berisi', participation: 'Mandatory', to: 'DETAIL_SETORAN' },
  { from: 'KATEGORI_EWASTE', cardinality: '1 : N', label: 'diklasifikasikan', participation: 'Mandatory', to: 'DETAIL_SETORAN' },
  { from: 'MANIFEST_PENGANGKUTAN', cardinality: '1 : N', label: 'memuat', participation: 'Mandatory', to: 'DETAIL_MANIFEST' },
  { from: 'KATEGORI_EWASTE', cardinality: '1 : N', label: 'tercantum_dalam', participation: 'Mandatory', to: 'DETAIL_MANIFEST' },
  { from: 'MANIFEST_PENGANGKUTAN', cardinality: '1 : N', label: 'dibongkar_menjadi', participation: 'Mandatory', to: 'BATCH_PEMBONGKARAN' },
];
