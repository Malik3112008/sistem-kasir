"use client"
import React, { useState } from 'react';
import { User, Package, TrendingUp, Bell, Settings, Search, Filter, LogOut, FileText, BarChart3, Users, ClipboardList, CheckCircle, DollarSign, Eye, Plus, Printer, RefreshCw, Clock, Edit, Trash2, ArrowLeft, AlertCircle, QrCode, CreditCard, ShoppingCart } from 'lucide-react';

// Types
interface User {
  name: string;
  role: 'admin';
  id: string;
  phone?: string;
  email?: string;
  class?: string;
}

interface Product {
  id: number;
  code: string;
  name: string;
  price: number;
  buyPrice: number;
  category: string;
  stock: number;
  expiryDate: string;
  image: string;
}

interface Transaction {
  id: string;
  date: string;
  customer: string;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  paymentMethod: 'cash' | 'qris';
  items: { name: string; qty: number; price: number }[];
}

interface Activity {
  id: string;
  admin: string;
  action: string;
  timestamp: string;
}

// Login Component
const LoginAdmin: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (username && password) {
      onLogin({ name: username, role: 'admin', id: '1', email: 'admin@koperasi.sch.id' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Login Admin</h2>
          <p className="text-gray-600 mt-2">Sistem Koperasi Sekolah</p>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Masukkan username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Masukkan password"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition font-semibold shadow-lg"
          >
            Masuk
          </button>
        </div>
      </div>
    </div>
  );
};

// Navbar Component
const Navbar: React.FC<{ user: User | null; onLogout: () => void; onNavigate: (page: string) => void }> = ({ user, onLogout, onNavigate }) => {
  if (!user) return null;

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <ShoppingCart className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold text-gray-800">Admin Koperasi</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('notifications')} className="p-2 hover:bg-gray-100 rounded-full relative">
              <Bell className="h-6 w-6 text-gray-600" />
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </button>
            <button onClick={() => onNavigate('settings')} className="p-2 hover:bg-gray-100 rounded-full">
              <Settings className="h-6 w-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2 ml-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <span className="font-medium text-gray-700">{user.name}</span>
            </div>
            <button onClick={onLogout} className="ml-2 p-2 hover:bg-red-100 rounded-full text-red-600">
              <LogOut className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Dashboard Home
const AdminHome: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const menuItems = [
    { icon: Package, label: 'Lihat Denah', page: 'denah', color: 'from-blue-500 to-cyan-500' },
    { icon: Plus, label: 'Input Barang', page: 'input-barang', color: 'from-green-500 to-emerald-500' },
    { icon: Printer, label: 'Cetak Stok', page: 'cetak-stok', color: 'from-purple-500 to-pink-500' },
    { icon: Edit, label: 'Input Detail', page: 'input-detail', color: 'from-orange-500 to-red-500' },
    { icon: ClipboardList, label: 'Stok Tersedia', page: 'stok-tersedia', color: 'from-indigo-500 to-blue-500' },
    { icon: AlertCircle, label: 'Stok Habis', page: 'stok-habis', color: 'from-red-500 to-pink-500' },
    { icon: FileText, label: 'Riwayat Transaksi', page: 'riwayat-transaksi', color: 'from-teal-500 to-cyan-500' },
    { icon: Eye, label: 'Cek Transaksi', page: 'cek-transaksi', color: 'from-yellow-500 to-orange-500' },
    { icon: RefreshCw, label: 'Restok Barang', page: 'restok', color: 'from-lime-500 to-green-500' },
    { icon: DollarSign, label: 'Cek Pembayaran', page: 'cek-pembayaran', color: 'from-emerald-500 to-teal-500' },
    { icon: CheckCircle, label: 'Konfirmasi Selesai', page: 'konfirmasi', color: 'from-green-600 to-emerald-600' },
    { icon: BarChart3, label: 'Laporan Penjualan', page: 'laporan', color: 'from-blue-600 to-indigo-600' },
    { icon: Users, label: 'Kelola Akun', page: 'kelola-akun', color: 'from-purple-600 to-pink-600' },
    { icon: Clock, label: 'Riwayat Aktivitas', page: 'riwayat-aktivitas', color: 'from-gray-500 to-gray-700' },
    { icon: Edit, label: 'Modifikasi Data', page: 'modifikasi-data', color: 'from-cyan-500 to-blue-600' },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard Admin</h1>
          <p className="text-gray-600">Kelola koperasi sekolah dengan mudah dan efisien</p>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
            <Package className="h-8 w-8 mb-2 opacity-80" />
            <p className="text-sm opacity-90">Total Produk</p>
            <p className="text-3xl font-bold">156</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 text-white">
            <DollarSign className="h-8 w-8 mb-2 opacity-80" />
            <p className="text-sm opacity-90">Transaksi Hari Ini</p>
            <p className="text-3xl font-bold">45</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white">
            <AlertCircle className="h-8 w-8 mb-2 opacity-80" />
            <p className="text-sm opacity-90">Stok Menipis</p>
            <p className="text-3xl font-bold">8</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white">
            <TrendingUp className="h-8 w-8 mb-2 opacity-80" />
            <p className="text-sm opacity-90">Pendapatan</p>
            <p className="text-3xl font-bold">2.5M</p>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => onNavigate(item.page)}
              className={`bg-gradient-to-br ${item.color} p-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200 text-white`}
            >
              <item.icon className="h-12 w-12 mx-auto mb-3" />
              <p className="text-sm font-semibold text-center">{item.label}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// 1. Denah Koperasi
const DenahKoperasi: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Denah Layout Koperasi</h1>
        <div className="border-4 border-blue-300 rounded-xl p-8 bg-blue-50">
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="col-span-2 bg-cyan-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
              <Package className="h-8 w-8 mx-auto mb-2" />
              Rak Makanan & Snack
            </div>
            <div className="col-span-2 bg-green-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
              <Package className="h-8 w-8 mx-auto mb-2" />
              Rak Minuman
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-yellow-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
              <Edit className="h-8 w-8 mx-auto mb-2" />
              Rak Alat Tulis
            </div>
            <div className="bg-orange-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
              <DollarSign className="h-8 w-8 mx-auto mb-2" />
              Meja Kasir
            </div>
            <div className="bg-purple-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
              <User className="h-8 w-8 mx-auto mb-2" />
              Pintu Masuk/Keluar
            </div>
          </div>
          <div className="bg-red-400 p-8 rounded-lg text-center font-bold text-white shadow-md">
            <Users className="h-8 w-8 mx-auto mb-2" />
            Area Tunggu Pelanggan
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Input Data Barang
const InputBarang: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ kode: '', nama: '', kategori: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Data barang berhasil disimpan!');
    setFormData({ kode: '', nama: '', kategori: '' });
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Input Data Barang Baru</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kode Barang</label>
            <input
              type="text"
              value={formData.kode}
              onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: BRG001"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Barang</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: Indomie Goreng"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select
              value={formData.kategori}
              onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="makanan">Makanan</option>
              <option value="minuman">Minuman</option>
              <option value="alat-tulis">Alat Tulis</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition font-semibold">
            Simpan Barang
          </button>
        </form>
      </div>
    </div>
  );
};

