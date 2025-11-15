"use client"
import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Package, TrendingUp, Bell, Settings, Search, Filter, LogOut, Home, FileText, BarChart3, Users, ClipboardList, CheckCircle, DollarSign, Moon, Sun, Monitor, Eye, Plus, Printer, RefreshCw, CreditCard, QrCode, Star, Lock, Clock, Edit, Trash2, X, Check, AlertCircle, ArrowLeft, ShoppingBag, Receipt } from 'lucide-react';

// Define TypeScript interfaces
interface User {
  name: string;
  role: 'admin' | 'user';
  id: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
}

interface FormData {
  kode: string;
  nama: string;
  kategori: string;
}

interface MenuItem {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  label: string;
  page: string;
  color: string;
}

// Komponen Layout
const Layout: React.FC<{ 
  children: React.ReactNode; 
  user: User | null; 
  onLogout: () => void 
}> = ({ children, user, onLogout }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-cyan-50'} transition-colors duration-300`} 
         style={{ fontSize: fontSize === 'small' ? '14px' : fontSize === 'large' ? '18px' : '16px' }}>
      {children}
    </div>
  );
};

// Komponen Navbar
const Navbar: React.FC<{ 
  user: User | null; 
  onLogout: () => void; 
  onNavigate: (page: string) => void 
}> = ({ user, onLogout, onNavigate }) => {
  return (
    <nav className="bg-gradient-to-r from-blue-400 to-cyan-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <ShoppingCart className="h-8 w-8 text-white mr-3" />
            <span className="text-2xl font-bold text-white">Koperasi Sekolah</span>
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <button onClick={() => onNavigate(user.role === 'admin' ? 'admin-home' : 'catalog')} 
                        className="text-white hover:bg-blue-500 px-3 py-2 rounded-md transition">
                  <Home className="h-5 w-5" />
                </button>
                {user.role === 'admin' && (
                  <button onClick={() => onNavigate('notifications')} 
                          className="text-white hover:bg-blue-500 px-3 py-2 rounded-md transition relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-0 right-0 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
                  </button>
                )}
                <button onClick={() => onNavigate('settings')} 
                        className="text-white hover:bg-blue-500 px-3 py-2 rounded-md transition">
                  <Settings className="h-5 w-5" />
                </button>
                <span className="text-white font-medium">{user.name}</span>
                <button onClick={onLogout} 
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition flex items-center">
                  <LogOut className="h-4 w-4 mr-2" />
                  Keluar
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

// 1. Halaman Login Admin - Ryo
const LoginAdmin: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (username && password) {
      onLogin({ name: username, role: 'admin', id: '1' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Login Admin</h2>
          <p className="text-gray-600 mt-2">Masuk ke dashboard admin</p>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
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
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              placeholder="Masukkan password"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-3 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition font-semibold shadow-lg"
          >
            Masuk
          </button>
        </div>
      </div>
    </div>
  );
};

// 13. Halaman Beranda Admin - Putra dan Raffi
const AdminHome: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const menuItems: MenuItem[] = [
    { icon: Package, label: 'Lihat Denah', page: 'denah', color: 'from-blue-400 to-cyan-400' },
    { icon: Plus, label: 'Input Barang', page: 'input-barang', color: 'from-green-400 to-emerald-400' },
    { icon: Printer, label: 'Cetak Stok', page: 'cetak-stok', color: 'from-purple-400 to-pink-400' },
    { icon: Edit, label: 'Input Detail', page: 'input-detail', color: 'from-orange-400 to-red-400' },
    { icon: ClipboardList, label: 'Stok Tersedia', page: 'stok-tersedia', color: 'from-indigo-400 to-blue-400' },
    { icon: AlertCircle, label: 'Stok Habis', page: 'stok-habis', color: 'from-red-400 to-pink-400' },
    { icon: FileText, label: 'Riwayat Transaksi', page: 'riwayat-admin', color: 'from-teal-400 to-cyan-400' },
    { icon: Eye, label: 'Cek Transaksi', page: 'cek-transaksi', color: 'from-yellow-400 to-orange-400' },
    { icon: RefreshCw, label: 'Restok Barang', page: 'restok', color: 'from-lime-400 to-green-400' },
    { icon: DollarSign, label: 'Cek Pembayaran', page: 'cek-pembayaran', color: 'from-emerald-400 to-teal-400' },
    { icon: CheckCircle, label: 'Konfirmasi Selesai', page: 'konfirmasi', color: 'from-green-500 to-emerald-500' },
    { icon: BarChart3, label: 'Laporan Penjualan', page: 'laporan', color: 'from-blue-500 to-indigo-500' },
    { icon: Users, label: 'Kelola Akun', page: 'kelola-akun', color: 'from-purple-500 to-pink-500' },
    { icon: Clock, label: 'Riwayat Aktivitas', page: 'riwayat-aktivitas', color: 'from-gray-400 to-gray-600' },
    { icon: Edit, label: 'Modifikasi Data', page: 'modifikasi-admin', color: 'from-cyan-400 to-blue-500' },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard Admin</h1>
          <p className="text-gray-600">Kelola koperasi sekolah dengan mudah</p>
        </div>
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

// 2. Halaman Lihat Denah Koperasi - Salsa
const DenahKoperasi: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Denah Koperasi</h1>
        <div className="border-4 border-blue-300 rounded-xl p-8 bg-blue-50">
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="col-span-2 bg-cyan-300 p-6 rounded-lg text-center font-bold">Rak Makanan</div>
            <div className="col-span-2 bg-green-300 p-6 rounded-lg text-center font-bold">Rak Minuman</div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-yellow-300 p-6 rounded-lg text-center font-bold">Rak Alat Tulis</div>
            <div className="bg-orange-300 p-6 rounded-lg text-center font-bold">Kasir</div>
            <div className="bg-purple-300 p-6 rounded-lg text-center font-bold">Pintu Masuk</div>
          </div>
          <div className="bg-red-300 p-6 rounded-lg text-center font-bold">Area Tunggu</div>
        </div>
      </div>
    </div>
  );
};

// 3. Halaman Input Data Barang - Syelsi
const InputBarang: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<FormData>({ kode: '', nama: '', kategori: '' });

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Input Data Barang</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kode Barang</label>
            <input
              type="text"
              value={formData.kode}
              onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Contoh: BRG001"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Barang</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Contoh: Pulpen Biru"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select
              value={formData.kategori}
              onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Pilih Kategori</option>
              <option value="makanan">Makanan</option>
              <option value="minuman">Minuman</option>
              <option value="alat-tulis">Alat Tulis</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-3 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition font-semibold">
            Simpan Barang
          </button>
        </form>
      </div>
    </div>
  );
};

