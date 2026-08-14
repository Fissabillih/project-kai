import React, { useState, useEffect } from 'react';
import { X, Save, MapPin, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Asset, TipeAset, GolonganRumdin, StatusAset, KondisiFisik } from '../../types';
import { SEMARANG_KECAMATAN_LIST } from '../../data/seedData';
import { LocationPickerModal } from '../Map/LocationPickerModal';

export const AssetCRUDModal: React.FC = () => {
  const { isAssetModalOpen, editingAsset, closeAssetModal, saveAsset } = useApp();

  const [formData, setFormData] = useState<Partial<Asset>>({
    namaAset: '',
    kodeAset: '',
    tipeAset: 'RUMAH_DINAS',
    golongan: 'GOL_II',
    daop: 'Daop 4 Semarang',
    kecamatan: 'Semarang Tengah',
    alamat: '',
    kota: 'Semarang',
    lat: -6.9734,
    lng: 110.4145,
    luasTanah: 250,
    luasBangunan: 150,
    aksesJalan: 'Jalan Aspal Lebar 6m',
    status: 'TERSEDIA',
    estimasiHarga: 2500000000,
    estimasiSewaBulanan: 4000000,
    estimasiUsiaBangunan: 8,
    noSertifikat: 'HPL KAI No. SMG',
    noPBB: '33.74.000.000.000-0000.0',
    kondisiFisik: 'Baik',
    fasilitas: ['Listrik 2200W', 'PDAM', 'Carport'],
    fotoUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    catatan: ''
  });

  const [isLocationPickerOpen, setIsLocationPickerOpen] = useState(false);
  const [newFacilityInput, setNewFacilityInput] = useState('');

  useEffect(() => {
    if (editingAsset) {
      setFormData(editingAsset);
    } else {
      setFormData({
        namaAset: '',
        kodeAset: `KAI-DAOP4-RD-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        tipeAset: 'RUMAH_DINAS',
        golongan: 'GOL_II',
        daop: 'Daop 4 Semarang',
        kecamatan: 'Semarang Tengah',
        alamat: '',
        kota: 'Semarang',
        lat: -6.9734,
        lng: 110.4145,
        luasTanah: 250,
        luasBangunan: 150,
        aksesJalan: 'Jalan Aspal 6m',
        status: 'TERSEDIA',
        estimasiHarga: 2500000000,
        estimasiSewaBulanan: 4000000,
        estimasiUsiaBangunan: 8,
        noSertifikat: 'HPL KAI No. SMG/1990',
        noPBB: '33.74.000.000.000-0000.0',
        kondisiFisik: 'Baik',
        fasilitas: ['Listrik 2200W', 'PDAM', 'Carport'],
        fotoUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
        catatan: ''
      });
    }
  }, [editingAsset, isAssetModalOpen]);

  if (!isAssetModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAsset(formData);
  };

  const addFacility = () => {
    if (!newFacilityInput.trim()) return;
    const current = formData.fasilitas || [];
    if (!current.includes(newFacilityInput.trim())) {
      setFormData({ ...formData, fasilitas: [...current, newFacilityInput.trim()] });
    }
    setNewFacilityInput('');
  };

  const removeFacility = (fName: string) => {
    const current = formData.fasilitas || [];
    setFormData({ ...formData, fasilitas: current.filter(f => f !== fName) });
  };

  return (
    <>
      <div className="fixed inset-0 z-[2000] bg-black/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
        <div className="bg-white rounded-[32px] max-w-3xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col my-auto animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="p-4 px-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-kai-orange text-white flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-extrabold text-base">
                  {editingAsset ? 'Edit Data Rumah Dinas KAI Semarang' : 'Tambah Rumah Dinas / Aset KAI Semarang'}
                </h2>
                <p className="text-[11px] text-slate-400">Unit Pengelolaan Aset PT KAI Daop 4 Semarang</p>
              </div>
            </div>

            <button
              onClick={closeAssetModal}
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Form */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
            
            {/* Row 1: Nama & Kode Aset */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Aset / Rumah Dinas *
                </label>
                <input
                  type="text"
                  required
                  value={formData.namaAset || ''}
                  onChange={(e) => setFormData({ ...formData, namaAset: e.target.value })}
                  placeholder="Contoh: Rumah Dinas Kepala Stasiun Poncol"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor Register Aset KAI *
                </label>
                <input
                  type="text"
                  required
                  value={formData.kodeAset || ''}
                  onChange={(e) => setFormData({ ...formData, kodeAset: e.target.value })}
                  placeholder="Contoh: KAI-DAOP4-RD-2024-001"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Row 2: Tipe, Golongan, Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tipe Aset
                </label>
                <select
                  value={formData.tipeAset || 'RUMAH_DINAS'}
                  onChange={(e) => setFormData({ ...formData, tipeAset: e.target.value as TipeAset })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="RUMAH_DINAS">Rumah Dinas</option>
                  <option value="GUDANG_LOGISTIK">Gudang Logistik</option>
                  <option value="MESS_AWAK">Mess Awak KA</option>
                  <option value="LAHAN_KOMERSIAL">Lahan Komersial</option>
                  <option value="KANTOR_UNIT">Kantor Unit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Golongan Rumdin
                </label>
                <select
                  value={formData.golongan || 'GOL_II'}
                  onChange={(e) => setFormData({ ...formData, golongan: e.target.value as GolonganRumdin })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="GOL_I">Golongan I (Pejabat)</option>
                  <option value="GOL_II">Golongan II (Instansi)</option>
                  <option value="GOL_III">Golongan III (Pelaksana)</option>
                  <option value="NON_DINAS">Non-Dinas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Status Ketersediaan
                </label>
                <select
                  value={formData.status || 'TERSEDIA'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as StatusAset })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="TERSEDIA">TERSEDIA (Kosong)</option>
                  <option value="TERISI">TERISI (Berpenghuni)</option>
                  <option value="RENOVASI">RENOVASI (Perawatan)</option>
                  <option value="SENGKETA">SENGKETA (Proses Legal)</option>
                </select>
              </div>
            </div>

            {/* Row 3: Kecamatan & Alamat */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kecamatan di Semarang *
                </label>
                <select
                  value={formData.kecamatan || 'Semarang Tengah'}
                  onChange={(e) => setFormData({ ...formData, kecamatan: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  {SEMARANG_KECAMATAN_LIST.filter(k => k !== 'Semua Wilayah Semarang').map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alamat Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={formData.alamat || ''}
                  onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                  placeholder="Contoh: Jl. Imam Bonjol No. 112, Semarang"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Row 4: Geolocation Koordinat WebGIS */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>Titik Koordinat WebGIS Semarang (Lat & Lng)</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLocationPickerOpen(true)}
                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Pilih Titik di Peta Semarang</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Latitude (Semarang: -6.9xxx s/d -7.1xxx)</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={formData.lat || 0}
                    onChange={(e) => setFormData({ ...formData, lat: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Longitude (Semarang: 110.3xxx s/d 110.5xxx)</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={formData.lng || 0}
                    onChange={(e) => setFormData({ ...formData, lng: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Row 5: Luas Tanah, Bangunan, Akses Jalan */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Luas Tanah (m²) *
                </label>
                <input
                  type="number"
                  required
                  value={formData.luasTanah || 0}
                  onChange={(e) => setFormData({ ...formData, luasTanah: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Luas Bangunan (m²) *
                </label>
                <input
                  type="number"
                  required
                  value={formData.luasBangunan || 0}
                  onChange={(e) => setFormData({ ...formData, luasBangunan: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Akses Jalan *
                </label>
                <input
                  type="text"
                  required
                  value={formData.aksesJalan || ''}
                  onChange={(e) => setFormData({ ...formData, aksesJalan: e.target.value })}
                  placeholder="Contoh: Kontainer 40ft / Jalan 6m"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Row 6: Estimasi Harga, Sewa, Usia */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Estimasi Nilai / Harga (IDR)
                </label>
                <input
                  type="number"
                  value={formData.estimasiHarga || 0}
                  onChange={(e) => setFormData({ ...formData, estimasiHarga: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Sewa Bulanan / Retribusi (IDR)
                </label>
                <input
                  type="number"
                  value={formData.estimasiSewaBulanan || 0}
                  onChange={(e) => setFormData({ ...formData, estimasiSewaBulanan: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Usia Bangunan (Tahun)
                </label>
                <input
                  type="number"
                  value={formData.estimasiUsiaBangunan || 0}
                  onChange={(e) => setFormData({ ...formData, estimasiUsiaBangunan: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-bold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Row 7: Legalitas (No Sertifikat HPL & PBB) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  No. Sertifikat HPL KAI
                </label>
                <input
                  type="text"
                  value={formData.noSertifikat || ''}
                  onChange={(e) => setFormData({ ...formData, noSertifikat: e.target.value })}
                  placeholder="Contoh: HPL KAI No. 44/SMG/1988"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor Objek Pajak (NOP / PBB)
                </label>
                <input
                  type="text"
                  value={formData.noPBB || ''}
                  onChange={(e) => setFormData({ ...formData, noPBB: e.target.value })}
                  placeholder="Contoh: 33.74.010..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kondisi Fisik
                </label>
                <select
                  value={formData.kondisiFisik || 'Baik'}
                  onChange={(e) => setFormData({ ...formData, kondisiFisik: e.target.value as KondisiFisik })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="Sangat Baik">Sangat Baik</option>
                  <option value="Baik">Baik</option>
                  <option value="Cukup">Cukup</option>
                  <option value="Perlu Renovasi">Perlu Renovasi</option>
                </select>
              </div>
            </div>

            {/* Row 8: Foto URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                URL Foto Utama Bangunan
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={formData.fotoUrl || ''}
                  onChange={(e) => setFormData({ ...formData, fotoUrl: e.target.value })}
                  placeholder="https://..."
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Row 9: Fasilitas Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Fasilitas Properti
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newFacilityInput}
                  onChange={(e) => setNewFacilityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addFacility();
                    }
                  }}
                  placeholder="Tambah fasilitas (contoh: Garasi 2 Mobil) lalu tekan Enter / Tambah"
                  className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addFacility}
                  className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-semibold hover:bg-slate-700"
                >
                  Tambah
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(formData.fasilitas || []).map((f, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-50 text-teal-800 text-xs font-semibold border border-teal-200"
                  >
                    <span>{f}</span>
                    <button
                      type="button"
                      onClick={() => removeFacility(f)}
                      className="text-teal-600 hover:text-rose-600 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Row 10: Catatan */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Catatan Tambahan
              </label>
              <textarea
                rows={2}
                value={formData.catatan || ''}
                onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                placeholder="Keterangan khusus, histori pemeliharaan, dll."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeAssetModal}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Batal
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 bg-kai-orange hover:bg-kai-orange-dark text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span>{editingAsset ? 'Simpan Perubahan' : 'Tambah Aset ke Peta Semarang'}</span>
              </button>
            </div>

          </form>

        </div>
      </div>

      {/* Location Picker Map Modal */}
      {isLocationPickerOpen && (
        <LocationPickerModal
          initialLat={formData.lat || -6.9734}
          initialLng={formData.lng || 110.4145}
          onSelectLocation={(lat, lng) => {
            setFormData({ ...formData, lat, lng });
          }}
          onClose={() => setIsLocationPickerOpen(false)}
        />
      )}
    </>
  );
};
