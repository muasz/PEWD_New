# Sistem Reservasi Ruangan

Aplikasi reservasi ruangan berbasis web menggunakan PHP Native, Bootstrap 5, HTML, CSS, dan JavaScript.

## 📋 Fitur Aplikasi

### 🌐 PUBLIC (Akses Umum)
- **Homepage** - Hero section dengan informasi fitur
- **Jadwal Rapat** - Lihat jadwal rapat hari ini
- **Login** - Form login dengan validasi
- **Register** - Pendaftaran user baru

### 👤 USER Dashboard
- **Dashboard** - Statistik reservasi personal
- **Buat Reservasi** - Form pembuatan reservasi ruangan
- **Riwayat Reservasi** - Lihat history reservasi dengan status
- **Profil** - Edit profil dan upload foto

### 👨‍💼 ADMIN Dashboard
- **Dashboard** - Overview sistem dengan statistik
- **Data Ruangan** - CRUD management ruangan
- **Data User** - Ban/unban dan delete user
- **Kelola Reservasi** - Approve/reject/edit/delete reservasi
- **Jadwal Lengkap** - Lihat jadwal dengan filter
- **Profil** - Edit profil admin

## 🚀 Cara Instalasi

### 1. Persiapan
- Install XAMPP (Apache + MySQL + PHP)
- Pastikan Apache dan MySQL running

### 2. Setup Database
1. Buka phpMyAdmin (http://localhost/phpmyadmin)
2. Import file `database.sql`
3. Database `reservasi_ruangan` akan otomatis dibuat

### 3. Setup File
1. Copy folder `PEWD_Dzaky` ke `C:\xampp\htdocs\`
2. Struktur akhir: `C:\xampp\htdocs\PEWD_Dzaky\`

### 4. Konfigurasi
- Edit `config/config.php` jika perlu ubah kredensial database
- Default:
  - DB_HOST: localhost
  - DB_USER: root
  - DB_PASS: (kosong)
  - DB_NAME: reservasi_ruangan

### 5. Akses Aplikasi
Buka browser dan akses:
- **Homepage**: http://localhost/PEWD_Dzaky/public/index.php
- **Login**: http://localhost/PEWD_Dzaky/public/login.php

## 🔐 Default Login

### Admin
- Email: admin@reservasi.com
- Password: password

### User
- Email: user@reservasi.com
- Password: password

## 📁 Struktur Folder

```
PEWD_Dzaky/
├── admin/                  # Halaman admin
│   ├── dashboard.php
│   ├── data_ruangan.php
│   ├── data_user.php
│   ├── reservasi.php
│   ├── jadwal.php
│   └── profil.php
├── user/                   # Halaman user
│   ├── dashboard.php
│   ├── reservasi.php
│   ├── riwayat.php
│   └── profil.php
├── public/                 # Halaman publik
│   ├── index.php
│   ├── jadwal.php
│   ├── login.php
│   └── register.php
├── config/                 # Konfigurasi
│   ├── config.php          # Database connection
│   ├── auth.php            # Authentication
│   └── functions.php       # Helper functions
├── assets/                 # Asset files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── img/
│       └── uploads/
│           └── profile/
├── database.sql            # SQL dump
└── logout.php
```

## 🎨 Teknologi yang Digunakan

- **Backend**: PHP 7.4+ (Native, no framework)
- **Frontend**: 
  - HTML5
  - CSS3
  - Bootstrap 5.3
  - JavaScript (Vanilla)
- **Database**: MySQL 5.7+
- **Font**: Google Fonts (Poppins)
- **Icons**: Bootstrap Icons

## ✨ Fitur Keamanan

- ✅ Password hashing (bcrypt)
- ✅ SQL injection protection
- ✅ Session management
- ✅ Role-based access control
- ✅ Input validation & sanitization

## 📝 Ketentuan Reservasi

1. Reservasi minimal H-1 (tidak bisa hari ini)
2. Waktu selesai harus lebih besar dari waktu mulai
3. Tidak boleh konflik dengan reservasi lain
4. Status: Pending → Disetujui/Ditolak (oleh admin)
5. User hanya bisa batalkan reservasi yang masih pending

## 🎯 Status Reservasi

- **Pending** (🟡) - Menunggu persetujuan admin
- **Disetujui** (🟢) - Reservasi dikonfirmasi
- **Ditolak** (🔴) - Reservasi tidak disetujui

## 🔧 Troubleshooting

### Error Database Connection
- Pastikan MySQL di XAMPP sudah running
- Cek kredensial database di `config/config.php`

### Error Upload Foto
- Pastikan folder `assets/img/uploads/profile/` ada dan writable
- Maksimal ukuran file: 2MB
- Format yang diterima: JPG, JPEG, PNG

### Session Error
- Pastikan session sudah start
- Clear browser cookies dan cache

## 👨‍💻 Developer

- **Nama**: PEWD_Dzaky
- **Tanggal**: 3 Desember 2025
- **Teknologi**: PHP Native + Bootstrap 5

## 📄 Lisensi

Project ini dibuat untuk keperluan edukasi dan pembelajaran.

---

**Selamat Menggunakan! 🎉**

Jika ada pertanyaan atau bug, silakan hubungi developer.