// 4. Halaman Cetak Stok - Belum Dibuat
const CetakStok: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cetak Stok Barang</h1>
        <div className="bg-gray-100 p-6 rounded-lg mb-6">
          <p className="text-gray-700">Fitur ini memungkinkan admin untuk mencetak laporan stok barang secara keseluruhan atau berdasarkan kategori.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            Cetak Semua Stok
          </button>
          <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
            Cetak Berdasarkan Kategori
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Halaman Input Detail Barang - Belum Dibuat
const InputDetail: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Input Detail Barang</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kode Barang</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400">
              <option value="">Pilih Barang</option>
              <option value="BRG001">Indomie Goreng (BRG001)</option>
              <option value="BRG002">Aqua 600ml (BRG002)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stok Awal</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Jumlah stok awal"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Beli</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Harga beli per unit"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Jual</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Harga jual per unit"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-3 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition font-semibold">
            Simpan Detail
          </button>
        </form>
      </div>
    </div>
  );
};

// 6. Halaman Stok Tersedia - Belum Dibuat
const StokTersedia: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 1, name: 'Indomie Goreng', price: 3500, category: 'Makanan', stock: 50, image: '🍜' },
    { id: 2, name: 'Aqua 600ml', price: 4000, category: 'Minuman', stock: 100, image: '💧' },
    { id: 3, name: 'Pulpen Standard', price: 2500, category: 'Alat Tulis', stock: 200, image: '✏️' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Daftar Stok Tersedia</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-blue-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">No</th>
                <th className="py-3 px-4 text-left">Nama Barang</th>
                <th className="py-3 px-4 text-left">Kategori</th>
                <th className="py-3 px-4 text-left">Stok</th>
                <th className="py-3 px-4 text-left">Harga</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                  <td className="py-3 px-4 border-b">{index + 1}</td>
                  <td className="py-3 px-4 border-b">{product.name}</td>
                  <td className="py-3 px-4 border-b">{product.category}</td>
                  <td className="py-3 px-4 border-b">{product.stock}</td>
                  <td className="py-3 px-4 border-b">Rp {product.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 7. Halaman Stok Habis - Belum Dibuat
const StokHabis: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 7, name: 'Keripik Singkong', price: 6000, category: 'Makanan', stock: 0, image: '🥔' },
    { id: 8, name: 'Air Mineral', price: 3000, category: 'Minuman', stock: 0, image: '🚰' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Daftar Stok Habis</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-red-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">No</th>
                <th className="py-3 px-4 text-left">Nama Barang</th>
                <th className="py-3 px-4 text-left">Kategori</th>
                <th className="py-3 px-4 text-left">Stok</th>
                <th className="py-3 px-4 text-left">Harga</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product.id} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                  <td className="py-3 px-4 border-b">{index + 1}</td>
                  <td className="py-3 px-4 border-b">{product.name}</td>
                  <td className="py-3 px-4 border-b">{product.category}</td>
                  <td className="py-3 px-4 border-b text-red-500 font-bold">{product.stock}</td>
                  <td className="py-3 px-4 border-b">Rp {product.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 8. Halaman Riwayat Transaksi Admin - Belum Dibuat
const RiwayatTransaksiAdmin: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Transaksi</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-teal-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal</th>
                <th className="py-3 px-4 text-left">Pelanggan</th>
                <th className="py-3 px-4 text-left">Total</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-50">
                <td className="py-3 px-4 border-b">#TRX001</td>
                <td className="py-3 px-4 border-b">2023-10-15</td>
                <td className="py-3 px-4 border-b">Ahmad</td>
                <td className="py-3 px-4 border-b">Rp 15,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-green-200 text-green-800 px-2 py-1 rounded">Selesai</span></td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 border-b">#TRX002</td>
                <td className="py-3 px-4 border-b">2023-10-14</td>
                <td className="py-3 px-4 border-b">Siti</td>
                <td className="py-3 px-4 border-b">Rp 22,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Proses</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 9. Halaman Cek Transaksi - Belum Dibuat
const CekTransaksi: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cek Transaksi</h1>
        <div className="bg-yellow-100 p-6 rounded-lg mb-6">
          <p className="text-gray-700">Fitur ini memungkinkan admin untuk melihat detail transaksi berdasarkan ID atau pelanggan.</p>
        </div>
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Cari ID Transaksi"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400"
          />
          <button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Cari
          </button>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Detail Transaksi</h3>
          <p className="text-gray-700">Tidak ada transaksi yang ditemukan.</p>
        </div>
      </div>
    </div>
  );
};

