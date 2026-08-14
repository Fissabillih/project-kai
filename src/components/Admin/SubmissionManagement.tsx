import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  Send, 
  Wrench
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SubmissionManagement: React.FC = () => {
  const { submissions, updateSubmissionStatus, role, assets, openDetailModal } = useApp();
  const [filterType, setFilterType] = useState<string>('SEMUA');

  const isAdmin = role === 'ADMIN_IT';

  const filteredSubmissions = submissions.filter((sub) => {
    if (filterType === 'PERMOHONAN_HUNI' && sub.tipe !== 'PERMOHONAN_HUNI') return false;
    if (filterType === 'LAPOR_KERUSAKAN' && sub.tipe !== 'LAPOR_KERUSAKAN') return false;
    return true;
  });

  const pendingCount = submissions.filter(s => s.status === 'PENDING').length;

  return (
    <div className="absolute inset-y-0 right-0 left-24 z-[800] bg-slate-900/40 backdrop-blur-xl p-6 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                Pusat Pengajuan & Layanan Karyawan
              </span>
              {pendingCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
                  {pendingCount} Menunggu Tindakan
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
              Pengajuan Huni & Laporan Kerusakan
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: 'SEMUA', label: 'Semua' },
              { id: 'PERMOHONAN_HUNI', label: '🏠 Permohonan Huni (SIP)' },
              { id: 'LAPOR_KERUSAKAN', label: '🔧 Lapor Kerusakan' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setFilterType(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === t.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submissions List */}
        {filteredSubmissions.length === 0 ? (
          <div className="bg-white/95 rounded-3xl p-12 text-center shadow-xl border border-white/80">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Belum ada pengajuan masuk</h3>
            <p className="text-xs text-slate-500 mt-1">Karyawan KAI dapat mengajukan permohonan huni atau keluhan fasilitas dari katalog aset.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSubmissions.map((sub) => {
              const targetAsset = assets.find(a => a.id === sub.assetId);

              return (
                <div
                  key={sub.id}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-glass border border-white hover:shadow-xl transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shrink-0 ${
                      sub.tipe === 'PERMOHONAN_HUNI' ? 'bg-teal-600' : 'bg-amber-600'
                    }`}>
                      {sub.tipe === 'PERMOHONAN_HUNI' ? <Send className="w-6 h-6" /> : <Wrench className="w-6 h-6" />}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          sub.tipe === 'PERMOHONAN_HUNI' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {sub.tipe === 'PERMOHONAN_HUNI' ? 'Permohonan Huni (SIP)' : 'Laporan Fasilitas'}
                        </span>

                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          sub.status === 'PENDING' ? 'bg-amber-100 text-amber-800' :
                          sub.status === 'DISETUJUI' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {sub.status}
                        </span>

                        {sub.urgensi === 'MENDESAK' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
                            🔥 Mendesak
                          </span>
                        )}

                        <span className="text-slate-400 text-xs">{sub.tanggalPengajuan}</span>
                      </div>

                      <h3 className="font-extrabold text-base text-slate-900">
                        {sub.namaAset}
                      </h3>

                      <div className="text-xs text-slate-600">
                        <strong className="text-slate-900">{sub.pemohonNama}</strong> (NIPP: {sub.pemohonNipp}) • {sub.unitKerja} • Telp: {sub.kontak}
                      </div>

                      <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200 mt-2">
                        <span className="font-bold text-slate-900">Catatan / Alasan: </span>
                        {sub.pesan}
                      </div>
                    </div>
                  </div>

                  {/* Actions for Admin */}
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-2 w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    {targetAsset && (
                      <button
                        onClick={() => openDetailModal(targetAsset)}
                        className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
                      >
                        Lihat Aset
                      </button>
                    )}

                    {isAdmin && sub.status === 'PENDING' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateSubmissionStatus(sub.id, 'DISETUJUI')}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Setujui</span>
                        </button>
                        <button
                          onClick={() => updateSubmissionStatus(sub.id, 'DITOLAK')}
                          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Tolak</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
