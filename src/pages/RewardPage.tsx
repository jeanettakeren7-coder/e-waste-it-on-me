import { useEwaste } from '../context/EwasteContext';
import { REWARD_CATALOG } from '../data/seedData';
import {
  PageHeader,
  StatusText,
  formatDateTime,
  formatNumber,
  primaryBtnCls,
  softBtnCls,
} from '../components/ui/Helpers';

export function RewardPage() {
  const {
    data,
    currentProfile,
    redeemReward,
    completeRedemption,
    isAdmin,
    isBusy,
    user,
  } = useEwaste();

  const myRedemptions = data.penukaranPoin.filter(
    (p) => isAdmin || p.owner_uid === currentProfile.owner_uid || p.id_masyarakat === currentProfile.id_masyarakat,
  );

  const earnedHistory = data.transaksiSetoran.filter(
    (s) =>
      s.status === 'TERVERIFIKASI' &&
      (s.owner_uid === currentProfile.owner_uid || !user),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Community Impact"
        title="Poin & reward"
        description="Apresiasi bagi warga yang berpartisipasi menyetorkan e-waste secara terverifikasi."
      />

      <div className="rounded-2xl p-6 sm:p-7 text-white bg-gradient-to-br from-[#174c3c] to-[#2f805b] mb-5">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#c7e3d1]">
          Poin terkumpul · {currentProfile.nama_lengkap}
        </p>
        <p className="text-3xl sm:text-4xl font-bold font-mono tabular-nums mt-2">
          {formatNumber(currentProfile.saldo_poin)} pts
        </p>
        <p className="text-sm text-[#e1f1e7] mt-1.5 max-w-xl">
          Setoran yang diverifikasi di drop-off station menambahkan poin secara otomatis ke saldo
          MASYARAKAT sesuai kategori limbah B3.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-white border border-[#dbe7de] rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-[#174c3c] mb-4">Katalog reward</h2>
          <div className="divide-y divide-[#edf2ed]">
            {REWARD_CATALOG.map((item) => {
              const cukup = currentProfile.saldo_poin >= item.poin_dibutuhkan;
              return (
                <div
                  key={item.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#20352b]">{item.nama_hadiah}</p>
                    <p className="text-xs text-[#5a6c63] mt-0.5">{item.deskripsi}</p>
                    <p className="text-xs font-medium text-[#2f805b] mt-1">
                      {item.mitra} ·{' '}
                      <span className="font-mono font-bold tabular-nums">
                        {formatNumber(item.poin_dibutuhkan)} poin
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isBusy || !cukup}
                    onClick={() => void redeemReward(item.nama_hadiah, item.poin_dibutuhkan)}
                    className={cukup ? primaryBtnCls : softBtnCls}
                  >
                    {cukup ? 'Tukar poin' : 'Poin kurang'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#dbe7de] rounded-2xl p-5">
            <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">
              Riwayat penukaran (PENUKARAN_POIN)
            </h2>
            {myRedemptions.length === 0 ? (
              <p className="text-sm text-[#5a6c63]">Belum ada penukaran poin.</p>
            ) : (
              <div className="divide-y divide-[#edf2ed]">
                {myRedemptions.map((p) => (
                  <div key={p.id_penukaran} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#20352b]">{p.nama_hadiah}</p>
                        <p className="text-xs font-mono text-[#5a6c63] mt-0.5">
                          -{formatNumber(p.poin_terpakai)} pts · {formatDateTime(p.waktu_tukar)}
                        </p>
                      </div>
                      <StatusText status={p.status} />
                    </div>
                    {isAdmin && p.status === 'DIPROSES' ? (
                      <button
                        type="button"
                        onClick={() => void completeRedemption(p.id_penukaran)}
                        className="mt-2 text-xs font-semibold text-[#174c3c] underline cursor-pointer"
                      >
                        Tandai selesai
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-[#dbe7de] rounded-2xl p-5">
            <h2 className="text-[15px] font-bold text-[#174c3c] mb-3">Poin masuk dari setoran</h2>
            <div className="divide-y divide-[#edf2ed]">
              {earnedHistory.slice(0, 5).map((s) => (
                <div key={s.id_setoran} className="py-2.5 first:pt-0 last:pb-0 flex justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#20352b]">{s.kode_setoran}</p>
                    <p className="text-xs text-[#5a6c63]">{formatDateTime(s.waktu_setor)}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#2f805b] tabular-nums whitespace-nowrap">
                    +{formatNumber(s.total_poin_didapat)} pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