// 10. Halaman Restok Barang - Belum Dibuat
const RestokBarang: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Restok Barang</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Barang</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-400">
              <option value="">Pilih Barang</option>
              <option value="BRG001">Indomie Goreng (BRG001)</option>
              <option value="BRG002">Aqua 600ml (BRG002)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Restok</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-400"
              placeholder="Jumlah barang yang ditambahkan"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Catatan (Opsional)</label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-400"
              placeholder="Catatan tambahan"
              rows={3}
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-lime-400 to-green-400 text-white py-3 rounded-lg hover:from-lime-500 hover:to-green-500 transition font-semibold">
            Tambah Stok
          </button>
        </form>
      </div>
    </div>
  );
};

// 11. Halaman Cek Pembayaran - Belum Dibuat
const CekPembayaran: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Cek Pembayaran</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-emerald-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal</th>
                <th className="py-3 px-4 text-left">Metode</th>
                <th className="py-3 px-4 text-left">Jumlah</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-50">
                <td className="py-3 px-4 border-b">#TRX001</td>
                <td className="py-3 px-4 border-b">2023-10-15</td>
                <td className="py-3 px-4 border-b">Tunai</td>
                <td className="py-3 px-4 border-b">Rp 15,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-green-200 text-green-800 px-2 py-1 rounded">Lunas</span></td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700 mr-2">Detail</button>
                  <button className="text-green-500 hover:text-green-700">Konfirmasi</button>
                </td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 border-b">#TRX002</td>
                <td className="py-3 px-4 border-b">2023-10-14</td>
                <td className="py-3 px-4 border-b">QRIS</td>
                <td className="py-3 px-4 border-b">Rp 22,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Menunggu</span></td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700 mr-2">Detail</button>
                  <button className="text-green-500 hover:text-green-700">Konfirmasi</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 12. Halaman Konfirmasi Selesai - Belum Dibuat
