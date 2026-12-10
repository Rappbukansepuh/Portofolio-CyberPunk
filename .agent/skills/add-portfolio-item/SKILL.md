---
name: add-portfolio-item
description: Menambahkan item proyek atau keahlian baru ke dalam data konfigurasi portofolio VyzeCode dengan aman dan sesuai Design System.
---

# Skill: Add Portfolio Item

Gunakan skill ini setiap kali pengguna meminta untuk menambah, mengedit, atau menghapus daftar **Proyek (Projects)**, **Keahlian (Skills)**, **Partner**, atau **Lagu (Audio Tracks)** di situs portofolio.

## Aturan Eksekusi
1. **Jangan Edit `index.html` Secara Manual untuk Item Berulang:** Semua data dinamis berada di objek `PORTFOLIO_DATA` di bagian atas file `js/script.js`.
2. **Validasi Struktur Data Proyek:**
   Setiap objek di dalam `PORTFOLIO_DATA.projects` wajib memiliki properti berikut:
   ```javascript
   {
     id: "slug-unik-proyek",
     title: "Nama Proyek",
     description: "Deskripsi singkat maksimal 2 kalimat (padat & teknis).",
     image: "./assets/images/nama-file.webp", // Gunakan fallback placeholder jika belum ada
     tech: ["HTML5", "CSS3", "JavaScript"],
     liveUrl: "https://...",
     repoUrl: "[https://github.com/](https://github.com/)..."
   }