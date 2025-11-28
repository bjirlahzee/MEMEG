// File: assets/js/tools/spotifyPlay.js

/**
 * Menginisiasi event listener untuk Spotify Play
 */
function initSpotifyPlay() {
    document.getElementById('spotify-search-btn').addEventListener('click', handleSpotifyPlay);
}

/**
 * Logika utama untuk memanggil API Spotify Play.
 */
async function handleSpotifyPlay() {
    const query = document.getElementById('spotify-query').value.trim();
    if (!query) {
        alert("Masukkan judul lagu Spotify.");
        return;
    }

    updateToolStatus('spotify', 'loading', 'Cari & Putar');
    
    try {
        const url = `${CONFIG.API.SPOTIFY_PLAY}?query=${encodeURIComponent(query)}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.status && data.result) {
            const res = data.result;
            const result = {
                title: res.title,
                artist: `Artis: ${res.artists}`,
                album: `Album: ${res.album} (${res.release_date})`,
                cover: res.image,
                audioUrl: res.download, // WAJIB: Menggunakan download URL
                externalUrl: res.external_url
            };
            displayMusicResult('spotify', result);
            updateToolStatus('spotify', 'success', 'Cari & Putar');
        } else {
            updateToolStatus('spotify', 'error', 'Cari & Putar');
        }
    } catch (error) {
        console.error("Error Spotify API:", error);
        updateToolStatus('spotify', 'error', 'Cari & Putar');
    }
}

// Catatan: Fungsi displayMusicResult di-share dengan youtubePlay.js.
// Pastikan Anda memuat kedua file JS (youtubePlay.js dan spotifyPlay.js)
// SETELAH file main.js di index.html.