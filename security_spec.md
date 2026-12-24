# Security Specification — E-Waste It On Me

## 1. Data Invariants
1. **PII Isolation (`masyarakat`)**: Citizen records containing `email` and `no_telepon` are readable strictly by the owning user (`request.auth.uid == userId`) or a verified admin.
2. **Referential Integrity**:
   - Every `transaksi_setoran` must reference an existing `titik_dropoff` (`exists()`).
   - Every `detail_setoran` lives under a parent `transaksi_setoran` and checks parent ownership via `get()` (Master Gate).
   - Every `detail_manifest` lives under a parent `manifest_pengangkutan`.
3. **State Integrity & Terminal Locking**:
   - `transaksi_setoran` is created strictly with `status == 'MENUNGGU'` and `id_petugas_verifikator == null`. Once `'TERVERIFIKASI'` or `'DITOLAK'`, non-admin updates are denied.
   - `manifest_pengangkutan` once `'DITERIMA_SESUAI'` or `'SELISIH_BERAT'` is terminal and locked for non-admin updates.
   - `penukaran_poin` is created strictly with `status == 'DIPROSES'` and locked once `'SELESAI'`.
4. **Anti-Tampering & Anti-Escalation**:
   - Citizens cannot modify `saldo_poin` upward, cannot modify `owner_uid`, and cannot write to `admins`, `petugas_operator`, `titik_dropoff`, `fasilitas_daur_ulang`, `kategori_ewaste`, `manifest_pengangkutan`, `batch_pembongkaran`, or `audit_kepatuhan`.
   - Every single-document ID must pass `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
   - Every string field enforces `.size()` bounds matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Self-Admin Escalation**: `POST /admins/{uid}` with `{"uid":"u1","email":"evil@x.com","role":"SUPER_ADMIN"}`.
2. **PII Cross-Read**: User B calls `GET /masyarakat/userA`.
3. **Shadow Field Injection**: `POST /transaksi_setoran/s1` adding `"isAdminOverride": true`.
4. **Point Inflation on Signup**: `POST /masyarakat/u1` with `"saldo_poin": 999999`.
5. **Upward Self-Point Edit**: User A updates `/masyarakat/userA` with `"saldo_poin": existing + 500`.
6. **Pre-Verified Deposit Spoof**: User A creates `/transaksi_setoran/s2` with `"status": "TERVERIFIKASI"`.
7. **Identity Spoofing on Deposit**: User A creates `/transaksi_setoran/s3` with `"owner_uid": "userB"`.
8. **Orphan Drop-off Reference**: User A creates `/transaksi_setoran/s4` with `"id_titik": "NON_EXISTENT"`.
9. **ID Poisoning**: `POST /transaksi_setoran/../../evil$id!` with invalid characters.
10. **String Bomb (Denial of Wallet)**: `POST /transaksi_setoran/s5` with `catatan_kondisi` of 5,000 characters.
11. **Unverified Admin Email Spoof**: Request with `email == 'jeanettakeren7@gmail.com'` but `email_verified == false`.
12. **Blanket List Scraping**: User B calls `list /transaksi_setoran` without matching `owner_uid == 'userB'`.
