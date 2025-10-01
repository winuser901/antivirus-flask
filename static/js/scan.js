const scanSteps = [
    { text: 'Memindai file sistem...', files: 1250 },
    { text: 'Memeriksa registry Windows...', files: 2480 },
    { text: 'Menganalisis proses aktif...', files: 3650 },
    { text: 'Memeriksa memori...', files: 4820 },
    { text: 'Mendeteksi ancaman tersembunyi...', files: 5950 },
    { text: 'Memvalidasi signature virus...', files: 7100 },
    { text: 'Menyelesaikan pemindaian...', files: 8456 }
];

let currentStep = 0;
let threatsFound = 0;

function startScan() {
    const scanStatus = document.getElementById('scanStatus');
    const scanProgress = document.getElementById('scanProgress');
    
    scanStatus.style.display = 'none';
    scanProgress.style.display = 'block';
    
    currentStep = 0;
    threatsFound = 0;
    
    runScanStep();
}

function runScanStep() {
    if (currentStep >= scanSteps.length) {
        completeScan();
        return;
    }
    
    const step = scanSteps[currentStep];
    const progress = ((currentStep + 1) / scanSteps.length) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('scanDetail').textContent = step.text;
    document.getElementById('filesScanned').textContent = step.files;
    
    if (currentStep === 4) {
        threatsFound = Math.floor(Math.random() * 3) + 3;
        document.getElementById('threatsFound').textContent = threatsFound;
    }
    
    currentStep++;
    
    setTimeout(runScanStep, 1500);
}

function completeScan() {
    fetch('/api/scan', {
        method: 'POST'
    })
    .then(response => response.json())
    .then(data => {
        const scanProgress = document.getElementById('scanProgress');
        const scanResults = document.getElementById('scanResults');
        
        scanProgress.style.display = 'none';
        scanResults.style.display = 'block';
        
        const resultsIcon = document.getElementById('resultsIcon');
        const resultsTitle = document.getElementById('resultsTitle');
        const resultsMessage = document.getElementById('resultsMessage');
        
        if (data.threats_found > 0) {
            resultsIcon.textContent = '⚠️';
            resultsTitle.textContent = 'Ancaman Terdeteksi!';
            resultsMessage.textContent = `Ditemukan ${data.threats_found} ancaman di sistem Anda. Klik tombol di bawah untuk melihat detail dan menghapusnya.`;
        } else {
            resultsIcon.textContent = '✅';
            resultsTitle.textContent = 'Sistem Aman!';
            resultsMessage.textContent = 'Tidak ada ancaman ditemukan di sistem Anda.';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Terjadi kesalahan saat pemindaian', 'error');
    });
}

function resetScan() {
    const scanStatus = document.getElementById('scanStatus');
    const scanProgress = document.getElementById('scanProgress');
    const scanResults = document.getElementById('scanResults');
    
    scanResults.style.display = 'none';
    scanProgress.style.display = 'none';
    scanStatus.style.display = 'block';
    
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('filesScanned').textContent = '0';
    document.getElementById('threatsFound').textContent = '0';
}
