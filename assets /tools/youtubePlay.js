// File: assets/js/tools/youtubePlay.js

/**
 * Menginisiasi event listener untuk YouTube Play
 */
function initYouTubePlay() {
    document.getElementById('youtube-search-btn').addEventListener('click', handleYouTubePlay);
}

/**
 * Logika utama untuk memanggil API YouTube Play.
 */
async function handleYouTubePlay() {
    const query = document.getElementById('youtube-query').value.trim();
    if (!query) {
        alert("Masukkan judul lagu YouTube.");
        return;
    }

    updateToolStatus('youtube', 'loading', 'Cari & Putar');
    
    try {
        const url = `${CONFIG.API.YOUTUBE_PLAY}?q=${encodeURIComponent(query)}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success && data.result?.metadata) {
            const meta = data.result.metadata;
            const result = {
                title: meta.title,
                channel: `Channel: ${meta.channel}`,
                duration: `Durasi: ${meta.duration}`,
                cover: meta.cover,
                audioUrl: data.result.downloadUrl, // WAJIB: Menggunakan downloadUrl
                videoUrl: meta.url
            };
            displayMusicResult('youtube', result);
            updateToolStatus('youtube', 'success', 'Cari & Putar');
        } else {
            updateToolStatus('youtube', 'error', 'Cari & Putar');
        }
    } catch (error) {
        console.error("Error YouTube API:", error);
        updateToolStatus('youtube', 'error', 'Cari & Putar');
    }
}

/**
 * Menampilkan hasil musik ke UI (dipanggil juga oleh spotifyPlay.js)
 * Catatan: Karena ini adalah fungsi shared, idealnya ditaruh di main.js atau utilities.js. 
 * Namun, karena permintaan dipisah, kita letakkan di sini sebagai contoh.
 */
function displayMusicResult(source, data) {
    const player = document.getElementById(`${source}-player`);
    document.getElementById(`${source}-title`).textContent = data.title;
    document.getElementById(`${source}-cover`).src = data.cover || 'https://placehold.co/150x150/cccccc/ffffff?text=NO+COVER';
    player.src = data.audioUrl;
    player.load(); // Memuat audio baru

    if (source === 'youtube') {
        document.getElementById('youtube-channel').textContent = data.channel;
        document.getElementById('youtube-duration').textContent = data.duration;
        document.getElementById('youtube-url').href = data.videoUrl;
    } else if (source === 'spotify') {
        document.getElementById('spotify-artist').textContent = data.artist;
        document.getElementById('spotify-album').textContent = data.album;
        document.getElementById('spotify-url').href = data.externalUrl;
    }
}