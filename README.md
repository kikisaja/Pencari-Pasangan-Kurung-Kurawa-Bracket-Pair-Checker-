# 🧮 Bracket Pair Checker (Pencari Pasangan Kurung / Kurawa)

Aplikasi pemeriksa keseimbangan tanda kurung (*Bracket Pair Checker*) berbasis JavaScript murni untuk menganalisis kode pemrograman dan memastikan seluruh kurung `()`, kurawa `{}`, dan siku `[]` tersusun seimbang serta berpasangan dengan benar.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Stack Data Structure Algorithm (LIFO):**
   Menerapkan konsep struktur data tumpukan (*Last In, First Out*) menggunakan array JavaScript (`push` dan `pop`) guna melacak urutan kurung buka dan tutup secara presisi.
2. **Bracket Mapping & Dictionary Validation:**
   Memetakan pasangan kurung tutup ke dalam objek kamus (*dictionary*) untuk memverifikasi kecocokan tipe kurung secara instan.
3. **Real-time Syntax Feedback:**
   Memberikan umpan balik visual instan pada elemen status bar (`statusBar`) saat pengguna mengetik atau mengubah baris kode di dalam *textarea*.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Textarea input kode, status bar validasi, & kotak panduan simbol
├── style.css        # Desain Neobrutalism biru-pop, indikator status dinamis, & bayangan keras
└── script.js        # Logika algoritma Stack, perbandingan kurung, & DOM handler
