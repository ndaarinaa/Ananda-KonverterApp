# Si Imut Tukang Konversi 🐻✨

Aplikasi konversi satuan mobile yang ceria, lucu, dan mudah digunakan. Dibuat dengan React Native dan Expo dengan tema pastel pink, lavender, mint, dan krem.

Repository: https://github.com/ndaarinaa/Ananda-KonverterApp

## ✨ Fitur

- 12 pilihan konversi satuan
- Tombol **Tukar Arah 🔄** untuk membalik arah konversi
- Dukungan tanda koma `,` dan titik `.` pada input angka
- Peringatan lucu jika input kosong atau bukan angka
- Tampilan responsif untuk layar sempit dan lebar
- Pilihan konversi dapat digeser secara horizontal
- Dukungan area aman perangkat dan penyesuaian keyboard
- Tampilan pastel yang lembut dan mudah dibaca

## 📏 Daftar Konversi

| Konversi | Satuan |
|---|---|
| Kilometer ke Mil | km ↔ mil |
| Kilogram ke Pon | kg ↔ lb |
| Celsius ke Fahrenheit | °C ↔ °F |
| Meter ke Kaki | m ↔ ft |
| Liter ke Galon | L ↔ gal |
| Centimeter ke Inci | cm ↔ inci |
| Gram ke Ons | g ↔ oz |
| Menit ke Jam | menit ↔ jam |
| Celsius ke Kelvin | °C ↔ K |
| Mililiter ke Cangkir | ml ↔ cup |
| Megabyte ke Gigabyte | MB ↔ GB |
| Hari ke Jam | hari ↔ jam |

## 🛠️ Teknologi

- Expo 58.1.1
- React 19.3.0
- React Native 0.88.1
- Expo Status Bar
- JavaScript

## 🚀 Menjalankan Proyek

Pastikan Node.js dan Expo CLI tersedia di komputer.

```bash
git clone https://github.com/ndaarinaa/Ananda-KonverterApp.git
cd Ananda-KonverterApp
npm install
npm start
```

Atau jalankan langsung melalui perangkat yang tersedia:

```bash
npm run android
npm run web
npm run ios
```

## 📱 Cara Menggunakan

1. Pilih jenis konversi pada kartu pilihan.
2. Geser pilihan ke kanan atau kiri untuk melihat konversi lainnya.
3. Tekan **Tukar Arah 🔄** jika ingin membalik satuan.
4. Masukkan angka pada kolom input.
5. Tekan **Hitung Dong! 🪄** untuk melihat hasil.
6. Tekan **Bersihkan papan 🧽** untuk menghapus angka dan hasil.

## ➕ Menambah Konversi Baru

Konversi ditulis dalam satu konstanta bernama `KONVERSI` di `App.js`. Untuk menambah konversi, tambahkan satu objek baru dengan format berikut:

```javascript
{
  id: 'id-konversi',
  emoji: '🦋',
  label: 'Satuan A ke Satuan B',
  satuanAsal: 'A',
  satuanHasil: 'B',
  hitung: (x) => x * 2,
  hitungBalik: (x) => x / 2,
},
```

## 📂 Struktur Utama

```text
Ananda-KonverterApp/
├── App.js              # Tampilan dan logika aplikasi
├── app.json            # Konfigurasi Expo
├── index.js            # Titik masuk aplikasi
├── package.json        # Dependensi dan skrip proyek
├── assets/             # Ikon dan gambar aplikasi
├── LICENSE             # Lisensi proyek
└── README.md           # Dokumentasi proyek
```

## 👩‍💻 Pengembang

Dikembangkan oleh **Ananda Putri Arina**.

## 📄 Lisensi

Silakan lihat file [LICENSE](LICENSE) untuk informasi lisensi proyek ini.
