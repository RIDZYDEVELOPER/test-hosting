// Fungsi deteksi teks (simulasi heuristik)
function detectText() {
    const text = document.getElementById('textInput').value.trim();
    const resultDiv = document.getElementById('textResult');
    
    if (!text) {
        alert('Masukkan teks terlebih dahulu!');
        return;
    }
    
    // Heuristik sederhana: panjang teks, repetisi kata, pola bahasa
    const words = text.split(/\s+/);
    const uniqueWords = new Set(words);
    const repetitionScore = (words.length - uniqueWords.size) / words.length;
    const lengthScore = text.length > 500 ? 0.8 : 0.2; // Teks panjang lebih mungkin AI
    const aiScore = (repetitionScore * 0.5 + lengthScore * 0.5) * 100;
    
    let resultClass, message;
    if (aiScore > 70) {
        resultClass = 'ai';
        message = `Kemungkinan AI: ${aiScore.toFixed(1)}% (Teks terlihat seperti generated oleh AI)`;
    } else if (aiScore < 30) {
        resultClass = 'human';
        message = `Kemungkinan Manusia: ${(100 - aiScore).toFixed(1)}% (Teks terlihat alami)`;
    } else {
        resultClass = 'unknown';
        message = `Tidak yakin: ${aiScore.toFixed(1)}% AI (Perlu analisis lebih lanjut)`;
    }
    
    resultDiv.className = `result ${resultClass}`;
    resultDiv.textContent = message;
    resultDiv.style.display = 'block';
}

// Fungsi deteksi gambar (simulasi berdasarkan metadata)
function detectImage() {
    const fileInput = document.getElementById('imageInput');
    const resultDiv = document.getElementById('imageResult');
    
    if (!fileInput.files[0]) {
        alert('Pilih gambar terlebih dahulu!');
        return;
    }
    
    const file = fileInput.files[0];
    const sizeMB = file.size / (1024 * 1024);
    
    // Simulasi: Gambar besar atau resolusi tinggi lebih mungkin AI-generated
    let aiScore = 50; // Default
    if (sizeMB > 5) aiScore += 30; // File besar
    if (file.type.includes('png') || file.type.includes('webp')) aiScore += 20; // Format umum AI
    
    // Acak sedikit untuk variasi
    aiScore += Math.random() * 20 - 10;
    aiScore = Math.max(0, Math.min(100, aiScore));
    
    let resultClass, message;
    if (aiScore > 70) {
        resultClass = 'ai';
        message = `Kemungkinan AI: ${aiScore.toFixed(1)}% (Gambar terlihat seperti generated oleh AI)`;
    } else if (aiScore < 30) {
        resultClass = 'human';
        message = `Kemungkinan Manusia: ${(100 - aiScore).toFixed(1)}% (Gambar terlihat alami)`;
    } else {
        resultClass = 'unknown';
        message = `Tidak yakin: ${aiScore.toFixed(1)}% AI (Perlu analisis lebih lanjut)`;
    }
    
    resultDiv.className = `result ${resultClass}`;
    resultDiv.textContent = message;
    resultDiv.style.display = 'block';
}