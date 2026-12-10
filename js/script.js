// Cyberpunk Portfolio v2.0 - script.js
'use strict';

const PORTFOLIO_DATA = {
    profile: {
        name: 'M Rafa Ghazali',
        role: 'Frontend & AI Web Developer',
        location: 'IDN Jakarta',
        email: 'rafaghazali2202@gmail.com'
    },
    projects: [
        {
            title: 'Cyber Security',
            categoryCode: 'SEC-01',
            accent: 'crimson',
            description:
                'Alat pemantauan jaringan untuk mendeteksi anomali trafik, mengecek celah keamanan dasar, dan mengenkripsi pertukaran data.',
            tech: [
                { name: 'Python', rgb: '59, 130, 246' },
                { name: 'Linux', rgb: '250, 204, 21' }
            ],
            url: '#projects'
        },
        {
            title: 'Apps',
            categoryCode: 'APP-02',
            accent: 'cyan',
            description:
                'Aplikasi lintas platform untuk pencatatan tugas, sinkronisasi data real-time, dan otomasi alur kerja.',
            tech: [
                { name: 'React Native', rgb: '0, 216, 255' },
                { name: 'TypeScript', rgb: '49, 120, 198' },
                { name: 'SQL', rgb: '168, 85, 247' }
            ],
            url: '#projects'
        },
        {
            title: 'Web',
            categoryCode: 'WEB-03',
            accent: 'cyan',
            description:
                'Aplikasi web dengan tata letak responsif, waktu muat cepat, dan integrasi REST API.',
            tech: [
                { name: 'Next.js', rgb: '226, 232, 240' },
                { name: 'JavaScript', rgb: '234, 179, 8' },
                { name: 'CSS3', rgb: '56, 189, 248' }
            ],
            url: '#projects'
        },
        {
            title: 'Game',
            categoryCode: 'GME-04',
            accent: 'amber',
            description:
                'Game arcade berbasis browser dengan kontrol responsif, sistem skor lokal, dan animasi 60 FPS.',
            tech: [
                { name: 'JavaScript', rgb: '234, 179, 8' },
                { name: 'HTML5', rgb: '249, 115, 22' },
                { name: 'Node.js', rgb: '34, 197, 94' }
            ],
            url: '#projects'
        },
        {
            title: 'Internet of Things (IoT)',
            categoryCode: 'IOT-05',
            accent: 'cyan',
            description:
                'Sistem pemantauan sensor dan kontrol perangkat mikrokontroler jarak jauh melalui koneksi internet.',
            tech: [
                { name: 'Python', rgb: '59, 130, 246' },
                { name: 'Node.js', rgb: '34, 197, 94' },
                { name: 'MQTT', rgb: '168, 85, 247' }
            ],
            url: '#projects'
        }
    ],
    skills: [
        { name: 'HTML5', iconClass: 'fab fa-html5', rgb: '249, 115, 22' },
        { name: 'CSS3', iconClass: 'fab fa-css3-alt', rgb: '56, 189, 248' },
        { name: 'JavaScript', iconClass: 'fab fa-js', rgb: '234, 179, 8' },
        { name: 'TypeScript', iconClass: 'fas fa-code', rgb: '49, 120, 198' },
        { name: 'React.js', iconClass: 'fab fa-react', rgb: '0, 216, 255' },
        { name: 'Next.js', iconClass: 'fas fa-layer-group', rgb: '226, 232, 240' },
        { name: 'Vue.js', iconClass: 'fab fa-vuejs', rgb: '65, 184, 131' },
        { name: 'Node.js', iconClass: 'fab fa-node-js', rgb: '34, 197, 94' },
        { name: 'Python', iconClass: 'fab fa-python', rgb: '59, 130, 246' },
        { name: 'PHP', iconClass: 'fab fa-php', rgb: '129, 140, 248' },
        { name: 'Laravel', iconClass: 'fab fa-laravel', rgb: '244, 63, 94' },
        { name: 'Java', iconClass: 'fab fa-java', rgb: '251, 146, 60' },
        { name: 'Go', iconClass: 'fab fa-golang', rgb: '0, 173, 216' },
        { name: 'Rust', iconClass: 'fab fa-rust', rgb: '222, 165, 132' },
        { name: 'SQL', iconClass: 'fas fa-database', rgb: '168, 85, 247' },
        { name: 'Docker', iconClass: 'fab fa-docker', rgb: '36, 150, 237' },
        { name: 'Git', iconClass: 'fab fa-git-alt', rgb: '240, 80, 50' },
        { name: 'Linux', iconClass: 'fab fa-linux', rgb: '250, 204, 21' }
    ],
    partners: [
        {
            initial: 'D',
            name: 'Dea Afrizal',
            role: 'Full Stack Developer & Tech Educator',
            url: 'https://www.youtube.com/@deaafrizal',
            accent: 'cyan'
        },
        {
            initial: 'S',
            name: 'Sandhika Galih',
            role: 'Web Programming Lecturer & Content Creator (WPU)',
            url: 'https://www.youtube.com/@sandhikagalihWPU',
            accent: 'crimson'
        }
    ],
    playlist: [
        {
            title: 'Stuck',
            artist: 'LANY',
            img: './img/lany-stuck.jpg',
            src: './audio/Lany Stuck.mp3'
        }
    ]
};

