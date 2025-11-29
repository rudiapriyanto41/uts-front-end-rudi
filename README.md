# Expense Tracker

Aplikasi **Expense Tracker** sederhana yang dibangun menggunakan **React.js** dengan Functional Components. Aplikasi ini memungkinkan pengguna untuk melacak pemasukan dan pengeluaran mereka dengan mudah.

## 📋 Fitur Utama

- ✅ **Set Initial Balance** - Atur saldo awal Anda
- ✅ **Tambah Transaksi** - Catat pemasukan atau pengeluaran
- ✅ **Hapus Transaksi** - Hapus transaksi yang tidak diperlukan
- ✅ **Kalkulasi Otomatis** - Hitung total saldo, pemasukan, dan pengeluaran secara real-time
- ✅ **Format Mata Uang Indonesia** - Tampilan format Rupiah (Rp. 30.000)
- ✅ **Responsive Design** - Tampilan optimal di desktop dan mobile

## 🛠️ Teknologi yang Digunakan

- **React.js** - Library JavaScript untuk membangun UI
- **Vite** - Build tool yang cepat dan modern
- **CSS3** - Styling dengan Flexbox dan Media Queries
- **useState Hook** - State management

## 📸 Screenshot

### Tampilan dengan Transaksi
![Demo Complete](demo_complete.png)

### Tampilan dengan Income
![Demo with Income](demo_with_income.png)

## 🎥 Video Demo

![Video Demo](demo_video.webp)

## 🚀 Cara Menjalankan Aplikasi

### Prerequisites
- Node.js (v14 atau lebih tinggi)
- npm atau yarn

### Instalasi

1. Clone repository ini
```bash
git clone <repository-url>
cd uts-rudi-itts
```

2. Install dependencies
```bash
npm install
```

3. Jalankan aplikasi
```bash
npm run dev
```

4. Buka browser dan akses `http://localhost:5173`

## 📂 Struktur Komponen

```
src/
├── App.jsx                    # Komponen utama
├── App.css                    # Styling global
└── components/
    ├── Header.jsx             # Komponen header/judul
    ├── Balance.jsx            # Komponen saldo & statistik
    ├── TransactionList.jsx    # Komponen daftar transaksi
    └── AddTransaction.jsx     # Komponen form tambah transaksi
```

## 💡 Cara Menggunakan

1. **Set Initial Balance**
   - Masukkan saldo awal Anda di field "Initial Balance (Saldo Awal)"

2. **Tambah Transaksi**
   - Isi field "Text" dengan keterangan transaksi
   - Isi field "Amount" dengan jumlah uang
   - Pilih jenis transaksi: "Income" (Pemasukan) atau "Expense" (Pengeluaran)
   - Klik tombol "Add transaction"

3. **Hapus Transaksi**
   - Hover pada transaksi yang ingin dihapus
   - Klik tombol "x" yang muncul di sebelah kiri

## 🎨 Fitur Desain

- **Color Coding**: 
  - Hijau untuk pemasukan
  - Merah untuk pengeluaran
- **Card Layout**: Desain kartu yang rapi dengan shadow
- **Responsive**: Otomatis menyesuaikan di layar mobile (< 500px)
- **Hover Effects**: Tombol delete muncul saat hover

## 📱 Responsive Design

- **Desktop/Laptop**: Lebar container 450px
- **Mobile**: Lebar container 90% dari layar

## 🔧 Build untuk Production

```bash
npm run build
```

File production akan tersedia di folder `dist/`

## 📝 Lisensi

MIT License

---

Dibuat dengan ❤️ menggunakan React.js
