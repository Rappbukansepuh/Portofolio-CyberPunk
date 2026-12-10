# Design System — VyzeCode Cyberpunk v2.0

## 1. Visual Philosophy
* **Tactile & Sharp:** Menggunakan sudut tegas (`border-radius: 2px` hingga `4px`) dan border tipis `1px` untuk nuansa terminal/cyberdeck, bukan kartu bulat lembut ala SaaS generik.
* **High-Contrast Dark Mode:** Latar belakang gelap pekat agar aksen neon berfungsi sebagai *focal point*, bukan polusi visual.
* **Anti-AI Slop:** Dilarang menggunakan gradasi ungu-pink berlebihan atau teks filler marketing.

## 2. Color Tokens (`:root` CSS Variables)
| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `--bg-void` | `#07090e` | Latar belakang utama halaman |
| `--bg-surface` | `#0e131f` | Latar belakang card, navbar, dan audio deck |
| `--bg-elevated` | `#161e31` | Hover state pada card dan tombol |
| `--border-subtle` | `#1e293b` | Garis pemisah default (`1px solid`) |
| `--border-active` | `#00f0ff` | Border saat elemen di-hover atau aktif |
| `--accent-cyan` | `#00f0ff` | Aksen utama, link aktif, dan indikator audio |
| `--accent-crimson` | `#ff2a6d` | Aksen sekunder, efek glitch layer, badge penting |
| `--accent-amber` | `#facc15` | Status peringatan atau highlight versi |
| `--text-primary` | `#f1f5f9` | Judul dan teks utama |
| `--text-secondary` | `#94a3b8` | Deskripsi proyek dan sub-judul |
| `--text-muted` | `#475569` | Metadata, timestamp, dan label minor |

## 3. Typography Scale
* **Display & Code Font:** `'JetBrains Mono', 'Fira Code', monospace` (Digunakan untuk Hero Title, Section Headers `// 01_ABOUT`, Tech Tags, dan Timer Audio).
* **Body Font:** `'Space Grotesk', 'Inter', sans-serif` (Digunakan untuk paragraf deskripsi agar nyaman dibaca).
* **Scale:**
  * `H1 (Hero)`: `clamp(2.5rem, 6vw, 4.5rem)` — Bold, uppercase, tracking `-0.02em`.
  * `H2 (Section)`: `1.5rem` — Prefix `//` dengan warna `--accent-cyan`.
  * `Body`: `1rem` (`16px`), line-height `1.65`.
  * `Tags / Meta`: `0.75rem` (`12px`), uppercase, letter-spacing `0.08em`.

## 4. Core UI Components
* **Cyber Card:** Border `1px solid var(--border-subtle)`, aksen sudut *chamfered* atau garis indikator `2px` di sisi kiri saat hover.
* **Glitch Text:** Hanya aktif pada `H1` saat halaman dimuat atau saat di-hover, menggunakan pseudo-element `::before` dan `::after` dengan `clip-path`.
* **Floating Audio Deck:** Posisi `fixed; bottom: 1.25rem; right: 1.25rem;`, lebar maksimal `320px`, dilengkapi bar progres yang bisa diklik (*scrubbing*) dan kontrol volume.