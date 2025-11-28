// File: assets/js/main.js

/**
 * Konfigurasi Global
 * HARAP GANTI NILAI DI BAWAH INI DENGAN DATA ASLI ANDA
 */
const CONFIG = {
    API: {
        YOUTUBE_PLAY: "https://api.nekolabs.web.id/downloader/youtube/play/v1",
        SPOTIFY_PLAY: "https://api.ootaizumi.web.id/downloader/spotifyplay",
        UPSCALE: "https://api.ootaizumi.web.id/tools/upscale",
        QUAX_UPLOAD: "https://qu.ax/upload.php"
    },
    CONTACT: {
        EMAIL: "ndoodtm@contoh.com", // GANTI EMAIL
        WHATSAPP_NUMBER: "6283198620678" // GANTI NOMOR WA (tanpa + atau 0)
    },
    DOWNLOAD_BOT_LINK: "https://github.com/AhmadAkbarID/hydro.git", // GANTI LINK DOWNLOAD BOT
    VIEW_ID: 'home',
    TOOL_ID: 'youtube'
};

/**
 * Fungsi Utilitas untuk Inisiasi Halaman
 */
function initMain() {
    // 1. Inisialisasi Kontak & Link Bot
    document.getElementById('report-email-link').href = `mailto:${CONFIG.CONTACT.EMAIL}`;
    document.getElementById('display-email').textContent = CONFIG.CONTACT.EMAIL;
    document.getElementById('report-whatsapp-link').href = `https://wa.me/${CONFIG.CONTACT.WHATSAPP_NUMBER}`;
    document.getElementById('download-bot-link-desktop').href = CONFIG.DOWNLOAD_BOT_LINK;
    document.getElementById('download-bot-link-mobile').href = CONFIG.DOWNLOAD_BOT_LINK;

    // 2. Animasi Welcome Screen
    const overlay = document.getElementById('welcome-overlay');
    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        setTimeout(() => {
            overlay.remove();
            changeView(CONFIG.VIEW_ID); // Tampilkan view HOME setelah animasi
        }, 1500); // Harus sama atau lebih lama dari transisi CSS
    }, 3000); // Animasi 3 detik sebelum fade out

    // 3. Event listener untuk Enter pada input musik
    document.getElementById('youtube-query').addEventListener('keyup', (e) => {
        if (e.key === 'Enter' && typeof handleYouTubePlay === 'function') handleYouTubePlay();
    });
    document.getElementById('spotify-query').addEventListener('keyup', (e) => {
        if (e.key === 'Enter' && typeof handleSpotifyPlay === 'function') handleSpotifyPlay();
    });

    // 4. Inisialisasi tampilan tools default
    changeTool(CONFIG.TOOL_ID);
}


/**
 * Mengubah tampilan (view) saat tombol navigasi diklik.
 * @param {string} viewId - ID dari section view (e.g., 'home', 'report', 'tools').
 */
function changeView(viewId) {
    CONFIG.VIEW_ID = viewId;
    document.querySelectorAll('.view-content').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`view-${viewId}`).classList.remove('hidden');

    // Update nav link active state
    document.querySelectorAll('.nav-link').forEach(btn => {
        btn.classList.remove('active');
    });
    const navBtn = document.getElementById(`nav-${viewId}`);
    if (navBtn) navBtn.classList.add('active');

    // Jika masuk ke view tools, pastikan sub-tool yang terakhir dipilih ditampilkan
    if (viewId === 'tools') {
        changeTool(CONFIG.TOOL_ID);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


/**
 * Mengubah sub-tampilan tools.
 * @param {string} toolId - ID dari tool (e.g., 'youtube', 'spotify', 'upscale').
 */
function changeTool(toolId) {
    CONFIG.TOOL_ID = toolId;
    
    // Tampilkan view tools jika belum
    if (CONFIG.VIEW_ID !== 'tools') changeView('tools');

    // Sembunyikan semua tools section
    document.querySelectorAll('[id^="tool-section-"]').forEach(section => {
        section.classList.add('hidden');
    });
    // Tampilkan tool yang dipilih
    document.getElementById(`tool-section-${toolId}`).classList.remove('hidden');

    // Update button styling untuk tools navigation (desktop only)
    document.querySelectorAll('.tool-nav-btn').forEach(btn => {
        btn.classList.remove('bg-red-600', 'bg-green-600', 'bg-yellow-600', 'text-white', 'hover:bg-red-700', 'hover:bg-green-700', 'hover:bg-yellow-700');
        btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
    });
    
    const activeBtn = document.getElementById(`tool-${toolId}`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
        if (toolId === 'youtube') activeBtn.classList.add('bg-red-600', 'text-white', 'hover:bg-red-700');
        if (toolId === 'spotify') activeBtn.classList.add('bg-green-600', 'text-white', 'hover:bg-green-700');
        if (toolId === 'upscale') activeBtn.classList.add('bg-yellow-600', 'text-white', 'hover:bg-yellow-700');
    }
}


/**
 * Menampilkan status loading/error/sukses untuk fitur Tools.
 */
function updateToolStatus(tool, status, buttonText = 'Cari') {
    const toolId = tool.toLowerCase();
    const container = document.getElementById(`${toolId}-results`);
    const loading = document.getElementById(`${toolId}-loading`);
    const error = document.getElementById(`${toolId}-error`);
    const display = document.getElementById(`${toolId}-display`);
    const btn = document.getElementById(`${toolId}-search-btn`) || document.getElementById(`${toolId}-btn`);
    const btnTextElement = document.getElementById(`${toolId}-search-btn-text`) || document.getElementById(`${toolId}-btn-text`);

    if (!container) return;
    
    container.classList.remove('hidden');
    loading.classList.add('hidden');
    error.classList.add('hidden');
    display.classList.add('hidden');
    
    if (btn) btn.disabled = false;
    if (btnTextElement) btnTextElement.textContent = buttonText;

    if (status === 'loading') {
        loading.classList.remove('hidden');
        if (btn) btn.disabled = true;
        if (btnTextElement) btnTextElement.textContent = toolId === 'upscale' ? 'Memproses...' : 'Mencari...';
    } else if (status === 'error') {
        error.classList.remove('hidden');
    } else if (status === 'success') {
        display.classList.remove('hidden');
    }
}

/** Menyalin teks (URL) ke clipboard */
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.href || element.textContent;
    
    // Fallback aman untuk iFrame
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        alert('URL berhasil disalin!');
    } catch (err) {
        console.error('Gagal menyalin:', err);
        alert('Gagal menyalin URL. Silakan salin manual: ' + text);
    } finally {
        document.body.removeChild(textarea);
    }
}