/**
 * Membuat elemen SVG blueprint geometris abstrak untuk banner proyek tanpa file gambar eksternal.
 */
function createBlueprintSvg(index) {
    const svgNs = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNs, 'svg');
    svg.setAttribute('viewBox', '0 0 320 155');
    svg.setAttribute('class', 'project-blueprint-svg');
    svg.setAttribute('aria-hidden', 'true');

    const line = document.createElementNS(svgNs, 'path');
    const paths = [
        'M24 120 L92 64 L168 92 L248 36 L296 58',
        'M32 42 H140 V112 H288',
        'M20 96 Q96 24 160 80 T300 44',
        'M44 126 L108 40 L172 118 L236 48 L284 96',
        'M28 78 H112 L138 44 H192 L218 110 H292'
    ];
    line.setAttribute('d', paths[index % paths.length]);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('stroke-width', '1.5');
    line.setAttribute('stroke-dasharray', '4 3');

    const circle = document.createElementNS(svgNs, 'circle');
    circle.setAttribute('cx', String(92 + (index * 36) % 140));
    circle.setAttribute('cy', String(54 + (index * 19) % 55));
    circle.setAttribute('r', '18');
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', 'currentColor');
    circle.setAttribute('stroke-width', '1.2');

    const frame = document.createElementNS(svgNs, 'rect');
    frame.setAttribute('x', '14');
    frame.setAttribute('y', '14');
    frame.setAttribute('width', '292');
    frame.setAttribute('height', '127');
    frame.setAttribute('fill', 'none');
    frame.setAttribute('stroke', 'currentColor');
    frame.setAttribute('stroke-opacity', '0.28');
    frame.setAttribute('stroke-width', '1');

    svg.append(frame, line, circle);
    return svg;
}

/**
 * Render daftar proyek ke #projects-grid menggunakan DocumentFragment & textContent.
 */
function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const fragment = document.createDocumentFragment();

    PORTFOLIO_DATA.projects.forEach((project, idx) => {
        const card = document.createElement('article');
        card.className = 'project-card reveal';
        card.dataset.accent = project.accent || 'cyan';

        const banner = document.createElement('div');
        banner.className = 'project-banner';

        const badge = document.createElement('span');
        badge.className = 'project-badge';
        badge.textContent = project.categoryCode || `PRJ-0${idx + 1}`;

        banner.append(createBlueprintSvg(idx), badge);

        const content = document.createElement('div');
        content.className = 'project-content';

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title;

        const desc = document.createElement('p');
        desc.className = 'project-description';
        desc.textContent = project.description;

        const techList = document.createElement('div');
        techList.className = 'project-tech';

        project.tech.forEach((item) => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = item.name;
            tag.style.setProperty('--tag-rgb', item.rgb);
            techList.appendChild(tag);
        });

        const link = document.createElement('a');
        link.className = 'project-link';
        link.href = project.url;
        link.textContent = 'Lihat Proyek';
        if (project.url.startsWith('http')) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }

        content.append(title, desc, techList, link);
        card.append(banner, content);
        fragment.appendChild(card);
    });

    container.replaceChildren(fragment);
}

