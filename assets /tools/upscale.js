// File: assets/js/tools/upscale.js

/**
 * Menginisiasi event listener untuk Upscale
 */
function initUpscale() {
    document.getElementById('upscale-btn').addEventListener('click', handleUpscale);
}

/**
 * Logika utama untuk Upscale: Upload ke qu.ax -> Panggil API Upscale -> Tampilkan.
 */
async function handleUpscale() {
    const fileInput = document.getElementById('upscale-file');
    const file = fileInput.files[0];
    
    if (!file) {
        alert("Silakan pilih file gambar (JPG, PNG, atau WEBP).");
        return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
         alert("Hanya file JPG, PNG, atau WEBP yang didukung.");
        return;
    }

    updateToolStatus('upscale', 'loading', 'Upscale Gambar');

    try {
        // 1. Upload ke qu.ax (Client-side implementation)
        const imageUrl = await uploadToQuax(file);

        if (!imageUrl) {
            throw new Error("Gagal mengunggah gambar ke qu.ax.");
        }
        
        // 2. Panggil API Upscale
        const upscaleResult = await fetchUpscaleApi(imageUrl);

        if (upscaleResult) {
            displayUpscaleResult(upscaleResult);
            updateToolStatus('upscale', 'success', 'Upscale Gambar');
        } else {
            throw new Error("API Upscale gagal merespons atau memberikan hasil.");
        }

    } catch (error) {
        console.error("Kesalahan umum dalam upscaling:", error.message);
        updateToolStatus('upscale', 'error', 'Upscale Gambar');
    }
}

/** Langkah 1: Upload file ke qu.ax */
async function uploadToQuax(file) {
    const formData = new FormData();
    // Gunakan nama files[] sesuai permintaan endpoint qu.ax
    formData.append('files[]', file, file.name);

    try {
        const response = await fetch(CONFIG.API.QUAX_UPLOAD, {
            method: 'POST',
            body: formData,
        });
        
        const data = await response.json();

        if (data.success && data.files && data.files.length > 0) {
            return data.files[0].url; // Mengembalikan URL file yang diunggah
        }
    } catch (error) {
        console.error("Fetch error saat upload ke qu.ax:", error);
    }
    return null;
}

/** Langkah 2: Panggil API Upscale */
async function fetchUpscaleApi(imageUrl) {
    try {
        const response = await fetch(`${CONFIG.API.UPSCALE}?imageUrl=${encodeURIComponent(imageUrl)}`);
        const data = await response.json();
        
        if (data.status && data.result?.imageUrl) {
            return data.result;
        }
    } catch (error) {
        console.error("Error Upscale API:", error);
    }
    return null;
}

/** Menampilkan hasil upscale ke UI */
function displayUpscaleResult(result) {
    document.getElementById('upscale-output-image').src = result.imageUrl;
    document.getElementById('upscale-size').textContent = result.size;
    document.getElementById('upscale-url-link').href = result.imageUrl;
    document.getElementById('upscale-url-link').textContent = "Klik untuk melihat URL Gambar";
}