import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  PlusCircle, 
  Users, 
  FileText, 
  HelpCircle, 
  UserCheck, 
  ShieldAlert, 
  RefreshCw,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LeftSidebar: React.FC = () => {
  const { 
    role, 
    setRole, 
    activeTab, 
    setActiveTab, 
    openAddAssetModal,
    resetAllData,
    knaList,
    submissions,
    showToast
  } = useApp();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const isAdmin = role === 'ADMIN_IT';

  return (
    <>
      <aside className="absolute left-6 top-6 bottom-6 z-[1000] flex flex-col justify-between items-center py-4 px-2 w-16 glass-panel rounded-2xl shadow-glass transition-all duration-300">
        {/* Top: Logo & Main Navigation */}
        <div className="flex flex-col items-center gap-4 w-full">
          {/* KAI Brand Icon */}
          <div 
            title="KAI RumdinGIS - WebGIS Tracker Aset KAI"
            onClick={() => setActiveTab('map')}
            className="w-11 h-11 rounded-xl bg-gradient-to-br from-kai-blue to-kai-navy flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 transition-transform group relative"
          >
            <span className="font-extrabold text-xs tracking-tighter text-amber-400">KAI</span>
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity whitespace-nowrap shadow-lg z-50">
              KAI RumdinGIS
            </div>
          </div>

          <div className="w-8 h-[1px] bg-slate-200 my-1" />

          {/* Nav: Map / Overview (Peta Kos / Finder) */}
          <button
            onClick={() => setActiveTab('map')}
            title="Peta Tracker Interaktif"
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all relative group ${
              activeTab === 'map'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Home className="w-5 h-5" />
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
              Peta Tracker Rumah Dinas
            </div>
          </button>

          {/* Nav: Explorer Grid / List Kos Style */}
          <button
            onClick={() => setActiveTab('list')}
            title="Katalog Hunian (App Kos Style)"
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all relative group ${
              activeTab === 'list'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Search className="w-5 h-5" />
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
              Katalog Pencarian Hunian
            </div>
          </button>

          {/* Nav: KNA / Data Penghuni CRUD */}
          <button
            onClick={() => setActiveTab('kna')}
            title="Kelola Data KNA & Penghuni KAI"
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all relative group ${
              activeTab === 'kna'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Users className="w-5 h-5" />
            {knaList.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-kai-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {knaList.length}
              </span>
            )}
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
              Kelola Data KNA & SIP Penghuni
            </div>
          </button>

          {/* Nav: Submissions / Laporan */}
          <button
            onClick={() => setActiveTab('submissions')}
            title="Pengajuan Huni & Laporan Kerusakan"
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all relative group ${
              activeTab === 'submissions'
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <FileText className="w-5 h-5" />
            {submissions.filter(s => s.status === 'PENDING').length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {submissions.filter(s => s.status === 'PENDING').length}
              </span>
            )}
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
              Pengajuan Huni & Keluhan ({submissions.length})
            </div>
          </button>

          {/* Admin Fast Action: Add Asset */}
          {isAdmin && (
            <button
              onClick={openAddAssetModal}
              title="Tambah Rumah Dinas / Aset Baru"
              className="w-11 h-11 rounded-xl bg-kai-orange text-white flex items-center justify-center hover:bg-kai-orange-dark shadow-md shadow-orange-500/30 transition-all hover:scale-105 relative group"
            >
              <PlusCircle className="w-5 h-5" />
              <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
                Tambah Aset / Rumdin Baru
              </div>
            </button>
          )}
        </div>

        {/* Bottom: Role Switcher & Help */}
        <div className="flex flex-col items-center gap-3 w-full">
          {/* Help Button */}
          <button
            onClick={() => setShowHelpModal(true)}
            title="Bantuan & Petunjuk Penggunaan"
            className="w-10 h-10 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 flex items-center justify-center transition-colors relative group"
          >
            <HelpCircle className="w-5 h-5" />
            <div className="absolute left-14 bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-50">
              Info & Petunjuk Aplikasi
            </div>
          </button>

          {/* Role Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              title="Ganti Role Pengguna"
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                isAdmin 
                  ? 'bg-amber-100 text-amber-800 border border-amber-300 shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isAdmin ? (
                <ShieldAlert className="w-5 h-5 text-amber-600" />
              ) : (
                <UserCheck className="w-5 h-5 text-teal-600" />
              )}
            </button>

            {/* Role Switch Popover */}
            {showRoleMenu && (
              <div 
                className="absolute left-16 bottom-0 w-64 glass-panel bg-white/95 rounded-2xl p-3 shadow-2xl border border-slate-200 z-50 animate-in fade-in zoom-in-95 duration-150"
                onMouseLeave={() => setShowRoleMenu(false)}
              >
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">
                  Pilih Hak Akses (Role)
                </div>
                
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setRole('ADMIN_IT');
                      setShowRoleMenu(false);
                      showToast('Mode beralih ke Admin Pak Man IT (Akses CRUD Lengkap)', 'success');
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-start gap-2.5 transition-all ${
                      isAdmin
                        ? 'bg-amber-500/10 border border-amber-500/30 text-amber-900 font-semibold'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Admin Pak Man IT</div>
                      <div className="text-[11px] text-slate-500 font-normal">Full CRUD Aset, KNA, SIP & Titik Koordinat</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setRole('USER_GLOBAL');
                      setShowRoleMenu(false);
                      showToast('Mode beralih ke Orang KAI (User Global Pencarian Kos/Rumdin)', 'info');
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-start gap-2.5 transition-all ${
                      !isAdmin
                        ? 'bg-teal-500/10 border border-teal-500/30 text-teal-900 font-semibold'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Orang KAI (User Global)</div>
                      <div className="text-[11px] text-slate-500 font-normal">Eksplorasi peta kos/rumdin & permohonan huni</div>
                    </div>
                  </button>
                </div>

                <div className="border-t border-slate-100 mt-2 pt-2">
                  <button
                    onClick={() => {
                      if (confirm('Reset seluruh data aset & KNA ke kondisi awal?')) {
                        resetAllData();
                        setShowRoleMenu(false);
                      }
                    }}
                    className="w-full text-left px-2 py-1.5 text-[11px] text-slate-500 hover:text-rose-600 flex items-center gap-1.5 rounded-lg hover:bg-rose-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Data Demo Awal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-[2000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-100">
            <button
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-kai-blue text-white flex items-center justify-center font-bold">
                KAI
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">KAI RumdinGIS Tracker</h3>
                <p className="text-xs text-slate-500">Sistem Informasi Pemetaan Rumah Dinas & Aset PT KAI</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="font-bold text-slate-800 mb-1">🗺️ Mode User Global (Pencarian Kos/Rumdin)</div>
                <p>Karyawan KAI dapat menjelajahi peta, memfilter rumah dinas berdasarkan ketersediaan (Tersedia/Terisi), Daop, dan mengajukan permohonan Surat Izin Penghunian (SIP) secara online.</p>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                <div className="font-bold text-amber-900 mb-1">🛡️ Mode Admin Pak Man IT</div>
                <p>Dapat menambah/mengedit titik koordinat aset langsung pada peta, mengelola data pegawai KNA, menerbitkan nomor SIP, dan mengonfirmasi pengajuan huni.</p>
              </div>

              <div className="p-3 bg-teal-50 rounded-xl">
                <div className="font-bold text-teal-900 mb-1">📍 Sinkronisasi Interaktif Peta & Kartu</div>
                <p>Klik pin pada peta untuk langsung menampilkan informasi ringkas di kartu mengambang bagian bawah, atau klik tombol panah hijau untuk melihat rincian dokumen lengkap.</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