/**
 * Membuat elemen kartu skill tunggal tanpa innerHTML.
 */
function createSkillItem(skill) {
    const item = document.createElement('div');
    item.className = 'language-item';
    item.style.setProperty('--item-rgb', skill.rgb);

    const iconWrap = document.createElement('div');
    iconWrap.className = 'language-icon';

    const icon = document.createElement('i');
    icon.className = skill.iconClass;
    icon.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(icon);

    const name = document.createElement('div');
    name.className = 'language-name';
    name.textContent = skill.name;

    item.append(iconWrap, name);
    return item;
}

/**
 * Render daftar keahlian sebagai carousel marquee dua arah.
 */
function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    const mid = Math.ceil(PORTFOLIO_DATA.skills.length / 2);
    const rows = [
        { items: PORTFOLIO_DATA.skills.slice(0, mid), direction: 'left' },
        { items: PORTFOLIO_DATA.skills.slice(mid), direction: 'right' }
    ];

    const fragment = document.createDocumentFragment();

    rows.forEach((rowConfig) => {
        if (!rowConfig.items.length) return;

        const row = document.createElement('div');
        row.className = 'skills-marquee-row';

        const track = document.createElement('div');
        track.className = `skills-marquee-track skills-marquee-track--${rowConfig.direction}`;

        const primaryGroup = document.createElement('div');
        primaryGroup.className = 'skills-marquee-group';
        rowConfig.items.forEach((skill) => {
            primaryGroup.appendChild(createSkillItem(skill));
        });

        const cloneGroup = document.createElement('div');
        cloneGroup.className = 'skills-marquee-group';
        cloneGroup.setAttribute('aria-hidden', 'true');
        rowConfig.items.forEach((skill) => {
            cloneGroup.appendChild(createSkillItem(skill));
        });

        track.append(primaryGroup, cloneGroup);
        row.appendChild(track);
        fragment.appendChild(row);
    });

    container.replaceChildren(fragment);
}

/**
 * Render daftar partner/penghargaan ke #thanks-container.
 */
function renderPartners() {
    const container = document.getElementById('thanks-container');
    if (!container) return;

    const accentMap = {
        cyan: 'var(--accent-cyan)',
        crimson: 'var(--accent-crimson)',
        amber: 'var(--accent-amber)'
    };

    const fragment = document.createDocumentFragment();

    PORTFOLIO_DATA.partners.forEach((partner) => {
        const isExternal = partner.url && partner.url.startsWith('https://');
        const card = document.createElement(isExternal ? 'a' : 'article');
        card.className = 'thanks-item';

        if (isExternal) {
            card.href = partner.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.setAttribute('aria-label', `Kunjungi channel ${partner.name}`);
        }

        const resolvedColor =
            accentMap[partner.accent] || partner.colorVar || 'var(--accent-cyan)';
        card.style.setProperty('--partner-color', resolvedColor);

        const initial = document.createElement('div');
        initial.className = 'thanks-initial';
        initial.textContent = partner.initial;

        const name = document.createElement('h3');
        name.className = 'thanks-name';
        name.textContent = partner.name;

        const role = document.createElement('p');
        role.className = 'thanks-role';
        role.textContent = partner.role;

        card.append(initial, name, role);
        fragment.appendChild(card);
    });

    container.replaceChildren(fragment);
}

/**
 * Mengelola pemutar audio cyberpunk, progress bar, drag-resize, dan persistensi localStorage.
 */
