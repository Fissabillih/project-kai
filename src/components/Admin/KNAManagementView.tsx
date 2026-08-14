import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Edit3, 
  Trash2, 
  UserMinus, 
  UserCheck, 
  CheckCircle,
  Home,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { KNAUser } from '../../types';

export const KNAManagementView: React.FC = () => {
  const { 
    knaList, 
    assets, 
    openAddKNAModal, 
    openEditKNAModal, 
    deleteKNA, 
    unassignKNAFromAsset,
    assignKNAToAsset,
    openDetailModal,
    role
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('SEMUA');
  const [assigningKna, setAssigningKna] = useState<KNAUser | null>(null);
  const [selectedAssetId, setSelectedAssetId] = useState('');
  const [noSipInput, setNoSipInput] = useState('');

  const isAdmin = role === 'ADMIN_IT';

  // Filter KNA
  const filteredKNA = knaList.filter((kna) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchNipp = kna.nipp.toLowerCase().includes(q);
      const matchNama = kna.nama.toLowerCase().includes(q);
      const matchUnit = kna.unitKerja.toLowerCase().includes(q);
      if (!matchNipp && !matchNama && !matchUnit) return false;
    }
    if (filterStatus === 'MENGHUNI' && kna.statusHuni !== 'MENGHUNI') return false;
    if (filterStatus === 'TIDAK_MENGHUNI' && kna.statusHuni !== 'TIDAK_MENGHUNI') return false;
    return true;
  });

  const totalKNA = knaList.length;
  const totalMenghuni = knaList.filter(k => k.statusHuni === 'MENGHUNI').length;
  const totalBelumMenghuni = knaList.filter(k => k.statusHuni !== 'MENGHUNI').length;

  const availableAssets = assets.filter(a => a.status === 'TERSEDIA');

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningKna || !selectedAssetId) return;

    const today = new Date().toISOString().split('T')[0];
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 5);
    const expiryStr = expiry.toISOString().split('T')[0];

    assignKNAToAsset(assigningKna.id, selectedAssetId, noSipInput, today, expiryStr);
    setAssigningKna(null);
    setSelectedAssetId('');
    setNoSipInput('');
  };

  return (
    <div className="absolute inset-y-0 right-0 left-24 z-[800] bg-slate-900/40 backdrop-blur-xl p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header & Stats Card */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-0.5 rounded-full bg-blue-50 text-kai-blue text-xs font-bold border border-blue-200">
                Data Pegawai & SIP Rumah Dinas
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Total <strong>{totalKNA}</strong> Pegawai Terdaftar
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
              Manajemen KNA (Karyawan & Hak Huni KAI)
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <button
                onClick={openAddKNAModal}
                className="px-5 py-2.5 bg-kai-orange hover:bg-kai-orange-dark text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-500/30 transition-all hover:scale-105"
              >
                <UserPlus className="w-4 h-4" />
                <span>Tambah Pegawai KNA</span>
              </button>
            )}
          </div>
        </div>

        {/* 3 Metric Mini Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-glass border border-white flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-kai-blue flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{totalKNA}</div>
              <div className="text-xs text-slate-500 font-medium">Total Pegawai KNA</div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-glass border border-white flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-teal-700">{totalMenghuni}</div>
              <div className="text-xs text-slate-500 font-medium">Aktif Menghuni Rumdin</div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-glass border border-white flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-amber-700">{totalBelumMenghuni}</div>
              <div className="text-xs text-slate-500 font-medium">Belum / Tidak Menghuni</div>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-glass border border-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari NIPP, nama, atau unit kerja..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-slate-500 font-bold hidden md:inline">Filter:</span>
            {['SEMUA', 'MENGHUNI', 'TIDAK_MENGHUNI'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === st
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st === 'SEMUA' ? 'Semua' : st === 'MENGHUNI' ? 'Menghuni' : 'Belum Menghuni'}
              </button>
            ))}
          </div>
        </div>

        {/* Table List of KNA Pegawai */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl overflow-hidden shadow-glass border border-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-6">NIPP & Pegawai</th>
                  <th className="py-3.5 px-4">Unit Kerja / Jabatan</th>
                  <th className="py-3.5 px-4">Status Hunian</th>
                  <th className="py-3.5 px-4">Rumah Dinas Terpasang</th>
                  <th className="py-3.5 px-4">Nomor SIP</th>
                  <th className="py-3.5 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredKNA.map((kna) => {
                  const targetAsset = kna.assetIdTerpasang
                    ? assets.find((a) => a.id === kna.assetIdTerpasang)
                    : null;

                  return (
                    <tr key={kna.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* NIPP & Nama */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-kai-blue to-kai-navy text-white flex items-center justify-center font-bold text-xs shrink-0">
                            {kna.nama.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-900 text-sm">{kna.nama}</div>
                            <div className="text-slate-500 font-mono text-[11px]">NIPP: {kna.nipp}</div>
                          </div>
                        </div>
                      </td>

                      {/* Unit & Jabatan */}
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-800">{kna.unitKerja}</div>
                        <div className="text-slate-500 text-[11px]">{kna.jabatan}</div>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        {kna.statusHuni === 'MENGHUNI' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px] border border-emerald-200">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Menghuni
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium text-[11px]">
                            Tidak Menghuni
                          </span>
                        )}
                      </td>

                      {/* Asset */}
                      <td className="py-4 px-4">
                        {kna.statusHuni === 'MENGHUNI' && targetAsset ? (
                          <button
                            onClick={() => openDetailModal(targetAsset)}
                            className="font-bold text-teal-700 hover:underline flex items-center gap-1"
                          >
                            <Home className="w-3.5 h-3.5 shrink-0" />
                            <span className="line-clamp-1">{targetAsset.namaAset}</span>
                          </button>
                        ) : (
                          <span className="text-slate-400 italic">-</span>
                        )}
                      </td>

                      {/* SIP */}
                      <td className="py-4 px-4">
                        {kna.noSIP ? (
                          <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-slate-800">
                            {kna.noSIP}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">-</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Assign / Unassign */}
                          {isAdmin && (
                            <>
                              {kna.statusHuni === 'MENGHUNI' ? (
                                <button
                                  onClick={() => {
                                    if (confirm(`Lepas hak huni rumah dinas untuk pegawai ${kna.nama}?`)) {
                                      if (kna.assetIdTerpasang) unassignKNAFromAsset(kna.assetIdTerpasang);
                                    }
                                  }}
                                  title="Lepas / Kosongkan Hak Huni"
                                  className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors"
                                >
                                  <UserMinus className="w-4 h-4" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => setAssigningKna(kna)}
                                  title="Tugaskan ke Rumah Dinas (Assign)"
                                  className="p-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 transition-colors"
                                >
                                  <UserPlus className="w-4 h-4" />
                                </button>
                              )}

                              {/* Edit Button */}
                              <button
                                onClick={() => openEditKNAModal(kna)}
                                title="Edit Pegawai"
                                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => {
                                  if (confirm(`Hapus data pegawai ${kna.nama} (NIPP: ${kna.nipp})?`)) {
                                    deleteKNA(kna.id);
                                  }
                                }}
                                title="Hapus Pegawai"
                                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Assign Modal Popover */}
      {assigningKna && (
        <div className="fixed inset-0 z-[2500] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900">
                Tugaskan Rumah Dinas ke {assigningKna.nama}
              </h3>
              <button onClick={() => setAssigningKna(null)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Pilih rumah dinas yang berstatus <strong className="text-emerald-700">Tersedia</strong> untuk diterbitkan Surat Izin Penghunian (SIP).
            </p>

            <form onSubmit={handleAssignSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pilih Rumah Dinas yang Tersedia *
                </label>
                {availableAssets.length === 0 ? (
                  <div className="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl">
                    Tidak ada rumah dinas berstatus Tersedia saat ini.
                  </div>
                ) : (
                  <select
                    required
                    value={selectedAssetId}
                    onChange={(e) => setSelectedAssetId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800"
                  >
                    <option value="">-- Pilih Rumah Dinas --</option>
                    {availableAssets.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.namaAset} ({a.daop} - {a.golongan})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor SIP (Surat Izin Penghunian)
                </label>
                <input
                  type="text"
                  value={noSipInput}
                  onChange={(e) => setNoSipInput(e.target.value)}
                  placeholder="SIP/04/SMG/2026/..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAssigningKna(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={!selectedAssetId}
                  className="px-5 py-2 bg-teal-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold hover:bg-teal-700"
                >
                  Terbitkan SIP & Tempatkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
