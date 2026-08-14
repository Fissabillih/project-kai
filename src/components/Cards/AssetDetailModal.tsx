import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Heart, 
  ArrowRight, 
  Download, 
  Phone, 
  MessageSquare, 
  Zap, 
  Droplets, 
  ShieldCheck, 
  Ruler, 
  Home, 
  Truck,
  Edit3,
  Trash2,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AssetDetailModal: React.FC = () => {
  const { 
    isDetailModalOpen, 
    detailAsset, 
    closeDetailModal, 
    role, 
    openEditAssetModal, 
    deleteAsset,
    bookmarks,
    toggleBookmark,
    openSubmissionModal,
    openMaintenanceModal,
    setFocusedLocation,
    unassignKNAFromAsset
  } = useApp();

  const [activePhoto, setActivePhoto] = useState<string>('');

  useEffect(() => {
    if (detailAsset) {
      setActivePhoto(detailAsset.fotoUrl);
    }
  }, [detailAsset]);

  if (!isDetailModalOpen || !detailAsset) return null;

  const isAdmin = role === 'ADMIN_IT';
  const isBookmarked = bookmarks.includes(detailAsset.id);

  // Format Price in M (Miliar) / Jt (Juta)
  const formatHargaM = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)} M`;
    }
    return `Rp ${(val / 1000000).toFixed(0)} Jt`;
  };

  const gallery = detailAsset.galeriFoto && detailAsset.galeriFoto.length > 0
    ? detailAsset.galeriFoto
    : [detailAsset.fotoUrl];

  // Printable SIP / Brosur handler
  const handlePrintBrosur = () => {
    window.print();
  };

  const handleOpenMap = () => {
    closeDetailModal();
    setFocusedLocation({ lat: detailAsset.lat, lng: detailAsset.lng, zoom: 16 });
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-black/60 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-slate-50 rounded-[32px] max-w-5xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col relative my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Floating Close Button Top Right */}
        <button
          onClick={closeDetailModal}
          className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md border border-slate-200 flex items-center justify-center transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* ================= LEFT COLUMN (approx 62% width) ================= */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Media Gallery Section */}
              <div className="space-y-3">
                {/* Hero Featured Photo */}
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-200 border border-slate-200 shadow-sm">
                  <img
                    src={activePhoto || detailAsset.fotoUrl}
                    alt={detailAsset.namaAset}
                    className="w-full h-full object-cover transition-all duration-300"
                  />

                  {/* Status Badge (Top-Left Pill matching screenshot) */}
                  <div className="absolute top-3.5 left-3.5 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-slate-700/60">
                    <span 
                      className={`w-2 h-2 rounded-full ${
                        detailAsset.status === 'TERSEDIA' ? 'bg-emerald-400 animate-pulse' :
                        detailAsset.status === 'TERISI' ? 'bg-blue-400' :
                        detailAsset.status === 'RENOVASI' ? 'bg-amber-400' : 'bg-rose-400'
                      }`} 
                    />
                    <span className="tracking-wide uppercase text-[11px]">
                      {detailAsset.status}
                    </span>
                  </div>
                </div>

                {/* Thumbnail Gallery Row */}
                {gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-2.5">
                    {gallery.slice(0, 4).map((imgUrl, idx) => {
                      const isLast = idx === 3 && gallery.length > 4;
                      const isCurrent = activePhoto === imgUrl;
                      return (
                        <div
                          key={idx}
                          onClick={() => setActivePhoto(imgUrl)}
                          className={`relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-200 cursor-pointer border-2 transition-all ${
                            isCurrent ? 'border-teal-600 scale-[1.02] shadow-md' : 'border-transparent hover:opacity-90'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`Galeri ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {isLast && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center text-white font-extrabold text-sm">
                              +{gallery.length - 3}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Title & Address Header Section */}
              <div className="flex items-start justify-between gap-4 pt-1">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {detailAsset.namaAset}
                  </h1>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs sm:text-sm mt-1.5 font-medium">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{detailAsset.alamat}</span>
                  </div>
                </div>

                {/* Bookmark Heart Pill Button */}
                <button
                  onClick={() => toggleBookmark(detailAsset.id)}
                  title={isBookmarked ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border transition-all ${
                    isBookmarked 
                      ? 'bg-rose-50 border-rose-200 text-rose-500 shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Specifications 2x3 Grid */}
              <div className="grid grid-cols-3 gap-y-4 gap-x-2 pt-2 border-y border-slate-200/80 py-4">
                {/* Spec 1: Luas Tanah */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Ruler className="w-3.5 h-3.5 text-slate-500" />
                    <span>Luas Tanah</span>
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    {detailAsset.luasTanah.toLocaleString('id-ID')} m²
                  </div>
                </div>

                {/* Spec 2: Luas Bangunan */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Home className="w-3.5 h-3.5 text-slate-500" />
                    <span>Luas Bangunan</span>
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    {detailAsset.luasBangunan.toLocaleString('id-ID')} m²
                  </div>
                </div>

                {/* Spec 3: Akses Jalan */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Truck className="w-3.5 h-3.5 text-slate-500" />
                    <span>Akses Jalan</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 line-clamp-1" title={detailAsset.aksesJalan}>
                    {detailAsset.aksesJalan}
                  </div>
                </div>

                {/* Spec 4: Listrik */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Zap className="w-3.5 h-3.5 text-slate-500" />
                    <span>Listrik</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {detailAsset.listrik || '2,200 VA'}
                  </div>
                </div>

                {/* Spec 5: Air */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Droplets className="w-3.5 h-3.5 text-slate-500" />
                    <span>Air</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900">
                    {detailAsset.air || 'PDAM / Sumur'}
                  </div>
                </div>

                {/* Spec 6: Keamanan */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                    <span>Keamanan</span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-teal-700">
                    {detailAsset.keamanan || '24 Jam'}
                  </div>
                </div>
              </div>

              {/* Deskripsi Aset Narrative Section */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">Deskripsi Aset</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {detailAsset.deskripsi || detailAsset.catatan || 
                    `Aset properti PT Kereta Api Indonesia (Persero) Daop 4 Semarang yang berlokasi di kecamatan ${detailAsset.kecamatan}, Kota Semarang. Memiliki legalitas HPL resmi KAI serta akses strategis ke stasiun dan jaringan rel utama.`
                  }
                </p>
              </div>

              {/* Data Penghuni Aktif (Jika status TERISI) */}
              {detailAsset.status === 'TERISI' && detailAsset.namaPenghuniAktif && (
                <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-950">
                      <UserCheck className="w-4 h-4 text-blue-600" />
                      <span>Data Penghuni Aktif (Pemegang SIP KAI)</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-blue-200/80 text-blue-900 px-2 py-0.5 rounded">
                      {detailAsset.noSIP || 'SIP/04/SMG'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div>
                      <span className="text-slate-500 text-[11px]">Nama Pegawai: </span>
                      <span className="font-bold text-slate-900">{detailAsset.namaPenghuniAktif}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[11px]">NIPP: </span>
                      <span className="font-mono font-bold text-slate-900">{detailAsset.nippPenghuniAktif}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[11px]">Unit Kerja: </span>
                      <span className="text-slate-800">{detailAsset.unitPenghuniAktif}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[11px]">Masa Berlaku SIP: </span>
                      <span className="font-semibold text-emerald-700">{detailAsset.masaBerlakuSIP || '2028-12-31'}</span>
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="pt-2 border-t border-blue-200/60 flex justify-end gap-2">
                      <button
                        onClick={() => unassignKNAFromAsset(detailAsset.id)}
                        className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg text-xs font-bold transition-colors"
                      >
                        Kosongkan Hunian
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Admin Actions Bar */}
              {isAdmin && (
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400 font-mono">
                    ID: {detailAsset.kodeAset}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        closeDetailModal();
                        openEditAssetModal(detailAsset);
                      }}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Aset
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Hapus data aset "${detailAsset.namaAset}" dari database?`)) {
                          deleteAsset(detailAsset.id);
                          closeDetailModal();
                        }
                      }}
                      className="px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Hapus
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* ================= RIGHT COLUMN (approx 38% width) ================= */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Card 1: Emerald/Teal Action Price Card */}
              <div className="bg-[#00875A] rounded-[24px] p-6 text-white shadow-xl relative overflow-hidden space-y-5">
                {/* Decorative subtle background circle */}
                <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />

                <div>
                  <div className="text-[11px] font-bold text-teal-100 uppercase tracking-wider">
                    {detailAsset.tipeAset === 'GUDANG_LOGISTIK' || detailAsset.tipeAset === 'LAHAN_KOMERSIAL' 
                      ? 'HARGA PENAWARAN' 
                      : 'ESTIMASI NILAI ASET KAI'}
                  </div>
                  <div className="text-3xl sm:text-4xl font-black tracking-tight mt-1 text-white">
                    {formatHargaM(detailAsset.estimasiHarga)}
                  </div>
                  <div className="text-xs text-teal-100/80 mt-1 font-medium flex items-center gap-1.5">
                    <span>Negotiable • Direct Owner PT KAI Daop 4</span>
                  </div>
                </div>

                {/* Action Buttons inside Green Card */}
                <div className="space-y-2.5 pt-2">
                  {detailAsset.status === 'TERSEDIA' ? (
                    <button
                      onClick={() => {
                        closeDetailModal();
                        openSubmissionModal(detailAsset);
                      }}
                      className="w-full py-3.5 px-5 bg-white hover:bg-slate-50 text-[#00875A] rounded-full text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
                    >
                      <span>
                        {detailAsset.tipeAset === 'GUDANG_LOGISTIK' || detailAsset.tipeAset === 'LAHAN_KOMERSIAL'
                          ? 'Ajukan Penawaran'
                          : 'Ajukan Permohonan Huni (SIP)'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : detailAsset.status === 'TERISI' ? (
                    <button
                      onClick={() => {
                        closeDetailModal();
                        openMaintenanceModal(detailAsset);
                      }}
                      className="w-full py-3 px-5 bg-white/90 hover:bg-white text-slate-900 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow transition-all"
                    >
                      <span>Lapor Kerusakan / Perbaikan</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : null}

                  {/* Secondary Action: Download Brosur / Lembar Aset */}
                  <button
                    onClick={handlePrintBrosur}
                    className="w-full py-2.5 px-5 bg-white/15 hover:bg-white/20 text-white rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-all border border-white/20"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Brosur / Lembar SIP</span>
                  </button>
                </div>
              </div>

              {/* Card 2: Lokasi & Mini Interactive Map Snippet */}
              <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-900 text-sm">Lokasi</span>
                  <button
                    onClick={handleOpenMap}
                    className="text-xs font-bold text-teal-700 hover:text-teal-800 transition-colors flex items-center gap-1"
                  >
                    <span>Buka Peta</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Map Snippet Graphic */}
                <div 
                  onClick={handleOpenMap}
                  className="relative h-32 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer group"
                >
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
                    alt="Map snippet"
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-300"
                  />

                  {/* Center Dark Pill Pin */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-slate-900 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full shadow-2xl flex items-center gap-2 border border-slate-700">
                      <span className="w-2 h-2 rounded-full bg-kai-orange" />
                      <span>{detailAsset.kecamatan || 'Semarang'}, SMG</span>
                    </div>
                  </div>
                </div>

                {/* Lat Lng Coordinates */}
                <div className="text-center text-xs font-semibold text-slate-700 pt-1">
                  Lat: {detailAsset.lat} • Lng: {detailAsset.lng}
                </div>
              </div>

              {/* Card 3: PIC Officer Contact Card */}
              <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-200/90 space-y-3.5">
                <div className="flex items-center gap-3">
                  <img
                    src={detailAsset.picFoto || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'}
                    alt={detailAsset.picNama || 'PIC Aset KAI'}
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 shadow-sm"
                  />
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">
                      {detailAsset.picNama || 'Budi Santoso'}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {detailAsset.picRole || 'Industrial Asset Specialist'}
                    </p>
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`tel:${detailAsset.picKontak || '081298765432'}`}
                    className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-600" />
                    <span>Hubungi</span>
                  </a>

                  <a
                    href={`https://wa.me/6281298765432?text=Halo%20saya%20tertarik%20dengan%20aset%20KAI%20${encodeURIComponent(detailAsset.namaAset)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 border border-slate-200 flex items-center justify-center transition-colors shrink-0"
                    title="Kirim Pesan WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