class AudioController {
    constructor(playlist) {
        this.playlist = playlist;
        this.currentIndex = 0;
        this.isScrubbing = false;
        this.storageKeys = {
            volume: 'cyberpunk_audio_volume',
            muted: 'cyberpunk_audio_muted',
            layout: 'cyberpunk_audio_layout'
        };

        this.playerEl = document.getElementById('music-player');
        this.playerHeader = this.playerEl ? this.playerEl.querySelector('.player-header') : null;
        this.resizeHandle = document.getElementById('player-resize-handle');
        this.audio = document.getElementById('audio-player');
        this.source = document.getElementById('audio-source');
        this.trackTitle = document.getElementById('player-track-title');
        this.trackArtist = document.getElementById('player-track-artist');
        this.trackCover = document.getElementById('player-track-cover');
        this.playBtn = document.getElementById('play-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.muteBtn = document.getElementById('mute-btn');
        this.toggleBtn = document.getElementById('player-toggle');
        this.progressSlider = document.getElementById('progress-slider');
        this.volumeSlider = document.getElementById('volume-slider');
        this.currentTimeEl = document.getElementById('current-time');
        this.durationEl = document.getElementById('duration');

        if (!this.audio || !this.playBtn || !this.progressSlider || !this.volumeSlider) {
            return;
        }

        this.init();
    }

    init() {
        this.restoreVolumePreference();
        this.restoreLayoutPreference();
        this.loadTrack(this.currentIndex, false);
        this.bindEvents();
        this.bindDragAndResize();
        this.syncPlayState();
        this.syncMuteState();
    }

    bindEvents() {
        this.playBtn.addEventListener('click', () => this.togglePlay());

        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.stepTrack(-1));
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.stepTrack(1));
        }

        if (this.muteBtn) {
            this.muteBtn.addEventListener('click', () => this.toggleMute());
        }

        if (this.toggleBtn && this.playerEl) {
            this.toggleBtn.addEventListener('click', () => this.toggleCollapse());
        }

        if (this.trackCover) {
            this.trackCover.addEventListener('error', () => {
                this.trackCover.classList.add('is-hidden');
            });
        }

        this.progressSlider.addEventListener('pointerdown', () => {
            this.isScrubbing = true;
        });

        this.progressSlider.addEventListener('input', () => {
            const percent = Number(this.progressSlider.value);
            this.setSliderFill(this.progressSlider, percent);
            if (Number.isFinite(this.audio.duration) && this.audio.duration > 0) {
                const previewTime = (percent / 100) * this.audio.duration;
                this.currentTimeEl.textContent = this.formatTime(previewTime);
            }
        });

        this.progressSlider.addEventListener('change', () => {
            if (Number.isFinite(this.audio.duration) && this.audio.duration > 0) {
                const percent = Number(this.progressSlider.value);
                this.audio.currentTime = (percent / 100) * this.audio.duration;
            }
            this.isScrubbing = false;
        });

        this.volumeSlider.addEventListener('input', () => {
            const volume = Math.min(1, Math.max(0, Number(this.volumeSlider.value)));
            this.audio.volume = volume;
            this.audio.muted = volume === 0;
            this.setSliderFill(this.volumeSlider, volume * 100);
            this.saveVolumePreference(volume, this.audio.muted);
            this.syncMuteState();
        });

        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('play', () => this.syncPlayState());
        this.audio.addEventListener('pause', () => this.syncPlayState());
        this.audio.addEventListener('error', () => this.handleAudioError());
        if (this.source) {
            this.source.addEventListener('error', () => this.handleAudioError());
        }
        this.audio.addEventListener('ended', () => {
            if (this.playlist.length > 1) {
                this.stepTrack(1);
            } else {
                this.audio.currentTime = 0;
                this.syncPlayState();
            }
        });
    }

    loadTrack(index, autoplay) {
        const track = this.playlist[index];
        if (!track) return;

        if (this.playerEl) {
            this.playerEl.classList.remove('is-error');
        }
        if (this.trackTitle) {
            this.trackTitle.textContent = track.title;
        }
        if (this.trackArtist) {
            this.trackArtist.textContent = track.artist || 'CyberDeck Audio';
        }
        if (this.trackCover) {
            if (track.img) {
                this.trackCover.src = track.img;
                this.trackCover.alt = `Cover ${track.title} - ${track.artist || 'Audio'}`;
                this.trackCover.classList.remove('is-hidden');
            } else {
                this.trackCover.removeAttribute('src');
                this.trackCover.alt = '';
                this.trackCover.classList.add('is-hidden');
            }
        }

        if (this.source && this.source.src !== track.src) {
            this.source.src = track.src;
            this.audio.load();
        }

        this.progressSlider.value = '0';
        this.setSliderFill(this.progressSlider, 0);
        this.currentTimeEl.textContent = '0:00';
        this.durationEl.textContent = '0:00';

        if (autoplay) {
            this.audio.play().catch(() => {
                this.handleAudioError();
            });
        }
    }

    handleAudioError() {
        if (this.playerEl) {
            this.playerEl.classList.remove('is-playing');
            this.playerEl.classList.add('is-error');
        }
        if (this.trackArtist) {
            this.trackArtist.textContent = 'Audio tidak dapat dimuat';
        }
        this.syncPlayState();
    }

    stepTrack(direction) {
        if (this.playlist.length <= 1) {
            this.audio.currentTime = 0;
            this.updateProgress();
            return;
        }

        const wasPlaying = !this.audio.paused;
        this.currentIndex = (this.currentIndex + direction + this.playlist.length) % this.playlist.length;
        this.loadTrack(this.currentIndex, wasPlaying);
    }

    togglePlay() {
        if (this.audio.paused) {
            this.audio.play().catch(() => {
                this.syncPlayState();
            });
        } else {
            this.audio.pause();
        }
    }

    toggleMute() {
        this.audio.muted = !this.audio.muted;
        if (!this.audio.muted && this.audio.volume === 0) {
            this.audio.volume = 0.7;
            this.volumeSlider.value = '0.7';
            this.setSliderFill(this.volumeSlider, 70);
        }
        this.saveVolumePreference(this.audio.volume, this.audio.muted);
        this.syncMuteState();
    }

    toggleCollapse() {
        const collapsed = this.playerEl.classList.toggle('is-collapsed');
        const icon = this.toggleBtn.querySelector('i');
        if (icon) {
            icon.className = collapsed ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
        }
        this.toggleBtn.setAttribute('aria-expanded', String(!collapsed));
        this.toggleBtn.setAttribute(
            'aria-label',
            collapsed ? 'Perluas pemutar audio' : 'Perkecil pemutar audio'
        );
        this.clampToViewport();
        this.saveLayoutPreference({ collapsed });
    }

    bindDragAndResize() {
        if (!this.playerEl) return;

        if (this.playerHeader) {
            let dragState = null;

            this.playerHeader.addEventListener('pointerdown', (e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                if (e.target.closest('button, a, input')) return;

                const rect = this.playerEl.getBoundingClientRect();
                this.playerEl.style.left = `${rect.left}px`;
                this.playerEl.style.top = `${rect.top}px`;
                this.playerEl.style.right = 'auto';
                this.playerEl.style.bottom = 'auto';

                dragState = {
                    pointerId: e.pointerId,
                    offsetX: e.clientX - rect.left,
                    offsetY: e.clientY - rect.top
                };

                this.playerEl.classList.add('is-dragging');
                this.playerHeader.setPointerCapture(e.pointerId);
            });

            this.playerHeader.addEventListener('pointermove', (e) => {
                if (!dragState || e.pointerId !== dragState.pointerId) return;
                const margin = 8;
                const maxLeft = Math.max(margin, window.innerWidth - this.playerEl.offsetWidth - margin);
                const maxTop = Math.max(margin, window.innerHeight - this.playerEl.offsetHeight - margin);
                const left = Math.min(maxLeft, Math.max(margin, e.clientX - dragState.offsetX));
                const top = Math.min(maxTop, Math.max(margin, e.clientY - dragState.offsetY));

                this.playerEl.style.left = `${left}px`;
                this.playerEl.style.top = `${top}px`;
            });

            const endDrag = (e) => {
                if (!dragState || e.pointerId !== dragState.pointerId) return;
                this.playerEl.classList.remove('is-dragging');
                if (this.playerHeader.hasPointerCapture(e.pointerId)) {
                    this.playerHeader.releasePointerCapture(e.pointerId);
                }
                const rect = this.playerEl.getBoundingClientRect();
                this.saveLayoutPreference({ left: Math.round(rect.left), top: Math.round(rect.top) });
                dragState = null;
            };

            this.playerHeader.addEventListener('pointerup', endDrag);
            this.playerHeader.addEventListener('pointercancel', endDrag);
        }

        if (this.resizeHandle) {
            let resizeState = null;

            this.resizeHandle.addEventListener('pointerdown', (e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                e.stopPropagation();

                const rect = this.playerEl.getBoundingClientRect();
                resizeState = {
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startWidth: rect.width
                };

                this.playerEl.classList.add('is-resizing');
                this.resizeHandle.setPointerCapture(e.pointerId);
            });

            this.resizeHandle.addEventListener('pointermove', (e) => {
                if (!resizeState || e.pointerId !== resizeState.pointerId) return;
                const deltaX = e.clientX - resizeState.startX;
                const nextWidth = this.applyCustomWidth(resizeState.startWidth + deltaX);
                this.clampToViewport();
                this.saveLayoutPreference({ width: nextWidth });
            });

            const endResize = (e) => {
                if (!resizeState || e.pointerId !== resizeState.pointerId) return;
                this.playerEl.classList.remove('is-resizing');
                if (this.resizeHandle.hasPointerCapture(e.pointerId)) {
                    this.resizeHandle.releasePointerCapture(e.pointerId);
                }
                resizeState = null;
            };

            this.resizeHandle.addEventListener('pointerup', endResize);
            this.resizeHandle.addEventListener('pointercancel', endResize);

            this.resizeHandle.addEventListener('dblclick', () => {
                const defaultWidth = this.applyCustomWidth(320);
                this.clampToViewport();
                this.saveLayoutPreference({ width: defaultWidth });
            });

            this.resizeHandle.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                const step = e.key === 'ArrowRight' ? 16 : -16;
                const currentWidth = this.playerEl.getBoundingClientRect().width;
                const nextWidth = this.applyCustomWidth(currentWidth + step);
                this.clampToViewport();
                this.saveLayoutPreference({ width: nextWidth });
            });
        }

        window.addEventListener('resize', () => {
            const currentWidth = this.playerEl.getBoundingClientRect().width;
            this.applyCustomWidth(currentWidth);
            this.clampToViewport();
        });
    }

    applyCustomWidth(rawWidth) {
        const minW = 240;
        const maxW = Math.min(480, Math.max(minW, window.innerWidth - 16));
        const clamped = Math.round(Math.min(maxW, Math.max(minW, rawWidth)));
        this.playerEl.style.width = `${clamped}px`;
        return clamped;
    }

    clampToViewport() {
        if (!this.playerEl || !this.playerEl.style.left || !this.playerEl.style.top) return;
        const margin = 8;
        const rect = this.playerEl.getBoundingClientRect();
        const maxLeft = Math.max(margin, window.innerWidth - rect.width - margin);
        const maxTop = Math.max(margin, window.innerHeight - rect.height - margin);
        const left = Math.min(maxLeft, Math.max(margin, rect.left));
        const top = Math.min(maxTop, Math.max(margin, rect.top));
        this.playerEl.style.left = `${left}px`;
        this.playerEl.style.top = `${top}px`;
    }

    restoreLayoutPreference() {
        if (!this.playerEl) return;
        try {
            const raw = localStorage.getItem(this.storageKeys.layout);
            if (!raw) return;
            const layout = JSON.parse(raw);

            if (Number.isFinite(layout.width)) {
                this.applyCustomWidth(layout.width);
            }
            if (Number.isFinite(layout.left) && Number.isFinite(layout.top)) {
                this.playerEl.style.left = `${layout.left}px`;
                this.playerEl.style.top = `${layout.top}px`;
                this.playerEl.style.right = 'auto';
                this.playerEl.style.bottom = 'auto';
                this.clampToViewport();
            }
            if (layout.collapsed && this.toggleBtn) {
                this.playerEl.classList.add('is-collapsed');
                const icon = this.toggleBtn.querySelector('i');
                if (icon) icon.className = 'fas fa-chevron-up';
                this.toggleBtn.setAttribute('aria-expanded', 'false');
                this.toggleBtn.setAttribute('aria-label', 'Perluas pemutar audio');
            }
        } catch {
            // Abaikan error storage pada mode privasi browser
        }
    }

    saveLayoutPreference(patch) {
        try {
            const raw = localStorage.getItem(this.storageKeys.layout);
            const current = raw ? JSON.parse(raw) : {};
            localStorage.setItem(this.storageKeys.layout, JSON.stringify({ ...current, ...patch }));
        } catch {
            // Abaikan error storage pada mode privasi browser
        }
    }

    updateProgress() {
        if (this.isScrubbing || !Number.isFinite(this.audio.duration) || this.audio.duration <= 0) {
            return;
        }
        const percent = (this.audio.currentTime / this.audio.duration) * 100;
        this.progressSlider.value = percent.toFixed(1);
        this.setSliderFill(this.progressSlider, percent);
        this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
    }

    updateDuration() {
        if (Number.isFinite(this.audio.duration) && this.audio.duration > 0) {
            this.durationEl.textContent = this.formatTime(this.audio.duration);
        }
    }

    syncPlayState() {
        const playing = !this.audio.paused;
        const icon = this.playBtn.querySelector('i');
        if (icon) {
            icon.className = playing ? 'fas fa-pause' : 'fas fa-play';
        }
        this.playBtn.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
        if (this.playerEl) {
            this.playerEl.classList.toggle('is-playing', playing);
        }
    }

    syncMuteState() {
        if (!this.muteBtn) return;
        const muted = this.audio.muted || this.audio.volume === 0;
        const icon = this.muteBtn.querySelector('i');
        if (icon) {
            if (muted) {
                icon.className = 'fas fa-volume-mute';
            } else if (this.audio.volume < 0.5) {
                icon.className = 'fas fa-volume-down';
            } else {
                icon.className = 'fas fa-volume-up';
            }
        }
        this.muteBtn.setAttribute('aria-label', muted ? 'Bunyikan audio' : 'Bisukan audio');
        this.setSliderFill(this.volumeSlider, muted ? 0 : this.audio.volume * 100);
    }

    restoreVolumePreference() {
        let savedVolume = 0.7;
        let savedMuted = false;

        try {
            const rawVolume = localStorage.getItem(this.storageKeys.volume);
            const rawMuted = localStorage.getItem(this.storageKeys.muted);
            if (rawVolume !== null) {
                const parsed = Number(rawVolume);
                if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
                    savedVolume = parsed;
                }
            }
            savedMuted = rawMuted === 'true';
        } catch {
            // Abaikan error storage pada mode privasi browser
        }

        this.audio.volume = savedVolume;
        this.audio.muted = savedMuted;
        this.volumeSlider.value = String(savedVolume);
        this.setSliderFill(this.volumeSlider, savedMuted ? 0 : savedVolume * 100);
    }

    saveVolumePreference(volume, muted) {
        try {
            localStorage.setItem(this.storageKeys.volume, String(volume));
            localStorage.setItem(this.storageKeys.muted, String(muted));
        } catch {
            // Abaikan error storage pada mode privasi browser
        }
    }

    setSliderFill(slider, percent) {
        const clamped = Math.min(100, Math.max(0, percent));
        slider.style.setProperty('--slider-percent', `${clamped}%`);
    }

    formatTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

