import React from 'react';
import { useApp } from '../../context/AppContext';

export const FloatingStats: React.FC = () => {
  const { assets } = useApp();

  const totalAssets = assets.length;

  const totalEstimasiHarga = assets.reduce((acc, curr) => acc + (curr.estimasiHarga || 0), 0);
  
  // Format to M (Miliar) or B (Triliun)
  const formatMiliar = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)}M`;
    }
    return `Rp ${(val / 1000000).toFixed(0)}jt`;
  };

  // Average Age
  const avgUsia = assets.length > 0
    ? Math.round(assets.reduce((acc, curr) => acc + (curr.estimasiUsiaBangunan || 10), 0) / assets.length)
    : 10;

  return (
    <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[900] pointer-events-none hidden md:flex items-center gap-3">
      {/* Pill 1: Total Aset */}
      <div className="relative pointer-events-auto bg-slate-900/90 backdrop-blur-md text-white px-7 py-3 rounded-2xl shadow-2xl border border-slate-700/60 min-w-[120px] text-center transition-all hover:scale-105">
        <div className="text-2xl font-extrabold tracking-tight text-white">{totalAssets}</div>
        <div className="text-[11px] font-medium text-slate-400 mt-0.5">Total Aset</div>
        {/* Amber glowing dot from screenshot */}
        <div className="absolute -bottom-1 left-7 w-3.5 h-3.5 bg-kai-orange rounded-full shadow-lg shadow-orange-500/50 border-2 border-slate-900" />
      </div>

      {/* Pill 2: Estimasi Harga / Nilai */}
      <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md text-white px-7 py-3 rounded-2xl shadow-2xl border border-slate-700/60 min-w-[140px] text-center transition-all hover:scale-105">
        <div className="text-2xl font-extrabold tracking-tight text-white">{formatMiliar(totalEstimasiHarga)}</div>
        <div className="text-[11px] font-medium text-slate-400 mt-0.5">Estimasi Harga</div>
      </div>

      {/* Pill 3: Rata-rata Usia */}
      <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md text-white px-7 py-3 rounded-2xl shadow-2xl border border-slate-700/60 min-w-[120px] text-center transition-all hover:scale-105">
        <div className="text-2xl font-extrabold tracking-tight text-white">{avgUsia}Y</div>
        <div className="text-[11px] font-medium text-slate-400 mt-0.5">Rata-rata Usia</div>
      </div>
    </div>
  );
};
