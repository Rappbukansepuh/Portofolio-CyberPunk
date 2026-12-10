# Security Checklist - Portofolio v2.0

- [x] Sanitasi DOM: Menggunakan `textContent` dan `createElement` (tanpa `innerHTML`) untuk mencegah XSS.
- [x] Tautan Eksternal: Menggunakan `rel="noopener noreferrer"` pada semua tautan `target="_blank"`.
- [x] Aset Lokal: Menghapus ketergantungan gambar stok eksternal dengan SVG/CSS blueprint murni.
- [x] Privasi Penyimpanan: `localStorage` hanya menyimpan preferensi UI audio (volume, posisi, ukuran).
