import React, { useState } from 'react';
import { Search, ChevronDown, RotateCcw, CheckCircle, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SEMARANG_KECAMATAN_LIST } from '../../data/seedData';

export const TopSearchBar: React.FC = () => {
  const { filters, setFilters, resetFilters } = useApp();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(prev => prev === name ? null : name);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
  };

  const hasActiveFilters = 
    filters.searchQuery !== '' ||
    filters.kecamatan !== 'Semua Wilayah Semarang' ||
    filters.tipeAset !== 'SEMUA' ||
    filters.golongan !== 'SEMUA' ||
    filters.status !== 'SEMUA' ||
    filters.minHarga > 0 ||
    filters.maxHarga < 20000000000;

  return (
    <div className="absolute top-6 left-28 right-8 z-[1000] flex items-center justify-between pointer-events-none">
      {/* Center Search & Filters Pill Bar */}
      <div className="flex items-center gap-2 pointer-events-auto flex-wrap max-w-4xl">
        {/* Search Input Box */}
        <div className="relative flex items-center bg-white/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-glass border border-white/80 min-w-[280px] lg:min-w-[340px] focus-within:ring-2 focus-within:ring-teal-500/40 transition-all">
          <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={handleSearchChange}
            placeholder="Cari jalan, stasiun, atau nama aset di Semarang..."
            className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none font-medium"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
              className="text-slate-400 hover:text-slate-600 text-xs px-1"
            >
              ×
            </button>
          )}
        </div>

        {/* Filter Dropdown 1: Wilayah / Kecamatan di Semarang */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('kecamatan')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-glass border ${
              filters.kecamatan !== 'Semua Wilayah Semarang'
                ? 'bg-teal-600 text-white border-teal-600 shadow-teal-600/20'
                : 'bg-white/95 text-slate-700 border-white/80 hover:bg-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 opacity-70" />
            <span>{filters.kecamatan === 'Semua Wilayah Semarang' ? 'Kecamatan Semarang' : filters.kecamatan}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'kecamatan' ? 'rotate-180' : ''}`} />
          </button>

          {activeDropdown === 'kecamatan' && (
            <div 
              className="absolute left-0 mt-2 w-56 max-h-64 overflow-y-auto bg-white/95 backdrop-blur-xl rounded-2xl p-2 shadow-2xl border border-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150"
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {SEMARANG_KECAMATAN_LIST.map((kecName) => (
                <button
                  key={kecName}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, kecamatan: kecName }));
                    setActiveDropdown(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    filters.kecamatan === kecName 
                      ? 'bg-teal-50 text-teal-700 font-bold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{kecName}</span>
                  {filters.kecamatan === kecName && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Dropdown 2: Tipe Properti */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('tipe')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-glass border ${
              filters.tipeAset !== 'SEMUA'
                ? 'bg-teal-600 text-white border-teal-600 shadow-teal-600/20'
                : 'bg-white/95 text-slate-700 border-white/80 hover:bg-white'
            }`}
          >
            <span>
              {filters.tipeAset === 'SEMUA' 
                ? 'Tipe Properti' 
                : filters.tipeAset.replace('_', ' ')}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'tipe' ? 'rotate-180' : ''}`} />
          </button>

          {activeDropdown === 'tipe' && (
            <div 
              className="absolute left-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-2xl p-2 shadow-2xl border border-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150"
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {[
                { id: 'SEMUA', label: 'Semua Tipe Properti' },
                { id: 'RUMAH_DINAS', label: '🏠 Rumah Dinas' },
                { id: 'GUDANG_LOGISTIK', label: '🏭 Gudang Logistik' },
                { id: 'MESS_AWAK', label: '🛏️ Mess Awak KA' },
                { id: 'LAHAN_KOMERSIAL', label: '📐 Lahan Komersial' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, tipeAset: item.id }));
                    setActiveDropdown(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    filters.tipeAset === item.id 
                      ? 'bg-teal-50 text-teal-700 font-bold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {filters.tipeAset === item.id && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Dropdown 3: Status */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('status')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-glass border ${
              filters.status !== 'SEMUA'
                ? 'bg-teal-600 text-white border-teal-600 shadow-teal-600/20'
                : 'bg-white/95 text-slate-700 border-white/80 hover:bg-white'
            }`}
          >
            <span>{filters.status === 'SEMUA' ? 'Status' : filters.status}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'status' ? 'rotate-180' : ''}`} />
          </button>

          {activeDropdown === 'status' && (
            <div 
              className="absolute left-0 mt-2 w-44 bg-white/95 backdrop-blur-xl rounded-2xl p-2 shadow-2xl border border-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150"
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {[
                { id: 'SEMUA', label: 'Semua Status' },
                { id: 'TERSEDIA', label: '🟢 Tersedia (Kosong)' },
                { id: 'TERISI', label: '🔵 Terisi (Berpenghuni)' },
                { id: 'RENOVASI', label: '🟠 Perbaikan / Renovasi' },
                { id: 'SENGKETA', label: '🔴 Sengketa / Legal' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, status: item.id }));
                    setActiveDropdown(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    filters.status === item.id 
                      ? 'bg-teal-50 text-teal-700 font-bold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {filters.status === item.id && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Dropdown 4: Golongan Rumdin */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('golongan')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-glass border ${
              filters.golongan !== 'SEMUA'
                ? 'bg-teal-600 text-white border-teal-600 shadow-teal-600/20'
                : 'bg-white/95 text-slate-700 border-white/80 hover:bg-white'
            }`}
          >
            <span>
              {filters.golongan === 'SEMUA' 
                ? 'Golongan' 
                : filters.golongan === 'GOL_I' ? 'Golongan I (Pejabat)' 
                : filters.golongan === 'GOL_II' ? 'Golongan II (Instansi)' 
                : filters.golongan === 'GOL_III' ? 'Golongan III (Pelaksana)' 
                : 'Non-Dinas'}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'golongan' ? 'rotate-180' : ''}`} />
          </button>

          {activeDropdown === 'golongan' && (
            <div 
              className="absolute left-0 mt-2 w-52 bg-white/95 backdrop-blur-xl rounded-2xl p-2 shadow-2xl border border-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150"
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {[
                { id: 'SEMUA', label: 'Semua Golongan' },
                { id: 'GOL_I', label: 'Golongan I (Jabatan/Pejabat)' },
                { id: 'GOL_II', label: 'Golongan II (Instansi/Supervisor)' },
                { id: 'GOL_III', label: 'Golongan III (Pelaksana/Staf)' },
                { id: 'NON_DINAS', label: 'Non-Dinas (Gudang/Komersial)' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, golongan: item.id }));
                    setActiveDropdown(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between ${
                    filters.golongan === item.id 
                      ? 'bg-teal-50 text-teal-700 font-bold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {filters.golongan === item.id && <CheckCircle className="w-3.5 h-3.5 text-teal-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Reset Filter Button */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            title="Reset Semua Filter"
            className="flex items-center gap-1 px-3 py-2.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 transition-all shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
};
