### 3. `AGENTS.md` (Universal Multi-Agent Instructions)
Standar terbuka yang dibaca otomatis oleh berbagai CLI coding agent di terminal maupun IDE.

```markdown
# AGENTS.md — Repository Engineering Protocol

## Commands & Verification
* **Run Locally:** Tidak memerlukan build step. Buka `index.html` langsung atau jalankan server statis lokal:
  `python3 -m http.server 8080`
* **Syntax Check:** Pastikan tidak ada error konsol browser dan semua referensi aset lokal (`./css/`, `./js/`, `./assets/`) valid.

## Strict Boundaries
1. **Zero External Bloat:** Jangan tambahkan framework CSS/JS (Bootstrap, Tailwind, jQuery, React) melalui CDN maupun npm. Pertahankan arsitektur Vanilla murni.
2. **DOM Security:** Dilarang menggunakan `innerHTML` untuk merender data teks dari konfigurasi; wajib gunakan `document.createElement()` dan `.textContent` untuk mencegah DOM-based XSS.
3. **Accessibility First:** Setiap tombol ikon (terutama kontrol Play/Pause/Mute di pemutar musik) wajib memiliki atribut `aria-label` yang deskriptif.