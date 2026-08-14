import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Asset, KNAUser, Submission, UserRole, FilterState } from '../types';
import { INITIAL_ASSETS, INITIAL_KNA, INITIAL_SUBMISSIONS } from '../data/seedData';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  // State
  assets: Asset[];
  knaList: KNAUser[];
  submissions: Submission[];
  role: UserRole;
  selectedAsset: Asset | null;
  focusedLocation: { lat: number; lng: number; zoom?: number } | null;
  filters: FilterState;
  activeTab: 'map' | 'list' | 'kna' | 'submissions' | 'reports';
  bookmarks: string[];
  toasts: ToastInfo[];
  
  // Modals
  isAssetModalOpen: boolean;
  editingAsset: Asset | null;
  isDetailModalOpen: boolean;
  detailAsset: Asset | null;
  isKNAModalOpen: boolean;
  editingKNA: KNAUser | null;
  isSubmissionModalOpen: boolean;
  submissionTargetAsset: Asset | null;
  isMaintenanceModalOpen: boolean;
  maintenanceTargetAsset: Asset | null;
  
  // Actions
  setRole: (role: UserRole) => void;
  setSelectedAsset: (asset: Asset | null) => void;
  setFocusedLocation: (loc: { lat: number; lng: number; zoom?: number } | null) => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  setActiveTab: (tab: 'map' | 'list' | 'kna' | 'submissions' | 'reports') => void;
  toggleBookmark: (assetId: string) => void;
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Modal handlers
  openAddAssetModal: () => void;
  openEditAssetModal: (asset: Asset) => void;
  closeAssetModal: () => void;
  openDetailModal: (asset: Asset) => void;
  closeDetailModal: () => void;
  openAddKNAModal: () => void;
  openEditKNAModal: (kna: KNAUser) => void;
  closeKNAModal: () => void;
  openSubmissionModal: (asset: Asset) => void;
  closeSubmissionModal: () => void;
  openMaintenanceModal: (asset: Asset) => void;
  closeMaintenanceModal: () => void;
  
  // CRUD Aset
  saveAsset: (assetData: Partial<Asset>) => void;
  deleteAsset: (assetId: string) => void;
  
  // CRUD KNA
  saveKNA: (knaData: Partial<KNAUser>) => void;
  deleteKNA: (knaId: string) => void;
  assignKNAToAsset: (knaId: string, assetId: string, noSIP: string, tglMulai: string, tglAkhir: string) => void;
  unassignKNAFromAsset: (assetId: string) => void;
  
  // Submissions
  submitPermohonan: (data: Omit<Submission, 'id' | 'tanggalPengajuan' | 'status'>) => void;
  updateSubmissionStatus: (submissionId: string, status: 'DISETUJUI' | 'DITOLAK') => void;
  
  // Reset Data
  resetAllData: () => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  daop: 'Daop 4 Semarang',
  kecamatan: 'Semua Wilayah Semarang',
  tipeAset: 'SEMUA',
  golongan: 'SEMUA',
  status: 'SEMUA',
  minHarga: 0,
  maxHarga: 20000000000,
  minLuasTanah: 0,
  sortBy: 'terbaru'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from LocalStorage or Seed Data (v2 for Semarang focus)
  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('kai_rumdin_assets_smg_v2');
    return saved ? JSON.parse(saved) : INITIAL_ASSETS;
  });

  const [knaList, setKnaList] = useState<KNAUser[]>(() => {
    const saved = localStorage.getItem('kai_rumdin_kna_smg_v2');
    return saved ? JSON.parse(saved) : INITIAL_KNA;
  });

  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('kai_rumdin_submissions_smg_v2');
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSIONS;
  });

  const [role, setRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('kai_rumdin_role');
    return (saved as UserRole) || 'USER_GLOBAL';
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('kai_rumdin_bookmarks');
    return saved ? JSON.parse(saved) : ['ast-001'];
  });

  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(INITIAL_ASSETS[0]);
  const [focusedLocation, setFocusedLocation] = useState<{ lat: number; lng: number; zoom?: number } | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [activeTab, setActiveTab] = useState<'map' | 'list' | 'kna' | 'submissions' | 'reports'>('map');
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Modals state
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [detailAsset, setDetailAsset] = useState<Asset | null>(null);

  const [isKNAModalOpen, setIsKNAModalOpen] = useState(false);
  const [editingKNA, setEditingKNA] = useState<KNAUser | null>(null);

  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [submissionTargetAsset, setSubmissionTargetAsset] = useState<Asset | null>(null);

  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [maintenanceTargetAsset, setMaintenanceTargetAsset] = useState<Asset | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('kai_rumdin_assets_smg_v2', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('kai_rumdin_kna_smg_v2', JSON.stringify(knaList));
  }, [knaList]);

  useEffect(() => {
    localStorage.setItem('kai_rumdin_submissions_smg_v2', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('kai_rumdin_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('kai_rumdin_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    showToast('Filter pencarian wilayah Semarang telah direset', 'info');
  };

  const toggleBookmark = (assetId: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(assetId);
      const updated = exists ? prev.filter((id) => id !== assetId) : [...prev, assetId];
      showToast(
        exists ? 'Dihapus dari daftar favorit' : 'Disimpan ke daftar favorit',
        'success'
      );
      return updated;
    });
  };

  // Modal Handlers
  const openAddAssetModal = () => {
    setEditingAsset(null);
    setIsAssetModalOpen(true);
  };

  const openEditAssetModal = (asset: Asset) => {
    setEditingAsset(asset);
    setIsAssetModalOpen(true);
  };

  const closeAssetModal = () => {
    setEditingAsset(null);
    setIsAssetModalOpen(false);
  };

  const openDetailModal = (asset: Asset) => {
    setDetailAsset(asset);
    setIsDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setDetailAsset(null);
    setIsDetailModalOpen(false);
  };

  const openAddKNAModal = () => {
    setEditingKNA(null);
    setIsKNAModalOpen(true);
  };

  const openEditKNAModal = (kna: KNAUser) => {
    setEditingKNA(kna);
    setIsKNAModalOpen(true);
  };

  const closeKNAModal = () => {
    setEditingKNA(null);
    setIsKNAModalOpen(false);
  };

  const openSubmissionModal = (asset: Asset) => {
    setSubmissionTargetAsset(asset);
    setIsSubmissionModalOpen(true);
  };

  const closeSubmissionModal = () => {
    setSubmissionTargetAsset(null);
    setIsSubmissionModalOpen(false);
  };

  const openMaintenanceModal = (asset: Asset) => {
    setMaintenanceTargetAsset(asset);
    setIsMaintenanceModalOpen(true);
  };

  const closeMaintenanceModal = () => {
    setMaintenanceTargetAsset(null);
    setIsMaintenanceModalOpen(false);
  };

  // CRUD Aset
  const saveAsset = (assetData: Partial<Asset>) => {
    if (editingAsset) {
      // Update
      const updated = assets.map((a) =>
        a.id === editingAsset.id
          ? ({ ...a, ...assetData, tanggalUpdate: new Date().toISOString().split('T')[0] } as Asset)
          : a
      );
      setAssets(updated);
      if (selectedAsset?.id === editingAsset.id) {
        setSelectedAsset({ ...selectedAsset, ...assetData } as Asset);
      }
      showToast(`Aset "${assetData.namaAset || editingAsset.namaAset}" berhasil diperbarui`, 'success');
    } else {
      // Create New
      const newAsset: Asset = {
        id: `ast-${Date.now()}`,
        kodeAset: assetData.kodeAset || `KAI-DAOP4-RD-${Date.now().toString().slice(-4)}`,
        namaAset: assetData.namaAset || 'Aset Rumah Dinas KAI Semarang',
        tipeAset: assetData.tipeAset || 'RUMAH_DINAS',
        golongan: assetData.golongan || 'GOL_II',
        daop: 'Daop 4 Semarang',
        kecamatan: assetData.kecamatan || 'Semarang Tengah',
        alamat: assetData.alamat || 'Semarang, Jawa Tengah',
        kota: 'Semarang',
        lat: assetData.lat || -6.9734,
        lng: assetData.lng || 110.4145,
        luasTanah: Number(assetData.luasTanah) || 200,
        luasBangunan: Number(assetData.luasBangunan) || 120,
        aksesJalan: assetData.aksesJalan || 'Akses Roda 4',
        status: assetData.status || 'TERSEDIA',
        estimasiHarga: Number(assetData.estimasiHarga) || 1500000000,
        estimasiSewaBulanan: Number(assetData.estimasiSewaBulanan) || 2500000,
        estimasiUsiaBangunan: Number(assetData.estimasiUsiaBangunan) || 5,
        noSertifikat: assetData.noSertifikat || 'HPL KAI No. SMG',
        noPBB: assetData.noPBB || '-',
        kondisiFisik: assetData.kondisiFisik || 'Baik',
        fasilitas: assetData.fasilitas || ['Listrik 2200W', 'PDAM', 'Carport'],
        fotoUrl: assetData.fotoUrl || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
        galeriFoto: assetData.galeriFoto || [],
        tanggalUpdate: new Date().toISOString().split('T')[0],
        catatan: assetData.catatan || ''
      };
      setAssets([newAsset, ...assets]);
      setSelectedAsset(newAsset);
      setFocusedLocation({ lat: newAsset.lat, lng: newAsset.lng, zoom: 16 });
      showToast(`Aset baru "${newAsset.namaAset}" berhasil ditambahkan ke peta Semarang!`, 'success');
    }
    closeAssetModal();
  };

  const deleteAsset = (assetId: string) => {
    const target = assets.find((a) => a.id === assetId);
    setAssets((prev) => prev.filter((a) => a.id !== assetId));
    if (selectedAsset?.id === assetId) {
      setSelectedAsset(assets.find((a) => a.id !== assetId) || null);
    }
    showToast(`Aset "${target?.namaAset || assetId}" berhasil dihapus`, 'warning');
  };

  // CRUD KNA
  const saveKNA = (knaData: Partial<KNAUser>) => {
    if (editingKNA) {
      setKnaList((prev) =>
        prev.map((k) => (k.id === editingKNA.id ? ({ ...k, ...knaData } as KNAUser) : k))
      );
      showToast(`Data pegawai NIPP ${knaData.nipp || editingKNA.nipp} berhasil diperbarui`, 'success');
    } else {
      const newKNA: KNAUser = {
        id: `kna-${Date.now()}`,
        nipp: knaData.nipp || `${Math.floor(10000 + Math.random() * 90000)}`,
        nama: knaData.nama || 'Pegawai KAI Daop 4',
        unitKerja: knaData.unitKerja || 'Unit Operasi Daop 4 Semarang',
        jabatan: knaData.jabatan || 'Staff',
        email: knaData.email || 'pegawai@kai.id',
        telepon: knaData.telepon || '08123456789',
        statusHuni: 'TIDAK_MENGHUNI'
      };
      setKnaList([newKNA, ...knaList]);
      showToast(`Pegawai KAI "${newKNA.nama}" (NIPP: ${newKNA.nipp}) berhasil didaftarkan`, 'success');
    }
    closeKNAModal();
  };

  const deleteKNA = (knaId: string) => {
    const target = knaList.find((k) => k.id === knaId);
    if (target?.assetIdTerpasang) {
      unassignKNAFromAsset(target.assetIdTerpasang);
    }
    setKnaList((prev) => prev.filter((k) => k.id !== knaId));
    showToast(`Pegawai "${target?.nama || knaId}" berhasil dihapus`, 'warning');
  };

  const assignKNAToAsset = (
    knaId: string,
    assetId: string,
    noSIP: string,
    tglMulai: string,
    tglAkhir: string
  ) => {
    const user = knaList.find((k) => k.id === knaId);
    const targetAsset = assets.find((a) => a.id === assetId);

    if (!user || !targetAsset) return;

    // Update Asset
    setAssets((prev) =>
      prev.map((a) =>
        a.id === assetId
          ? {
              ...a,
              status: 'TERISI',
              idPenghuniAktif: user.id,
              namaPenghuniAktif: user.nama,
              nippPenghuniAktif: user.nipp,
              unitPenghuniAktif: user.unitKerja,
              noSIP: noSIP || `SIP/04/SMG/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}`,
              masaBerlakuSIP: tglAkhir || '2028-12-31',
              tanggalUpdate: new Date().toISOString().split('T')[0]
            }
          : a
      )
    );

    // Update KNA User
    setKnaList((prev) =>
      prev.map((k) =>
        k.id === knaId
          ? {
              ...k,
              statusHuni: 'MENGHUNI',
              assetIdTerpasang: targetAsset.id,
              namaAsetTerpasang: targetAsset.namaAset,
              noSIP: noSIP,
              tanggalMulaiSIP: tglMulai,
              tanggalBerakhirSIP: tglAkhir
            }
          : k
      )
    );

    showToast(`Surat Izin Penghunian (SIP) berhasil diterbitkan untuk ${user.nama} di ${targetAsset.namaAset}`, 'success');
  };

  const unassignKNAFromAsset = (assetId: string) => {
    const targetAsset = assets.find((a) => a.id === assetId);
    if (!targetAsset) return;

    const knaId = targetAsset.idPenghuniAktif;

    // Release Asset
    setAssets((prev) =>
      prev.map((a) =>
        a.id === assetId
          ? {
              ...a,
              status: 'TERSEDIA',
              idPenghuniAktif: undefined,
              namaPenghuniAktif: undefined,
              nippPenghuniAktif: undefined,
              unitPenghuniAktif: undefined,
              noSIP: undefined,
              masaBerlakuSIP: undefined,
              tanggalUpdate: new Date().toISOString().split('T')[0]
            }
          : a
      )
    );

    // Update KNA user if found
    if (knaId) {
      setKnaList((prev) =>
        prev.map((k) =>
          k.id === knaId
            ? {
                ...k,
                statusHuni: 'TIDAK_MENGHUNI',
                assetIdTerpasang: undefined,
                namaAsetTerpasang: undefined,
                noSIP: undefined,
                tanggalMulaiSIP: undefined,
                tanggalBerakhirSIP: undefined
              }
            : k
        )
      );
    }

    showToast(`Rumah dinas ${targetAsset.namaAset} kini telah dikosongkan (Status: Tersedia)`, 'info');
  };

  // Submissions
  const submitPermohonan = (data: Omit<Submission, 'id' | 'tanggalPengajuan' | 'status'>) => {
    const newSubmission: Submission = {
      ...data,
      id: `sub-${Date.now()}`,
      tanggalPengajuan: new Date().toISOString().split('T')[0],
      status: 'PENDING'
    };
    setSubmissions([newSubmission, ...submissions]);
    showToast('Permohonan Anda berhasil dikirim ke Unit Manajemen Aset Daop 4 Semarang!', 'success');
    closeSubmissionModal();
    closeMaintenanceModal();
  };

  const updateSubmissionStatus = (submissionId: string, status: 'DISETUJUI' | 'DITOLAK') => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status } : s))
    );
    showToast(`Status pengajuan berhasil diubah menjadi ${status}`, 'success');
  };

  const resetAllData = () => {
    setAssets(INITIAL_ASSETS);
    setKnaList(INITIAL_KNA);
    setSubmissions(INITIAL_SUBMISSIONS);
    setBookmarks(['ast-001']);
    setSelectedAsset(INITIAL_ASSETS[0]);
    localStorage.removeItem('kai_rumdin_assets_smg_v2');
    localStorage.removeItem('kai_rumdin_kna_smg_v2');
    localStorage.removeItem('kai_rumdin_submissions_smg_v2');
    localStorage.removeItem('kai_rumdin_bookmarks');
    showToast('Seluruh data WebGIS Rumah Dinas Semarang berhasil direset!', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        assets,
        knaList,
        submissions,
        role,
        selectedAsset,
        focusedLocation,
        filters,
        activeTab,
        bookmarks,
        toasts,
        isAssetModalOpen,
        editingAsset,
        isDetailModalOpen,
        detailAsset,
        isKNAModalOpen,
        editingKNA,
        isSubmissionModalOpen,
        submissionTargetAsset,
        isMaintenanceModalOpen,
        maintenanceTargetAsset,
        setRole,
        setSelectedAsset,
        setFocusedLocation,
        setFilters,
        resetFilters,
        setActiveTab,
        toggleBookmark,
        showToast,
        removeToast,
        openAddAssetModal,
        openEditAssetModal,
        closeAssetModal,
        openDetailModal,
        closeDetailModal,
        openAddKNAModal,
        openEditKNAModal,
        closeKNAModal,
        openSubmissionModal,
        closeSubmissionModal,
        openMaintenanceModal,
        closeMaintenanceModal,
        saveAsset,
        deleteAsset,
        saveKNA,
        deleteKNA,
        assignKNAToAsset,
        unassignKNAFromAsset,
        submitPermohonan,
        updateSubmissionStatus,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
