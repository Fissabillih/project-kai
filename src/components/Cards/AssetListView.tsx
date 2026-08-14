import React from 'react';
import { 
  Building2, 
  Home, 
  MapPin, 
  Heart, 
  ArrowRight, 
  Map
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Asset } from '../../types';

export const AssetListView: React.FC = () => {
  const { 
    assets, 
    filters, 
    setFilters, 
    setSelectedAsset, 
    setFocusedLocation, 
    setActiveTab, 
    openDetailModal,
    bookmarks,
    toggleBookmark 
  } = useApp();

  // Filtered and sorted assets
  const filteredAssets = assets
    .filter((asset) => {
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchName = asset.namaAset.toLowerCase().includes(q);
        const matchAddr = asset.alamat.toLowerCase().includes(q);
        const matchDaop = asset.daop.toLowerCase().includes(q);
        if (!matchName && !matchAddr && !matchDaop) return false;
      }
      if (filters.daop !== 'Semua DAOP / Divre' && asset.daop !== filters.daop) return false;
      if (filters.tipeAset !== 'SEMUA' && asset.tipeAset !== filters.tipeAset) return false;
      if (filters.golongan !== 'SEMUA' && asset.golongan !== filters.golongan) return false;
      if (filters.status !== 'SEMUA' && asset.status !== filters.status) return false;
      if (asset.estimasiHarga < filters.minHarga || asset.estimasiHarga > filters.maxHarga) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'harga-rendah') return a.estimasiHarga - b.estimasiHarga;
      if (filters.sortBy === 'harga-tinggi') return b.estimasiHarga - a.estimasiHarga;
      if (filters.sortBy === 'luas-terbesar') return b.luasTanah - a.luasTanah;
      return 0; // Default: 'terbaru'
    });

  const formatRupiah = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)} M`;
    }
    if (val >= 1000000) {
      return `Rp ${(val / 1000000).toFixed(0)} Jt`;
    }
    return `Rp ${val.toLocaleString('id-ID')}`;
  };

  const handleShowOnMap = (asset: Asset) => {
    setSelectedAsset(asset);
    setFocusedLocation({ lat: asset.lat, lng: asset.lng, zoom: 16 });
    setActiveTab('map');
  };

  return (
    <div className="absolute inset-y-0 right-0 left-24 z-[800] bg-slate-900/40 backdrop-blur-xl p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">
                Pencarian Hunian & Kos KAI
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Ditemukan <strong className="text-slate-900">{filteredAssets.length}</strong> unit aset
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
              Katalog Rumah Dinas & Properti KAI
            </h1>
          </div>

          {/* Quick Sorting & Switch to Map button */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="terbaru">Urutkan: Default / Terbaru</option>
              <option value="harga-rendah">Harga / Nilai Terendah</option>
              <option value="harga-tinggi">Harga / Nilai Tertinggi</option>
              <option value="luas-terbesar">Luas Tanah Terbesar</option>
            </select>

            <button
              onClick={() => setActiveTab('map')}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-teal-600/30 transition-all hover:scale-105"
            >
              <Map className="w-4 h-4" />
              <span>Buka Peta GIS</span>
            </button>
          </div>
        </div>

        {/* Grid of Property Cards */}
        {filteredAssets.length === 0 ? (
          <div className="bg-white/95 rounded-3xl p-12 text-center shadow-xl border border-white/80">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-4">
              <Building2 className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">Tidak ada aset yang sesuai kriteria</h3>
            <p className="text-xs text-slate-500 mt-1">Coba sesuaikan kata kunci pencarian atau ubah filter Daop & Status.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.map((asset) => {
              const isBookmarked = bookmarks.includes(asset.id);

              return (
                <div
                  key={asset.id}
                  className="bg-white/95 backdrop-blur-md rounded-[28px] overflow-hidden shadow-glass border border-white/90 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Photo Container */}
                  <div className="h-52 relative overflow-hidden">
                    <img
                      src={asset.fotoUrl}
                      alt={asset.namaAset}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Status Badge */}
                    <div className="absolute top-3.5 left-3.5 flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase shadow-md ${
                        asset.status === 'TERSEDIA' ? 'bg-emerald-600 text-white' :
                        asset.status === 'TERISI' ? 'bg-blue-600 text-white' :
                        asset.status === 'RENOVASI' ? 'bg-amber-600 text-white' :
                        'bg-rose-600 text-white'
                      }`}>
                        {asset.status}
                      </span>

                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-md">
                        {asset.golongan.replace('_', ' ')}
                      </span>
                    </div>

                    {/* Bookmark Heart */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(asset.id);
                      }}
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-rose-500 transition-colors shadow-md"
                    >
                      <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>

                    {/* Bottom Price in Photo */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                      <div>
                        <div className="text-[10px] font-bold text-slate-300 uppercase">Estimasi Nilai / Penawaran</div>
                        <div className="text-base font-extrabold text-white">{formatRupiah(asset.estimasiHarga)}</div>
                      </div>
                      <div className="text-[11px] font-semibold text-teal-300 bg-teal-950/60 px-2 py-0.5 rounded-lg border border-teal-500/30">
                        {formatRupiah(asset.estimasiSewaBulanan)}/bln
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] font-bold text-kai-blue uppercase tracking-wider mb-1">
                        {asset.daop}
                      </div>
                      <h3 className="font-extrabold text-base text-slate-900 line-clamp-1 group-hover:text-teal-700 transition-colors">
                        {asset.namaAset}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span className="line-clamp-1">{asset.alamat}</span>
                      </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-xs">
                      <div className="p-2 bg-slate-50 rounded-xl flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase">Tanah</div>
                          <div className="font-extrabold text-slate-800">{asset.luasTanah} m²</div>
                        </div>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-xl flex items-center gap-2">
                        <Home className="w-4 h-4 text-slate-400" />
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase">Bangunan</div>
                          <div className="font-extrabold text-slate-800">{asset.luasBangunan} m²</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => handleShowOnMap(asset)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Map className="w-3.5 h-3.5 text-teal-600" />
                        <span>Peta</span>
                      </button>

                      <button
                        onClick={() => openDetailModal(asset)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-teal-600/20 transition-colors"
                      >
                        <span>Detail</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