/**
 * Mengatur menu navigasi mobile dan penutupan otomatis.
 */
function setupNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (!mobileMenuBtn || !navLinks) return;

    const setMenuOpen = (open) => {
        navLinks.classList.toggle('active', open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        mobileMenuBtn.setAttribute(
            'aria-label',
            open ? 'Tutup menu navigasi' : 'Buka menu navigasi'
        );
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.className = open ? 'fas fa-times' : 'fas fa-bars';
        }
    };

    mobileMenuBtn.addEventListener('click', () => {
        setMenuOpen(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            setMenuOpen(false);
            mobileMenuBtn.focus();
        }
    });
}

/**
 * Menambahkan overlay scanlines cyberpunk jika belum ada di HTML.
 */
function addCyberpunkEffects() {
    if (document.querySelector('.scanlines')) return;
    const scanlines = document.createElement('div');
    scanlines.className = 'scanlines';
    scanlines.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scanlines);
}

/**
 * Mengatur animasi masuk saat scroll (.reveal) dan indikator aktif pada navbar.
 */
function setupInteractiveAnimations() {
    const revealTargets = document.querySelectorAll('.reveal');
    if (revealTargets.length) {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
            );
            revealTargets.forEach((el) => observer.observe(el));
        } else {
            revealTargets.forEach((el) => el.classList.add('is-visible'));
        }
    }

    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        if (navbar) {
            navbar.classList.toggle('is-scrolled', scrollY > 30);
        }

        let currentId = 'home';
        sections.forEach((section) => {
            if (scrollY >= section.offsetTop - 130) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderSkills();
    renderPartners();
    setupNavigation();
    addCyberpunkEffects();
    setupInteractiveAnimations();
    new AudioController(PORTFOLIO_DATA.playlist);
});