import React, { useState, useEffect } from 'react';
import { X, Save, User, Briefcase, Hash } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { KNAUser } from '../../types';

export const KNACRUDModal: React.FC = () => {
  const { isKNAModalOpen, editingKNA, closeKNAModal, saveKNA } = useApp();

  const [formData, setFormData] = useState<Partial<KNAUser>>({
    nipp: '',
    nama: '',
    unitKerja: 'Unit Operasi & Pelayanan Daop 4',
    jabatan: '',
    email: '',
    telepon: ''
  });

  useEffect(() => {
    if (editingKNA) {
      setFormData(editingKNA);
    } else {
      setFormData({
        nipp: `${Math.floor(10000 + Math.random() * 90000)}`,
        nama: '',
        unitKerja: 'Unit Operasi & Pelayanan Daop 4',
        jabatan: '',
        email: '',
        telepon: ''
      });
    }
  }, [editingKNA, isKNAModalOpen]);

  if (!isKNAModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveKNA(formData);
  };

  return (
    <div className="fixed inset-0 z-[2200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 px-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">
                {editingKNA ? 'Edit Data Pegawai KNA' : 'Daftarkan Pegawai KNA Baru'}
              </h3>
              <p className="text-[11px] text-slate-400">Database Penghuni & Calon Penghuni Rumdin KAI</p>
            </div>
          </div>

          <button onClick={closeKNAModal} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nomor Induk Pegawai (NIPP) *
            </label>
            <div className="relative">
              <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={formData.nipp || ''}
                onChange={(e) => setFormData({ ...formData, nipp: e.target.value })}
                placeholder="Contoh: 52891"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Lengkap & Gelar *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={formData.nama || ''}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                placeholder="Contoh: Ir. Bambang Kusumo, M.T."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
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
                value={formData.unitKerja || ''}
                onChange={(e) => setFormData({ ...formData, unitKerja: e.target.value })}
                placeholder="Contoh: Unit Sintelis Daop 4 Semarang"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Jabatan
            </label>
            <input
              type="text"
              value={formData.jabatan || ''}
              onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
              placeholder="Contoh: Junior Supervisor Sintel"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="pegawai@kai.id"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                No. Telepon / WA
              </label>
              <input
                type="text"
                value={formData.telepon || ''}
                onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                placeholder="08123456789"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={closeKNAModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-teal-600/30"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Data</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
