export type TipeAset = 
  | 'RUMAH_DINAS'
  | 'GUDANG_LOGISTIK'
  | 'LAHAN_KOMERSIAL'
  | 'MESS_AWAK'
  | 'KANTOR_UNIT';

export type GolonganRumdin = 
  | 'GOL_I'     // Jabatan Struktural / Direksi / Kadivre / Kadaop
  | 'GOL_II'    // Instansi / Supervisor / Masinis
  | 'GOL_III'   // Pelaksana / Petugas Sintel & Jalan Rel
  | 'NON_DINAS';// Gudang, Komersial, Lahan

export type StatusAset = 
  | 'TERSEDIA'  // Kosong / Siap Huni
  | 'TERISI'    // Sedang Dihuni
  | 'RENOVASI'  // Perbaikan / Pemeliharaan
  | 'SENGKETA'; // Dalam Proses Legal / Sengketa

export type KondisiFisik = 
  | 'Sangat Baik'
  | 'Baik'
  | 'Cukup'
  | 'Perlu Renovasi';

export interface Asset {
  id: string;
  kodeAset: string;
  namaAset: string;
  tipeAset: TipeAset;
  golongan: GolonganRumdin;
  daop: string;         // Default: "Daop 4 Semarang"
  kecamatan: string;    // Misal: "Semarang Tengah", "Semarang Utara", "Genuk", "Gajahmungkur", dll.
  alamat: string;
  kota: string;
  lat: number;
  lng: number;
  luasTanah: number;     // m²
  luasBangunan: number;  // m²
  aksesJalan: string;    // e.g. "Kontainer 40ft", "Akses Roda 4", "Jalan Aspal 6m"
  status: StatusAset;
  estimasiHarga: number; // Nilai Aset / Harga Penawaran (IDR)
  estimasiSewaBulanan: number;
  estimasiUsiaBangunan: number; // Tahun
  noSertifikat: string;  // HPL KAI
  noPBB: string;
  kondisiFisik: KondisiFisik;
  fasilitas: string[];
  fotoUrl: string;
  galeriFoto?: string[];
  
  // Spesifikasi Tambahan (Persis seperti di desain referensi)
  listrik?: string;      // e.g. "105,000 VA" atau "2,200 VA"
  air?: string;          // e.g. "PDAM / Sumur"
  keamanan?: string;     // e.g. "24 Jam" atau "Pos Satpam Daop 4"
  deskripsi?: string;    // Deskripsi naratif lengkap
  picNama?: string;      // Nama PIC / Petugas Aset KAI
  picRole?: string;      // e.g. "Industrial Asset Specialist" atau "Unit Pengelolaan Aset Daop 4"
  picFoto?: string;      // URL avatar PIC
  picKontak?: string;    // No HP / WA PIC

  // Data Penghuni Aktif (Jika status TERISI)
  idPenghuniAktif?: string;
  namaPenghuniAktif?: string;
  nippPenghuniAktif?: string;
  unitPenghuniAktif?: string;
  noSIP?: string;          // Surat Izin Penghunian
  masaBerlakuSIP?: string; // Format: YYYY-MM-DD
  
  tanggalUpdate: string;
  catatan?: string;
}

export interface KNAUser {
  id: string;
  nipp: string;
  nama: string;
  unitKerja: string;
  jabatan: string;
  email: string;
  telepon: string;
  statusHuni: 'MENGHUNI' | 'MENUNGGU_VERIFIKASI' | 'TIDAK_MENGHUNI';
  assetIdTerpasang?: string;
  namaAsetTerpasang?: string;
  noSIP?: string;
  tanggalMulaiSIP?: string;
  tanggalBerakhirSIP?: string;
}

export interface Submission {
  id: string;
  tipe: 'PERMOHONAN_HUNI' | 'LAPOR_KERUSAKAN';
  assetId: string;
  namaAset: string;
  pemohonNipp: string;
  pemohonNama: string;
  unitKerja: string;
  kontak: string;
  tanggalPengajuan: string;
  status: 'PENDING' | 'DISETUJUI' | 'DITOLAK';
  pesan: string;
  urgensi?: 'BIASA' | 'MENDESAK';
}

export type UserRole = 'ADMIN_IT' | 'USER_GLOBAL';

export interface FilterState {
  searchQuery: string;
  daop: string;
  kecamatan: string;
  tipeAset: string;
  golongan: string;
  status: string;
  minHarga: number;
  maxHarga: number;
  minLuasTanah: number;
  sortBy: 'terbaru' | 'harga-rendah' | 'harga-tinggi' | 'luas-terbesar';
}