// 3. Cetak Stok Barang
const CetakStok: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cetak Laporan Stok Barang</h1>
        <div className="bg-purple-50 p-6 rounded-lg mb-6 border-l-4 border-purple-500">
          <p className="text-gray-700">Fitur ini memungkinkan admin untuk mencetak laporan stok barang secara keseluruhan atau berdasarkan kategori tertentu.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-xl transition flex items-center justify-center gap-2">
            <Printer className="h-6 w-6" />
            Cetak Semua Stok
          </button>
          <button className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-xl transition flex items-center justify-center gap-2">
            <Filter className="h-6 w-6" />
            Cetak Per Kategori
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. Input Detail Barang
const InputDetail: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    barang: '',
    stok: '',
    hargaBeli: '',
    hargaJual: '',
    tanggalExp: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Detail barang berhasil disimpan!');
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Input Detail Barang</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Barang</label>
            <select
              value={formData.barang}
              onChange={(e) => setFormData({ ...formData, barang: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            >
              <option value="">Pilih Barang</option>
              <option value="BRG001">Indomie Goreng (BRG001)</option>
              <option value="BRG002">Aqua 600ml (BRG002)</option>
              <option value="BRG003">Pulpen Standard (BRG003)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Stok</label>
            <input
              type="number"
              value={formData.stok}
              onChange={(e) => setFormData({ ...formData, stok: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Jumlah stok awal"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Beli (Rp)</label>
            <input
              type="number"
              value={formData.hargaBeli}
              onChange={(e) => setFormData({ ...formData, hargaBeli: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Harga beli per unit"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Jual (Rp)</label>
            <input
              type="number"
              value={formData.hargaJual}
              onChange={(e) => setFormData({ ...formData, hargaJual: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Harga jual per unit"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Kedaluwarsa</label>
            <input
              type="date"
              value={formData.tanggalExp}
              onChange={(e) => setFormData({ ...formData, tanggalExp: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition font-semibold">
            Simpan Detail Barang
          </button>
        </form>
      </div>
    </div>
  );
};

// 5. Stok Tersedia
const StokTersedia: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 1, code: 'BRG001', name: 'Indomie Goreng', price: 3500, buyPrice: 2800, category: 'Makanan', stock: 50, expiryDate: '2025-12-31', image: '🍜' },
    { id: 2, code: 'BRG002', name: 'Aqua 600ml', price: 4000, buyPrice: 3200, category: 'Minuman', stock: 100, expiryDate: '2025-11-30', image: '💧' },
    { id: 3, code: 'BRG003', name: 'Pulpen Standard', price: 2500, buyPrice: 1800, category: 'Alat Tulis', stock: 200, expiryDate: '-', image: '✏️' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Daftar Stok Tersedia</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center gap-2">
              <Search className="h-5 w-5" />
              Cari
            </button>
            <button className="px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-indigo-500 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Kode</th>
                <th className="py-3 px-4 text-left">Nama Barang</th>
                <th className="py-3 px-4 text-left">Kategori</th>
                <th className="py-3 px-4 text-left">Stok</th>
                <th className="py-3 px-4 text-left">Harga Jual</th>
                <th className="py-3 px-4 text-left">Expired</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50`}>
                  <td className="py-3 px-4 border-b">{product.code}</td>
                  <td className="py-3 px-4 border-b font-medium">{product.name}</td>
                  <td className="py-3 px-4 border-b">{product.category}</td>
                  <td className="py-3 px-4 border-b">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">{product.stock}</span>
                  </td>
                  <td className="py-3 px-4 border-b font-semibold text-blue-600">Rp {product.price.toLocaleString()}</td>
                  <td className="py-3 px-4 border-b text-gray-600">{product.expiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 6. Stok Habis
const StokHabis: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 7, code: 'BRG007', name: 'Keripik Singkong', price: 6000, buyPrice: 4500, category: 'Makanan', stock: 0, expiryDate: '2025-10-15', image: '🥔' },
    { id: 8, code: 'BRG008', name: 'Air Mineral 240ml', price: 3000, buyPrice: 2000, category: 'Minuman', stock: 0, expiryDate: '2025-09-30', image: '🚰' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Daftar Stok Habis</h1>
          <button 
            onClick={() => onNavigate('restok')}
            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 flex items-center gap-2"
          >
            <RefreshCw className="h-5 w-5" />
            Restok Sekarang
          </button>
        </div>
        <div className="bg-red-50 p-4 rounded-lg mb-6 border-l-4 border-red-500">
          <p className="text-red-800 font-medium">⚠️ Perhatian: Barang-barang berikut sudah habis dan memerlukan restok segera!</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-red-500 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Kode</th>
                <th className="py-3 px-4 text-left">Nama Barang</th>
                <th className="py-3 px-4 text-left">Kategori</th>
                <th className="py-3 px-4 text-left">Stok</th>
                <th className="py-3 px-4 text-left">Harga</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-red-50`}>
                  <td className="py-3 px-4 border-b">{product.code}</td>
                  <td className="py-3 px-4 border-b font-medium">{product.name}</td>
                  <td className="py-3 px-4 border-b">{product.category}</td>
                  <td className="py-3 px-4 border-b">
                    <span className="bg-red-200 text-red-800 px-3 py-1 rounded-full font-bold">{product.stock}</span>
                  </td>
                  <td className="py-3 px-4 border-b">Rp {product.price.toLocaleString()}</td>
                  <td className="py-3 px-4 border-b">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Restok</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 7. Riwayat Transaksi Admin
const RiwayatTransaksiAdmin: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const transactions: Transaction[] = [
    { 
      id: '#TRX001', 
      date: '2023-10-15 14:30', 
      customer: 'Ahmad Rizki', 
      total: 15000, 
      status: 'completed', 
      paymentMethod: 'cash',
      items: [{ name: 'Indomie Goreng', qty: 2, price: 3500 }]
    },
    { 
      id: '#TRX002', 
      date: '2023-10-15 15:45', 
      customer: 'Siti Nurhaliza', 
      total: 22000, 
      status: 'completed', 
      paymentMethod: 'qris',
      items: [{ name: 'Aqua 600ml', qty: 3, price: 4000 }]
    },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Transaksi Admin</h1>
        <div className="mb-6 flex gap-4">
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500">
            <option>Semua Metode</option>
            <option>Tunai</option>
            <option>QRIS</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-teal-500 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal & Waktu</th>
                <th className="py-3 px-4 text-left">Pelanggan</th>
                <th className="py-3 px-4 text-left">Total</th>
                <th className="py-3 px-4 text-left">Metode</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trx, index) => (
                <tr key={trx.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-teal-50`}>
                  <td className="py-3 px-4 border-b font-medium">{trx.id}</td>
                  <td className="py-3 px-4 border-b">{trx.date}</td>
                  <td className="py-3 px-4 border-b">{trx.customer}</td>
                  <td className="py-3 px-4 border-b font-semibold text-blue-600">Rp {trx.total.toLocaleString()}</td>
                  <td className="py-3 px-4 border-b">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      trx.paymentMethod === 'cash' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {trx.paymentMethod === 'cash' ? 'Tunai' : 'QRIS'}
                    </span>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Selesai</span>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 8. Cek Transaksi Pelanggan
const CekTransaksi: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [searchId, setSearchId] = useState('');

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cek Transaksi Pelanggan</h1>
        <div className="bg-yellow-50 p-6 rounded-lg mb-6 border-l-4 border-yellow-500">
          <p className="text-gray-700">Masukkan ID transaksi atau nama pelanggan untuk melihat detail transaksi.</p>
        </div>
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Cari ID Transaksi atau Nama Pelanggan"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
          />
          <button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition flex items-center gap-2">
            <Search className="h-5 w-5" />
            Cari
          </button>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Detail Transaksi</h3>
          {searchId ? (
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">ID Transaksi:</span>
                <span className="font-semibold">#TRX001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pelanggan:</span>
                <span className="font-semibold">Ahmad Rizki</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-semibold text-blue-600">Rp 15.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">Selesai</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Tidak ada transaksi yang dicari.</p>
          )}
        </div>
      </div>
    </div>
  );
};

// 9. Restok Barang
const RestokBarang: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ barang: '', jumlah: '', catatan: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Restok berhasil! Stok telah diperbarui.');
    setFormData({ barang: '', jumlah: '', catatan: '' });
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Restok & Update Status Barang</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Barang</label>
            <select
              value={formData.barang}
              onChange={(e) => setFormData({ ...formData, barang: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
              required
            >
              <option value="">Pilih Barang</option>
              <option value="BRG001">Indomie Goreng (BRG001) - Stok: 50</option>
              <option value="BRG007">Keripik Singkong (BRG007) - Stok: 0</option>
              <option value="BRG008">Air Mineral 240ml (BRG008) - Stok: 0</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Restok</label>
            <input
              type="number"
              value={formData.jumlah}
              onChange={(e) => setFormData({ ...formData, jumlah: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
              placeholder="Jumlah barang yang ditambahkan"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Catatan (Opsional)</label>
            <textarea
              value={formData.catatan}
              onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500"
              placeholder="Catatan tambahan tentang restok"
              rows={3}
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-lime-500 to-green-500 text-white py-3 rounded-lg hover:from-lime-600 hover:to-green-600 transition font-semibold flex items-center justify-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Tambah Stok
          </button>
        </form>
      </div>
    </div>
  );
};

// 10. Cek Pembayaran
const CekPembayaran: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const payments = [
    { id: '#TRX001', date: '2023-10-15', method: 'cash', amount: 15000, status: 'paid', customer: 'Ahmad Rizki' },
    { id: '#TRX002', date: '2023-10-14', method: 'qris', amount: 22000, status: 'pending', customer: 'Siti Nurhaliza' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cek Pembayaran (Cash / QRIS)</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-emerald-500 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal</th>
                <th className="py-3 px-4 text-left">Pelanggan</th>
                <th className="py-3 px-4 text-left">Metode</th>
                <th className="py-3 px-4 text-left">Jumlah</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-emerald-50`}>
                  <td className="py-3 px-4 border-b font-medium">{payment.id}</td>
                  <td className="py-3 px-4 border-b">{payment.date}</td>
                  <td className="py-3 px-4 border-b">{payment.customer}</td>
                  <td className="py-3 px-4 border-b">
                    <span className="flex items-center gap-2">
                      {payment.method === 'cash' ? <CreditCard className="h-4 w-4" /> : <QrCode className="h-4 w-4" />}
                      {payment.method === 'cash' ? 'Tunai' : 'QRIS'}
                    </span>
                  </td>
                  <td className="py-3 px-4 border-b font-semibold text-blue-600">Rp {payment.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 border-b">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'paid' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
                    }`}>
                      {payment.status === 'paid' ? 'Lunas' : 'Menunggu'}
                    </span>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <button className="text-blue-600 hover:text-blue-800 font-medium mr-2">Detail</button>
                    {payment.status === 'pending' && (
                      <button className="text-green-600 hover:text-green-800 font-medium">Konfirmasi</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 11. Konfirmasi Transaksi Selesai
const KonfirmasiSelesai: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const pendingTransactions = [
    { id: '#TRX003', date: '2023-10-15', customer: 'Budi Santoso', total: 18000, status: 'completed' },
    { id: '#TRX004', date: '2023-10-15', customer: 'Ani Wijaya', total: 25000, status: 'completed' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Konfirmasi Transaksi Selesai</h1>
        <div className="bg-green-50 p-6 rounded-lg mb-6 border-l-4 border-green-500">
          <p className="text-gray-700">Konfirmasikan transaksi yang telah selesai diproses dan diterima oleh pelanggan.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal</th>
                <th className="py-3 px-4 text-left">Pelanggan</th>
                <th className="py-3 px-4 text-left">Total</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pendingTransactions.map((trx, index) => (
                <tr key={trx.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-green-50`}>
                  <td className="py-3 px-4 border-b font-medium">{trx.id}</td>
                  <td className="py-3 px-4 border-b">{trx.date}</td>
                  <td className="py-3 px-4 border-b">{trx.customer}</td>
                  <td className="py-3 px-4 border-b font-semibold text-blue-600">Rp {trx.total.toLocaleString()}</td>
                  <td className="py-3 px-4 border-b">
                    <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Selesai</span>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <button className="text-green-600 hover:text-green-800 font-medium flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Tandai Selesai
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 12. Laporan Penjualan
const LaporanPenjualan: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Laporan Penjualan (Untung/Rugi)</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Total Transaksi</h3>
            <p className="text-4xl font-bold">120</p>
            <p className="text-sm opacity-80 mt-1">Bulan ini</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Total Pendapatan</h3>
            <p className="text-4xl font-bold">2.5M</p>
            <p className="text-sm opacity-80 mt-1">Bulan ini</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Total Pembelian</h3>
            <p className="text-4xl font-bold">1.8M</p>
            <p className="text-sm opacity-80 mt-1">Modal barang</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Keuntungan Bersih</h3>
            <p className="text-4xl font-bold">700K</p>
            <p className="text-sm opacity-80 mt-1">Profit margin: 28%</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
              Produk Terlaris
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Indomie Goreng</span>
                <span className="font-semibold text-blue-600">450 terjual</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Aqua 600ml</span>
                <span className="font-semibold text-blue-600">380 terjual</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Pulpen Standard</span>
                <span className="font-semibold text-blue-600">290 terjual</span>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-blue-600" />
              Penjualan per Kategori
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Makanan</span>
                <span className="font-semibold text-blue-600">Rp 1.2M</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Minuman</span>
                <span className="font-semibold text-blue-600">Rp 850K</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded">
                <span>Alat Tulis</span>
                <span className="font-semibold text-blue-600">Rp 450K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 13. Kelola Akun Admin
const KelolaAkun: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const admins = [
    { id: 1, name: 'Ryo Administra', email: 'ryo@koperasi.sch.id', phone: '08123456789', class: 'XII IPA 1', status: 'active' },
    { id: 2, name: 'Sari Admin', email: 'sari@koperasi.sch.id', phone: '08198765432', class: 'XII IPS 2', status: 'active' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Kelola Akun Admin</h1>
          <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Tambah Admin
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-purple-500 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Nama</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">No. HP</th>
                <th className="py-3 px-4 text-left">Kelas</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin, index) => (
                <tr key={admin.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-purple-50`}>
                  <td className="py-3 px-4 border-b">{admin.id}</td>
                  <td className="py-3 px-4 border-b font-medium">{admin.name}</td>
                  <td className="py-3 px-4 border-b">{admin.email}</td>
                  <td className="py-3 px-4 border-b">{admin.phone}</td>
                  <td className="py-3 px-4 border-b">{admin.class}</td>
                  <td className="py-3 px-4 border-b">
                    <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Aktif</span>
                  </td>
                  <td className="py-3 px-4 border-b">
                    <button className="text-blue-600 hover:text-blue-800 font-medium mr-2">
                      <Edit className="h-4 w-4 inline" /> Edit
                    </button>
                    <button className="text-red-600 hover:text-red-800 font-medium">
                      <Trash2 className="h-4 w-4 inline" /> Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 14. Notifikasi Admin
const NotifikasiAdmin: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const notifications = [
    { id: 1, type: 'purchase', title: 'Pembelian Baru', message: 'Transaksi #TRX005 oleh Ahmad Rizki senilai Rp 18.000', time: '5 menit lalu', read: false },
    { id: 2, type: 'stock', title: 'Stok Menipis', message: 'Keripik Singkong tersisa 3 unit', time: '15 menit lalu', read: false },
    { id: 3, type: 'payment', title: 'Pembayaran Dikonfirmasi', message: 'Pembayaran QRIS #TRX004 telah dikonfirmasi', time: '1 jam lalu', read: true },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Notifikasi Admin</h1>
          <button className="text-blue-600 hover:text-blue-800 font-medium">Tandai Semua Dibaca</button>
        </div>
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-5 rounded-lg border-l-4 ${
                notif.type === 'purchase' ? 'bg-blue-50 border-blue-500' :
                notif.type === 'stock' ? 'bg-yellow-50 border-yellow-500' :
                'bg-green-50 border-green-500'
              } ${!notif.read ? 'shadow-md' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    {notif.type === 'purchase' && <ShoppingCart className="h-5 w-5 text-blue-600" />}
                    {notif.type === 'stock' && <AlertCircle className="h-5 w-5 text-yellow-600" />}
                    {notif.type === 'payment' && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {notif.title}
                  </h3>
                  <p className="text-gray-600 mt-1">{notif.message}</p>
                  <p className="text-sm text-gray-500 mt-2">{notif.time}</p>
                </div>
                {!notif.read && (
                  <span className="bg-blue-500 w-3 h-3 rounded-full"></span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 15. Riwayat Aktivitas Admin
const RiwayatAktivitas: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const activities: Activity[] = [
    { id: '1', admin: 'Ryo Administra', action: 'Login ke sistem', timestamp: '2023-10-15 08:30:00' },
    { id: '2', admin: 'Ryo Administra', action: 'Menambahkan barang: Indomie Goreng', timestamp: '2023-10-15 09:15:00' },
    { id: '3', admin: 'Sari Admin', action: 'Melakukan restok: Aqua 600ml (+50 unit)', timestamp: '2023-10-15 10:20:00' },
    { id: '4', admin: 'Ryo Administra', action: 'Mengubah harga: Pulpen Standard (Rp 2.000 → Rp 2.500)', timestamp: '2023-10-15 11:45:00' },
    { id: '5', admin: 'Sari Admin', action: 'Menghapus barang: Kerupuk Bawang', timestamp: '2023-10-15 13:30:00' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Aktivitas Admin</h1>
        <div className="mb-6 flex gap-4">
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500">
            <option>Semua Admin</option>
            <option>Ryo Administra</option>
            <option>Sari Admin</option>
          </select>
        </div>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="bg-gray-50 p-5 rounded-lg border-l-4 border-gray-400 hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-800">{activity.admin}</span>
              </div>
              <p className="text-gray-700 ml-8">{activity.action}</p>
              <p className="text-sm text-gray-500 ml-8 mt-1">{activity.timestamp}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 16. Modifikasi Data Admin
const ModifikasiDataAdmin: React.FC<{ user: User | null; onNavigate: (page: string) => void }> = ({ user, onNavigate }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    class: user?.class || '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Data admin berhasil diperbarui!');
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Modifikasi Data Admin</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nomor HP</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              placeholder="08xxxxxxxxxx"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kelas & Jurusan</label>
            <input
              type="text"
              value={formData.class}
              onChange={(e) => setFormData({ ...formData, class: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              placeholder="Contoh: XII IPA 1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              placeholder="Kosongkan jika tidak ingin mengubah"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition font-semibold">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
};

// 17. Pengaturan Umum
const PengaturanUmum: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [settings, setSettings] = useState({
    storeName: 'Koperasi Sekolah',
    description: 'Koperasi sekolah untuk siswa dan staf',
    address: 'Jl. Pendidikan No. 1, Singosari',
    phone: '(0341) 123456',
    operatingHours: '07:00 - 15:00'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pengaturan berhasil disimpan!');
  };

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Pengaturan Umum Koperasi</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Koperasi</label>
            <input
              type="text"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
            <textarea
              value={settings.description}
              onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Jam Operasional</label>
            <input
              type="text"
              value={settings.operatingHours}
              onChange={(e) => setSettings({ ...settings, operatingHours: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition font-semibold">
            Simpan Pengaturan
          </button>
        </form>
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const renderPage = () => {
    if (!user) {
      return <LoginAdmin onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case 'home':
        return <AdminHome onNavigate={setCurrentPage} />;
      case 'denah':
        return <DenahKoperasi onNavigate={setCurrentPage} />;
      case 'input-barang':
        return <InputBarang onNavigate={setCurrentPage} />;
      case 'cetak-stok':
        return <CetakStok onNavigate={setCurrentPage} />;
      case 'input-detail':
        return <InputDetail onNavigate={setCurrentPage} />;
      case 'stok-tersedia':
        return <StokTersedia onNavigate={setCurrentPage} />;
      case 'stok-habis':
        return <StokHabis onNavigate={setCurrentPage} />;
      case 'riwayat-transaksi':
        return <RiwayatTransaksiAdmin onNavigate={setCurrentPage} />;
      case 'cek-transaksi':
        return <CekTransaksi onNavigate={setCurrentPage} />;
      case 'restok':
        return <RestokBarang onNavigate={setCurrentPage} />;
      case 'cek-pembayaran':
        return <CekPembayaran onNavigate={setCurrentPage} />;
      case 'konfirmasi':
        return <KonfirmasiSelesai onNavigate={setCurrentPage} />;
      case 'laporan':
        return <LaporanPenjualan onNavigate={setCurrentPage} />;
      case 'kelola-akun':
        return <KelolaAkun onNavigate={setCurrentPage} />;
      case 'notifications':
        return <NotifikasiAdmin onNavigate={setCurrentPage} />;
      case 'riwayat-aktivitas':
        return <RiwayatAktivitas onNavigate={setCurrentPage} />;
      case 'modifikasi-data':
        return <ModifikasiDataAdmin user={user} onNavigate={setCurrentPage} />;
      case 'settings':
        return <PengaturanUmum onNavigate={setCurrentPage} />;
      default:
        return <AdminHome onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
    </div>
  );
};

export default App;