const KonfirmasiSelesai: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Konfirmasi Transaksi Selesai</h1>
        <div className="bg-green-100 p-6 rounded-lg mb-6">
          <p className="text-gray-700">Konfirmasikan transaksi yang telah selesai diproses dan diterima oleh pelanggan.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-green-500 text-white">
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
              <tr className="bg-gray-50">
                <td className="py-3 px-4 border-b">#TRX001</td>
                <td className="py-3 px-4 border-b">2023-10-15</td>
                <td className="py-3 px-4 border-b">Ahmad</td>
                <td className="py-3 px-4 border-b">Rp 15,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-green-200 text-green-800 px-2 py-1 rounded">Selesai</span></td>
                <td className="py-3 px-4 border-b">
                  <button className="text-green-500 hover:text-green-700 font-medium">Tandai Selesai</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 14. Halaman Laporan Penjualan - Belum Dibuat
const LaporanPenjualan: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Laporan Penjualan</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-500 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold">Total Transaksi</h3>
            <p className="text-3xl font-bold">120</p>
          </div>
          <div className="bg-indigo-500 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold">Total Pendapatan</h3>
            <p className="text-3xl font-bold">Rp 2.500.000</p>
          </div>
          <div className="bg-purple-500 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold">Produk Terlaris</h3>
            <p className="text-3xl font-bold">Indomie</p>
          </div>
        </div>
        <div className="bg-gray-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Grafik Penjualan</h3>
          <p className="text-gray-700">Grafik akan ditampilkan di sini.</p>
        </div>
      </div>
    </div>
  );
};

// 15. Halaman Kelola Akun - Belum Dibuat
const KelolaAkun: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Kelola Akun Pengguna</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-purple-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Nama</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Peran</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-50">
                <td className="py-3 px-4 border-b">1</td>
                <td className="py-3 px-4 border-b">Ahmad</td>
                <td className="py-3 px-4 border-b">ahmad@example.com</td>
                <td className="py-3 px-4 border-b">user</td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700 mr-2">Edit</button>
                  <button className="text-red-500 hover:text-red-700">Hapus</button>
                </td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 border-b">2</td>
                <td className="py-3 px-4 border-b">Siti</td>
                <td className="py-3 px-4 border-b">siti@example.com</td>
                <td className="py-3 px-4 border-b">user</td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700 mr-2">Edit</button>
                  <button className="text-red-500 hover:text-red-700">Hapus</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 16. Halaman Riwayat Aktivitas - Belum Dibuat
const RiwayatAktivitas: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Aktivitas</h1>
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="font-medium">Admin (Ryo) - Login</p>
            <p className="text-sm text-gray-600">2023-10-15 08:30:00</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="font-medium">Admin (Ryo) - Menambahkan barang Indomie Goreng</p>
            <p className="text-sm text-gray-600">2023-10-15 09:15:00</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="font-medium">Admin (Ryo) - Melakukan restok terhadap barang Aqua 600ml</p>
            <p className="text-sm text-gray-600">2023-10-14 14:20:00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 17. Halaman Modifikasi Data Admin - Belum Dibuat
const ModifikasiDataAdmin: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Modifikasi Data Admin</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Admin</label>
            <input
              type="text"
              defaultValue="Ryo"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              defaultValue="ryo@admin.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400"
              placeholder="Kosongkan jika tidak ingin mengubah"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition font-semibold">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
};

