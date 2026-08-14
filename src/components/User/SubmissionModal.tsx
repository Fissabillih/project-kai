import React, { useState } from 'react';
import { X, Send, Home, User, Hash, Briefcase, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SubmissionModal: React.FC = () => {
  const { 
    isSubmissionModalOpen, 
    submissionTargetAsset, 
    closeSubmissionModal, 
    submitPermohonan 
  } = useApp();

  const [pemohonNama, setPemohonNama] = useState('');
  const [pemohonNipp, setPemohonNipp] = useState('');
  const [unitKerja, setUnitKerja] = useState('Unit Operasi Daop 4 Semarang');
  const [kontak, setKontak] = useState('');
  const [pesan, setPesan] = useState('');
  const [urgensi, setUrgensi] = useState<'BIASA' | 'MENDESAK'>('BIASA');

  if (!isSubmissionModalOpen || !submissionTargetAsset) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitPermohonan({
      tipe: 'PERMOHONAN_HUNI',
      assetId: submissionTargetAsset.id,
      namaAset: submissionTargetAsset.namaAset,
      pemohonNama,
      pemohonNipp,
      unitKerja,
      kontak,
      pesan,
      urgensi
    });
  };

  return (
    <div className="fixed inset-0 z-[2200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-[32px] max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 px-6 bg-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">
                Pengajuan Surat Izin Penghunian (SIP)
              </h3>
              <p className="text-[11px] text-teal-200">Permohonan Menempati Rumah Dinas PT KAI</p>
            </div>
          </div>

          <button onClick={closeSubmissionModal} className="text-teal-200 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Asset Preview Banner */}
        <div className="p-4 bg-teal-50 border-b border-teal-100 flex items-center gap-3">
          <img
            src={submissionTargetAsset.fotoUrl}
            alt={submissionTargetAsset.namaAset}
            className="w-14 h-14 rounded-xl object-cover border border-teal-200 shrink-0"
          />
          <div>
            <span className="text-[10px] font-bold uppercase text-teal-800 bg-teal-200/60 px-2 py-0.5 rounded">
              {submissionTargetAsset.golongan.replace('_', ' ')}
            </span>
            <h4 className="font-bold text-slate-900 text-xs mt-0.5 line-clamp-1">
              {submissionTargetAsset.namaAset}
            </h4>
            <p className="text-[11px] text-slate-500 line-clamp-1">{submissionTargetAsset.alamat}</p>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                NIPP KAI *
              </label>
              <div className="relative">
                <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={pemohonNipp}
                  onChange={(e) => setPemohonNipp(e.target.value)}
                  placeholder="54321"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Lengkap *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={pemohonNama}
                  onChange={(e) => setPemohonNama(e.target.value)}
                  placeholder="Nama Pegawai"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Unit Kerja / Divisi *
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={unitKerja}
                onChange={(e) => setUnitKerja(e.target.value)}
                placeholder="Unit Kerja"
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                No. WhatsApp / Telp *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={kontak}
                  onChange={(e) => setKontak(e.target.value)}
                  placeholder="0812..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tingkat Urgensi
              </label>
              <select
                value={urgensi}
                onChange={(e) => setUrgensi(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="BIASA">Biasa (Sesuai Antrean)</option>
                <option value="MENDESAK">Mendesak (Dinas Lapangan / Rotasi)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Alasan & Dasar Permohonan Penempatan *
            </label>
            <textarea
              required
              rows={3}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Jelaskan kebutuhan penempatan rumah dinas ini (contoh: Penugasan masinis piket stasiun, rotasi divisi, dll.)"
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={closeSubmissionModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-teal-600/30 transition-transform active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Permohonan Huni</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
