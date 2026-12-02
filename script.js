document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const playerThumb = document.querySelector('.player-thumb');
    const playerTitle = document.querySelector('.player-track-meta h4');
    const playerArtist = document.querySelector('.player-track-meta p');
    const mainPlayBtn = document.querySelector('.player-main-play');
    const progressContainer = document.querySelector('.player-progress-container');
    const progressBar = document.querySelector('.player-progress-bar');
    const timeSpans = document.querySelectorAll('.player-timeline-wrapper span');
    const currentTimeEl = timeSpans[0];
    const totalTimeEl = timeSpans[1];
    const likeBtn = document.querySelector('.player-right button:first-child');

    const searchInput = document.querySelector('.search-input');
    const trendingTags = document.querySelectorAll('.tag');
    const subNavLinks = document.querySelectorAll('.sub-nav a');

    // --- SVG Icons ---
    const PLAY_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="black"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
    const PAUSE_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="black"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
    const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
    const PLUS_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;

    // --- Playback State ---
    let isPlaying = false;
    let totalSeconds = 167; // Default 02:47
    let currentSeconds = 58; // Default 00:58
    let timerInterval = null;
    let activeCardBtn = null;

    // --- Helper: Format Seconds to MM:SS ---
    function formatTime(secs) {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = Math.floor(secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    // --- Helper: Parse MM:SS to Seconds ---
    function parseTime(str) {
        const parts = str.trim().split(':').map(Number);
        return parts.length === 2 ? parts[0] * 60 + parts[1] : 180;
    }

    // --- Update Timeline UI ---
    function updateTimeline() {
        const pct = Math.min((currentSeconds / totalSeconds) * 100, 100);
        progressBar.style.width = `${pct}%`;
        currentTimeEl.textContent = formatTime(currentSeconds);
        totalTimeEl.textContent = formatTime(totalSeconds);
    }

    // --- Toggle Play / Pause ---
    function setPlayState(play) {
        isPlaying = play;
        mainPlayBtn.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;

        if (activeCardBtn) {
            activeCardBtn.innerHTML = isPlaying
                ? PAUSE_SVG.replace('width="16" height="16"', 'width="14" height="14"')
                : PLAY_SVG.replace('width="16" height="16"', 'width="14" height="14"');
        }

        clearInterval(timerInterval);
        if (isPlaying) {
            timerInterval = setInterval(() => {
                currentSeconds++;
                if (currentSeconds >= totalSeconds) {
                    currentSeconds = 0;
                    setPlayState(false);
                }
                updateTimeline();
            }, 1000);
        }
    }

    // --- Load Track into Bottom Player ---
    function loadTrack({ title, artist, thumb, duration = '02:45', triggerBtn = null }) {
        // Reset previous active card icon if switching tracks
        if (activeCardBtn && activeCardBtn !== triggerBtn) {
            activeCardBtn.innerHTML = PLAY_SVG.replace('width="16" height="16"', 'width="14" height="14"');
        }

        // If clicking the exact same track that's already loaded, just toggle play/pause
        if (playerTitle.textContent === title && activeCardBtn === triggerBtn) {
            setPlayState(!isPlaying);
            return;
        }

        activeCardBtn = triggerBtn;
        playerTitle.textContent = title;
        playerArtist.textContent = artist;
        playerThumb.src = thumb;

        totalSeconds = parseTime(duration);
        currentSeconds = 0;
        updateTimeline();
        setPlayState(true);
    }

    // --- 1. Main Bottom Player Controls ---
    mainPlayBtn.addEventListener('click', () => setPlayState(!isPlaying));

    progressContainer.addEventListener('click', (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        currentSeconds = Math.floor(clickRatio * totalSeconds);
        updateTimeline();
    });

    likeBtn.addEventListener('click', () => {
        const svg = likeBtn.querySelector('svg');
        const isLiked = svg.getAttribute('fill') === '#3B82F6';
        svg.setAttribute('fill', isLiked ? 'none' : '#3B82F6');
        svg.setAttribute('stroke', isLiked ? 'currentColor' : '#3B82F6');
    });

    // --- 2. Hero Featured Card Play ---
    const heroCard = document.querySelector('.hero-featured-card');
    if (heroCard) {
        const heroBtn = heroCard.querySelector('.hero-card-play');
        heroBtn.addEventListener('click', () => {
            loadTrack({
                title: heroCard.querySelector('h4').textContent,
                artist: heroCard.querySelector('p').textContent,
                thumb: heroCard.querySelector('.hero-card-thumb').src,
                duration: '02:47',
                triggerBtn: heroBtn
            });
        });
    }

    // --- 3. Trending Track Cards ---
    document.querySelectorAll('.track-card').forEach((card) => {
        const playBtn = card.querySelector('.track-play-btn');
        const addBtn = card.querySelector('.track-add-btn');
        // Strip leading "1. " number prefix for cleaner player display
        const rawTitle = card.querySelector('.track-title').textContent.replace(/^\d+\.\s*/, '');
        const artist = card.querySelector('.track-artist').textContent;
        const thumb = card.querySelector('img').src;

        card.addEventListener('click', (e) => {
            if (e.target.closest('.track-add-btn')) return;
            loadTrack({ title: rawTitle, artist, thumb, duration: '02:54', triggerBtn: playBtn });
        });

        if (addBtn) {
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const added = addBtn.dataset.added === 'true';
                addBtn.dataset.added = (!added).toString();
                addBtn.innerHTML = added ? PLUS_SVG : CHECK_SVG;
            });
        }
    });

    // --- 4. New Releases Rows ---
    document.querySelectorAll('.release-item').forEach((item) => {
        const actionBtns = item.querySelectorAll('.release-action-btn');
        const playBtn = actionBtns[0];
        const addBtn = actionBtns[1];
        const title = item.querySelector('h4').textContent;
        const artist = item.querySelector('p').textContent;
        const thumb = item.querySelector('.release-thumb').src;
        const duration = item.querySelector('.release-duration')?.textContent || '03:00';

        item.addEventListener('click', (e) => {
            if (e.target.closest('.release-action-btn:last-of-type')) return;
            loadTrack({ title, artist, thumb, duration, triggerBtn: playBtn });
        });

        if (addBtn) {
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const added = addBtn.dataset.added === 'true';
                addBtn.dataset.added = (!added).toString();
                addBtn.innerHTML = added ? PLUS_SVG : CHECK_SVG;
            });
        }
    });

    // --- 5. Live Search & Trending Tags ---
    function filterContent(query) {
        const q = query.toLowerCase().trim();

        document.querySelectorAll('.track-card, .playlist-card, .release-item').forEach((el) => {
            const text = el.textContent.toLowerCase();
            el.style.display = text.includes(q) ? '' : 'none';
        });
    }

    searchInput.addEventListener('input', (e) => {
        // Clear active tag highlight if typing manually
        trendingTags.forEach((t) => (t.style.borderColor = ''));
        filterContent(e.target.value);
    });

    trendingTags.forEach((tag) => {
        tag.addEventListener('click', () => {
            const isAlreadyActive = searchInput.value.toLowerCase() === tag.textContent.toLowerCase();
            trendingTags.forEach((t) => (t.style.borderColor = ''));

            if (isAlreadyActive) {
                searchInput.value = '';
                filterContent('');
            } else {
                searchInput.value = tag.textContent;
                tag.style.borderColor = '#3B82F6';
                filterContent(tag.textContent);
            }
        });
    });

    // Keyboard shortcut: Cmd/Ctrl + K to focus search
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
    });

    // --- 6. Sub-Navigation Active State ---
    subNavLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            subNavLinks.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
});