// 18. Halaman Masuk Pengguna - Navisa
const LoginUser: React.FC<{ 
  onLogin: (user: User) => void; 
  onNavigate: (page: string) => void 
}> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ name: email.split('@')[0], role: 'user', id: '2' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-cyan-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Masuk Pengguna</h2>
          <p className="text-gray-600 mt-2">Belanja di koperasi sekolah</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
              placeholder="nama@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
              placeholder="Masukkan password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition font-semibold shadow-lg"
          >
            Masuk
          </button>
          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              Belum punya akun? Daftar di sini
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 19. Halaman Register Pengguna - Belum Dibuat
const RegisterUser: React.FC<{ 
  onLogin: (user: User) => void; 
  onNavigate: (page: string) => void 
}> = ({ onLogin, onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi registrasi sukses
    onLogin({ name: formData.name, role: 'user', id: '3' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-green-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Daftar Pengguna</h2>
          <p className="text-gray-600 mt-2">Buat akun untuk belanja</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
              placeholder="Nama Anda"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
              placeholder="nama@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400"
              placeholder="Buat password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-400 to-emerald-400 text-white py-3 rounded-lg hover:from-green-500 hover:to-emerald-500 transition font-semibold shadow-lg"
          >
            Daftar
          </button>
          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('login-user')}
              className="text-cyan-500 hover:text-cyan-600 font-medium"
            >
              Sudah punya akun? Masuk di sini
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 20. Halaman Katalog Produk - Naurah
const KatalogProduk: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 1, name: 'Indomie Goreng', price: 3500, category: 'Makanan', stock: 50, image: '🍜' },
    { id: 2, name: 'Aqua 600ml', price: 4000, category: 'Minuman', stock: 100, image: '💧' },
    { id: 3, name: 'Pulpen Standard', price: 2500, category: 'Alat Tulis', stock: 200, image: '✏️' },
    { id: 4, name: 'Chitato', price: 8000, category: 'Makanan', stock: 30, image: '🥔' },
    { id: 5, name: 'Teh Pucuk', price: 5000, category: 'Minuman', stock: 75, image: '🍵' },
    { id: 6, name: 'Buku Tulis', price: 7000, category: 'Alat Tulis', stock: 40, image: '📓' },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Katalog Produk</h1>
          <div className="flex gap-4 mb-4">
            <button onClick={() => onNavigate('search')} className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
              <Search className="h-5 w-5" />
              Cari Barang
            </button>
            <button onClick={() => onNavigate('filter')} className="flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-600 rounded-lg hover:bg-cyan-200">
              <Filter className="h-5 w-5" />
              Filter Harga
            </button>
          </div>
          <div className="flex gap-3">
            <button onClick={() => onNavigate('kategori-makanan')} className="px-4 py-2 bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-lg hover:shadow-lg transition">
              Makanan
            </button>
            <button onClick={() => onNavigate('kategori-alat-tulis')} className="px-4 py-2 bg-gradient-to-r from-blue-400 to-indigo-400 text-white rounded-lg hover:shadow-lg transition">
              Alat Tulis
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6">
              <div className="text-6xl text-center mb-4">{product.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-blue-500 mb-2">Rp {product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>
              <button onClick={() => onNavigate('pilih-item')} className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-2 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
                Pilih Item
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 21. Halaman Pilih Item - Belum Dibuat
const PilihItem: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Detail Barang</h1>
        <div className="flex gap-8">
          <div className="text-6xl">🍜</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Indomie Goreng</h2>
            <p className="text-gray-600 mb-2">Makanan</p>
            <p className="text-3xl font-bold text-blue-500 mb-4">Rp 3.500</p>
            <p className="text-gray-700 mb-6">Stok Tersedia: 50</p>
            <div className="flex items-center gap-4">
              <label className="text-gray-700">Jumlah:</label>
              <input
                type="number"
                min="1"
                max="50"
                defaultValue="1"
                className="w-20 px-3 py-2 border border-gray-300 rounded-lg"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
                Tambah ke Keranjang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 22. Halaman Keranjang Belanja - Belum Dibuat
const KeranjangBelanja: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Keranjang Belanja</h1>
        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🍜</div>
              <div>
                <h3 className="font-semibold">Indomie Goreng</h3>
                <p className="text-gray-600">Jumlah: 2</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold">Rp 7.000</span>
              <button className="text-red-500 hover:text-red-700">Hapus</button>
            </div>
          </div>
          <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center gap-4">
              <div className="text-4xl">✏️</div>
              <div>
                <h3 className="font-semibold">Pulpen Standard</h3>
                <p className="text-gray-600">Jumlah: 1</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold">Rp 2.500</span>
              <button className="text-red-500 hover:text-red-700">Hapus</button>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center text-xl font-bold border-t pt-4">
          <span>Total:</span>
          <span className="text-blue-500">Rp 9.500</span>
        </div>
        <button 
          onClick={() => onNavigate('checkout')}
          className="w-full mt-6 bg-gradient-to-r from-green-400 to-emerald-400 text-white py-3 rounded-lg hover:from-green-500 hover:to-emerald-500 transition font-semibold"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

// 23. Halaman Checkout - Belum Dibuat
const Checkout: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('keranjang')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Checkout</h1>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span>Indomie Goreng x2</span>
              <span>Rp 7.000</span>
            </div>
            <div className="flex justify-between">
              <span>Pulpen Standard x1</span>
              <span>Rp 2.500</span>
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-blue-500">Rp 9.500</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Metode Pembayaran</h2>
          <div className="space-y-4">
            <div className="p-4 border-2 border-blue-300 rounded-lg bg-blue-50">
              <h3 className="font-semibold text-blue-700">Tunai</h3>
              <p className="text-gray-600">Bayar langsung di kasir</p>
            </div>
            <div className="p-4 border border-gray-300 rounded-lg hover:border-cyan-400">
              <h3 className="font-semibold text-gray-800">QRIS</h3>
              <p className="text-gray-600">Scan QR untuk pembayaran</p>
              <div className="mt-2 bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 mx-auto" />
            </div>
            <button 
              onClick={() => onNavigate('konfirmasi-pembayaran')}
              className="w-full mt-6 bg-gradient-to-r from-green-400 to-emerald-400 text-white py-3 rounded-lg hover:from-green-500 hover:to-emerald-500 transition font-semibold"
            >
              Konfirmasi Pembayaran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 24. Halaman Konfirmasi Pembayaran - Belum Dibuat
const KonfirmasiPembayaran: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Pembayaran Berhasil!</h1>
        <p className="text-gray-600 mb-8">
          Transaksi Anda telah berhasil diproses. Terima kasih telah berbelanja di Koperasi Sekolah.
        </p>
        <button
          onClick={() => onNavigate('catalog')}
          className="w-full bg-gradient-to-r from-green-400 to-emerald-400 text-white py-3 rounded-lg hover:from-green-500 hover:to-emerald-500 transition font-semibold shadow-lg"
        >
          Belanja Lagi
        </button>
      </div>
    </div>
  );
};

// 25. Halaman Profil Pengguna - Belum Dibuat
const ProfilPengguna: React.FC<{ 
  user: User | null; 
  onNavigate: (page: string) => void 
}> = ({ user, onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Profil Saya</h1>
        <div className="flex items-center gap-6 mb-8">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
          <div>
            <h2 className="text-xl font-semibold">{user?.name}</h2>
            <p className="text-gray-600">{user?.role}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <p className="p-2 bg-gray-100 rounded-lg">{user?.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <p className="p-2 bg-gray-100 rounded-lg">{user?.id}@example.com</p>
          </div>
          <button className="w-full mt-4 bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-2 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
            Edit Profil
          </button>
        </div>
      </div>
    </div>
  );
};

// 26. Halaman Riwayat Transaksi Pengguna - Belum Dibuat
const RiwayatTransaksiPengguna: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('profil')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Transaksi Saya</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-teal-400 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID Transaksi</th>
                <th className="py-3 px-4 text-left">Tanggal</th>
                <th className="py-3 px-4 text-left">Total</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-50">
                <td className="py-3 px-4 border-b">#TRX001</td>
                <td className="py-3 px-4 border-b">2023-10-15</td>
                <td className="py-3 px-4 border-b">Rp 15,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-green-200 text-green-800 px-2 py-1 rounded">Selesai</span></td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700">Detail</button>
                </td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 border-b">#TRX002</td>
                <td className="py-3 px-4 border-b">2023-10-14</td>
                <td className="py-3 px-4 border-b">Rp 22,000</td>
                <td className="py-3 px-4 border-b"><span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Proses</span></td>
                <td className="py-3 px-4 border-b">
                  <button className="text-blue-500 hover:text-blue-700">Detail</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 27. Halaman Pencarian Barang - Belum Dibuat
const PencarianBarang: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const products: Product[] = [
    { id: 1, name: 'Indomie Goreng', price: 3500, category: 'Makanan', stock: 50, image: '🍜' },
    { id: 2, name: 'Aqua 600ml', price: 4000, category: 'Minuman', stock: 100, image: '💧' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Cari Barang</h1>
          <div className="flex gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama barang..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
              Cari
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6">
              <div className="text-6xl text-center mb-4">{product.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-blue-500 mb-2">Rp {product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>
              <button onClick={() => onNavigate('pilih-item')} className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-2 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
                Pilih Item
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 28. Halaman Filter Harga - Belum Dibuat
const FilterHarga: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Filter Harga</h1>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Minimum</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400"
              placeholder="Rp 0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Harga Maksimum</label>
            <input
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400"
              placeholder="Rp 100.000"
            />
          </div>
          <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-400 text-white py-3 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition font-semibold">
            Terapkan Filter
          </button>
        </div>
      </div>
    </div>
  );
};

// 29. Halaman Kategori Makanan - Belum Dibuat
const KategoriMakanan: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 1, name: 'Indomie Goreng', price: 3500, category: 'Makanan', stock: 50, image: '🍜' },
    { id: 4, name: 'Chitato', price: 8000, category: 'Makanan', stock: 30, image: '🥔' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Kategori: Makanan</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6">
              <div className="text-6xl text-center mb-4">{product.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-blue-500 mb-2">Rp {product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>
              <button onClick={() => onNavigate('pilih-item')} className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-2 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
                Pilih Item
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 30. Halaman Kategori Alat Tulis - Belum Dibuat
const KategoriAlatTulis: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const products: Product[] = [
    { id: 3, name: 'Pulpen Standard', price: 2500, category: 'Alat Tulis', stock: 200, image: '✏️' },
    { id: 6, name: 'Buku Tulis', price: 7000, category: 'Alat Tulis', stock: 40, image: '📓' },
  ];

  return (
    <div className="p-6">
      <button onClick={() => onNavigate('catalog')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Kategori: Alat Tulis</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6">
              <div className="text-6xl text-center mb-4">{product.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-blue-500 mb-2">Rp {product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>
              <button onClick={() => onNavigate('pilih-item')} className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-2 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition">
                Pilih Item
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 31. Halaman Notifikasi Admin - Belum Dibuat
const NotifikasiAdmin: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Notifikasi</h1>
        <div className="space-y-4">
          <div className="bg-yellow-100 p-4 rounded-lg border-l-4 border-yellow-500">
            <h3 className="font-semibold">Stok Habis</h3>
            <p>Barang "Keripik Singkong" telah habis.</p>
          </div>
          <div className="bg-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
            <h3 className="font-semibold">Transaksi Baru</h3>
            <p>Transaksi #TRX003 telah dibuat oleh pelanggan Siti.</p>
          </div>
          <div className="bg-green-100 p-4 rounded-lg border-l-4 border-green-500">
            <h3 className="font-semibold">Pembayaran Dikonfirmasi</h3>
            <p>Pembayaran untuk transaksi #TRX002 telah dikonfirmasi.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 32. Halaman Pengaturan Umum - Belum Dibuat
const PengaturanUmum: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="p-6">
      <button onClick={() => onNavigate('admin-home')} className="mb-4 flex items-center text-blue-500 hover:text-blue-600">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Kembali
      </button>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Pengaturan Umum</h1>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Toko</label>
            <input
              type="text"
              defaultValue="Koperasi Sekolah"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi Toko</label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              rows={3}
              defaultValue="Koperasi sekolah untuk siswa dan staf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
              defaultValue="Jl. Pendidikan No. 1, Singosari"
            />
          </div>
          <button className="w-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white py-3 rounded-lg hover:from-blue-500 hover:to-cyan-500 transition font-semibold">
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('login-admin');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage(userData.role === 'admin' ? 'admin-home' : 'catalog');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login-admin');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login-admin':
        return <LoginAdmin onLogin={handleLogin} />;
      case 'login-user':
        return <LoginUser onLogin={handleLogin} onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterUser onLogin={handleLogin} onNavigate={setCurrentPage} />;
      case 'admin-home':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <AdminHome onNavigate={setCurrentPage} />
          </>
        );
      case 'denah':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <DenahKoperasi onNavigate={setCurrentPage} />
          </>
        );
      case 'input-barang':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <InputBarang onNavigate={setCurrentPage} />
          </>
        );
      case 'cetak-stok':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <CetakStok onNavigate={setCurrentPage} />
          </>
        );
      case 'input-detail':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <InputDetail onNavigate={setCurrentPage} />
          </>
        );
      case 'stok-tersedia':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <StokTersedia onNavigate={setCurrentPage} />
          </>
        );
      case 'stok-habis':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <StokHabis onNavigate={setCurrentPage} />
          </>
        );
      case 'riwayat-admin':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <RiwayatTransaksiAdmin onNavigate={setCurrentPage} />
          </>
        );
      case 'cek-transaksi':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <CekTransaksi onNavigate={setCurrentPage} />
          </>
        );
      case 'restok':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <RestokBarang onNavigate={setCurrentPage} />
          </>
        );
      case 'cek-pembayaran':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <CekPembayaran onNavigate={setCurrentPage} />
          </>
        );
      case 'konfirmasi':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KonfirmasiSelesai onNavigate={setCurrentPage} />
          </>
        );
      case 'laporan':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <LaporanPenjualan onNavigate={setCurrentPage} />
          </>
        );
      case 'kelola-akun':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KelolaAkun onNavigate={setCurrentPage} />
          </>
        );
      case 'riwayat-aktivitas':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <RiwayatAktivitas onNavigate={setCurrentPage} />
          </>
        );
      case 'modifikasi-admin':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <ModifikasiDataAdmin onNavigate={setCurrentPage} />
          </>
        );
      case 'catalog':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KatalogProduk onNavigate={setCurrentPage} />
          </>
        );
      case 'pilih-item':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <PilihItem onNavigate={setCurrentPage} />
          </>
        );
      case 'keranjang':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KeranjangBelanja onNavigate={setCurrentPage} />
          </>
        );
      case 'checkout':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <Checkout onNavigate={setCurrentPage} />
          </>
        );
      case 'konfirmasi-pembayaran':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KonfirmasiPembayaran onNavigate={setCurrentPage} />
          </>
        );
      case 'profil':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <ProfilPengguna user={user} onNavigate={setCurrentPage} />
          </>
        );
      case 'riwayat-user':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <RiwayatTransaksiPengguna onNavigate={setCurrentPage} />
          </>
        );
      case 'search':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <PencarianBarang onNavigate={setCurrentPage} />
          </>
        );
      case 'filter':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <FilterHarga onNavigate={setCurrentPage} />
          </>
        );
      case 'kategori-makanan':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KategoriMakanan onNavigate={setCurrentPage} />
          </>
        );
      case 'kategori-alat-tulis':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <KategoriAlatTulis onNavigate={setCurrentPage} />
          </>
        );
      case 'notifications':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <NotifikasiAdmin onNavigate={setCurrentPage} />
          </>
        );
      case 'settings':
        return (
          <>
            <Navbar user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
            <PengaturanUmum onNavigate={setCurrentPage} />
          </>
        );
      default:
        return <LoginAdmin onLogin={handleLogin} />;
    }
  };

  return (
    <Layout user={user} onLogout={handleLogout}>
      {renderPage()}
    </Layout>
  );
};

export default App;