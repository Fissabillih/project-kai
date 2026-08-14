import React from 'react';
import { 
  Building2, 
  Home, 
  Truck, 
  MapPin, 
  Heart, 
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomAssetCard: React.FC = () => {
  const { 
    selectedAsset, 
    openDetailModal, 
    bookmarks, 
    toggleBookmark
  } = useApp();

  if (!selectedAsset) return null;

  const isBookmarked = bookmarks.includes(selectedAsset.id);

  // Format currency
  const formatRupiah = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)} M`;
    }
    if (val >= 1000000) {
      return `Rp ${(val / 1000000).toFixed(0)} Jt`;
    }
    return `Rp ${val.toLocaleString('id-ID')}`;
  };

  const getStatusBadge = () => {
    switch (selectedAsset.status) {
      case 'TERSEDIA':
        return {
          bg: 'bg-emerald-700 text-white',
          label: 'TERSEDIA'
        };
      case 'TERISI':
        return {
          bg: 'bg-blue-700 text-white',
          label: 'TERISI'
        };
      case 'RENOVASI':
        return {
          bg: 'bg-amber-600 text-white',
          label: 'RENOVASI'
        };
      case 'SENGKETA':
        return {
          bg: 'bg-rose-700 text-white',
          label: 'SENGKETA'
        };
      default:
        return {
          bg: 'bg-slate-700 text-white',
          label: selectedAsset.status
        };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <div className="absolute bottom-6 left-28 right-8 z-[1000] pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-[28px] p-4 shadow-2xl border border-white/80 transition-all duration-300 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col md:flex-row items-stretch gap-4">
        
        {/* Left Side: Asset Details & Specs */}
        <div className="flex-1 flex flex-col justify-between p-2">
          {/* Header Title & Favorite */}
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-kai-blue bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    {selectedAsset.daop}
                  </span>
                  {selectedAsset.golongan !== 'NON_DINAS' && (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      {selectedAsset.golongan.replace('_', ' ')}
                    </span>
                  )}
                </div>
                <h2 className="text-base md:text-lg font-extrabold text-slate-900 leading-tight">
                  {selectedAsset.namaAset}
                </h2>
              </div>

              {/* Bookmark Heart Button */}
              <button
                onClick={() => toggleBookmark(selectedAsset.id)}
                title={isBookmarked ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0"
              >
                <Heart 
                  className={`w-5 h-5 transition-colors ${
                    isBookmarked 
                      ? 'fill-rose-500 text-rose-500' 
                      : 'text-amber-500 hover:text-amber-600'
                  }`} 
                />
              </button>
            </div>

            {/* Address */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="line-clamp-1">{selectedAsset.alamat}</span>
            </div>
          </div>

          {/* 3 Column Specifications (Luas Tanah, Luas Bangunan, Akses Jalan / Golongan) */}
          <div className="grid grid-cols-3 gap-2 pt-4 mt-2 border-t border-slate-100">
            {/* Spec 1: Luas Tanah */}
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  LUAS TANAH
                </div>
                <div className="text-xs md:text-sm font-extrabold text-slate-800">
                  {selectedAsset.luasTanah.toLocaleString('id-ID')} m²
                </div>
              </div>
            </div>

            {/* Spec 2: Luas Bangunan */}
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                <Home className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  LUAS BANGUNAN
                </div>
                <div className="text-xs md:text-sm font-extrabold text-slate-800">
                  {selectedAsset.luasBangunan.toLocaleString('id-ID')} m²
                </div>
              </div>
            </div>

            {/* Spec 3: Akses Jalan / Tipe */}
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  AKSES JALAN
                </div>
                <div className="text-xs md:text-sm font-extrabold text-slate-800 line-clamp-1">
                  {selectedAsset.aksesJalan}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Photo Card with Status & Price & Detail Action Button */}
        <div className="w-full md:w-80 h-44 md:h-auto rounded-2xl overflow-hidden relative group shrink-0 shadow-md">
          {/* Background Photo */}
          <img
            src={selectedAsset.fotoUrl}
            alt={selectedAsset.namaAset}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

          {/* Status Badge (Top Left) */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wide uppercase shadow-md ${statusBadge.bg}`}>
              {statusBadge.label}
            </span>
          </div>

          {/* Bottom Row: Price & Action Arrow Button */}
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <div className="text-white">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                {selectedAsset.tipeAset === 'GUDANG_LOGISTIK' || selectedAsset.tipeAset === 'LAHAN_KOMERSIAL'
                  ? 'HARGA PENAWARAN'
                  : 'ESTIMASI NILAI ASET'}
              </div>
              <div className="text-sm md:text-base font-extrabold text-white">
                {formatRupiah(selectedAsset.estimasiHarga)}
              </div>
            </div>

            {/* Action Circular Button */}
            <button
              onClick={() => openDetailModal(selectedAsset)}
              title="Lihat Detail Lengkap & Dokumen"
              className="w-10 h-10 rounded-full bg-teal-800 text-white flex items-center justify-center hover:bg-teal-700 shadow-lg transition-transform hover:scale-110 active:scale-95 group-hover:bg-teal-600"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
