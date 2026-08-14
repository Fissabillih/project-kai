import React, { useState } from 'react';
import { X, Wrench, User, Hash, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MaintenanceModal: React.FC = () => {
  const { 
    isMaintenanceModalOpen, 
    maintenanceTargetAsset, 
    closeMaintenanceModal, 
    submitPermohonan 
  } = useApp();

  const [pemohonNama, setPemohonNama] = useState(maintenanceTargetAsset?.namaPenghuniAktif || '');
  const [pemohonNipp, setPemohonNipp] = useState(maintenanceTargetAsset?.nippPenghuniAktif || '');
  const [unitKerja] = useState(maintenanceTargetAsset?.unitPenghuniAktif || 'Unit Terkait');
  const [kontak, setKontak] = useState('');
  const [pesan, setPesan] = useState('');
  const [urgensi, setUrgensi] = useState<'BIASA' | 'MENDESAK'>('BIASA');

  if (!isMaintenanceModalOpen || !maintenanceTargetAsset) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitPermohonan({
      tipe: 'LAPOR_KERUSAKAN',
      assetId: maintenanceTargetAsset.id,
      namaAset: maintenanceTargetAsset.namaAset,
      pemohonNama: pemohonNama || 'Penghuni/Pegawai',
      pemohonNipp: pemohonNipp || 'NIPP-KAI',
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
        <div className="p-4 px-6 bg-amber-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">
                Lapor Kerusakan / Permohonan Perbaikan
              </h3>
              <p className="text-[11px] text-amber-200">Unit Pemeliharaan Sarana Aset & Bangunan KAI</p>
            </div>
          </div>

          <button onClick={closeMaintenanceModal} className="text-amber-200 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Asset preview */}
        <div className="p-4 bg-amber-50 border-b border-amber-100 flex items-center gap-3">
          <img
            src={maintenanceTargetAsset.fotoUrl}
            alt={maintenanceTargetAsset.namaAset}
            className="w-14 h-14 rounded-xl object-cover border border-amber-200 shrink-0"
          />
          <div>
            <span className="text-[10px] font-bold uppercase text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
              {maintenanceTargetAsset.kodeAset}
            </span>
            <h4 className="font-bold text-slate-900 text-xs mt-0.5 line-clamp-1">
              {maintenanceTargetAsset.namaAset}
            </h4>
            <p className="text-[11px] text-slate-500 line-clamp-1">{maintenanceTargetAsset.alamat}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                NIPP Pelapor *
              </label>
              <div className="relative">
                <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={pemohonNipp}
                  onChange={(e) => setPemohonNipp(e.target.value)}
                  placeholder="54321"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Pelapor *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={pemohonNama}
                  onChange={(e) => setPemohonNama(e.target.value)}
                  placeholder="Nama Lengkap"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                No. Telp / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={kontak}
                  onChange={(e) => setKontak(e.target.value)}
                  placeholder="0812..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kondisi Kerusakan
              </label>
              <select
                value={urgensi}
                onChange={(e) => setUrgensi(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="BIASA">Biasa (Perawatan Berkala)</option>
                <option value="MENDESAK">Mendesak (Kebocoran/Instalasi Listrik)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Rincian Kerusakan Fasilitas *
            </label>
            <textarea
              required
              rows={3}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Jelaskan detail bagian bangunan/sarana yang perlu diperbaiki (contoh: Genteng bocor, saluran pipa mampet, saklar listrik rusak, dll.)"
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={closeMaintenanceModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-600/30"
            >
              <Wrench className="w-4 h-4" />
              <span>Kirim Laporan Kerusakan</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
