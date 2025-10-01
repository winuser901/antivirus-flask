function activateLicense() {
    const licenseKey = document.getElementById('licenseKey').value.trim();
    
    if (!licenseKey) {
        showNotification('Mohon masukkan kode lisensi!', 'error');
        return;
    }
    
    const button = event.target;
    button.disabled = true;
    button.textContent = 'Mengaktifkan...';
    
    setTimeout(() => {
        fetch('/api/activate-license', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ license_key: licenseKey })
        })
        .then(response => response.json())
        .then(data => {
            showNotification(data.message, 'success');
            document.getElementById('licenseKey').value = '';
            button.disabled = false;
            button.textContent = 'Aktifkan Sekarang';
            
            setTimeout(() => {
                const cards = document.querySelectorAll('.premium-card');
                cards.forEach(card => {
                    const status = card.querySelector('.feature-status');
                    if (status) {
                        status.classList.remove('locked');
                        status.classList.add('unlocked');
                        status.innerHTML = '<span class="check-icon">✅</span><span>Aktif</span>';
                        status.style.background = '#d1fae5';
                        status.style.color = '#065f46';
                    }
                });
            }, 500);
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Terjadi kesalahan saat aktivasi', 'error');
            button.disabled = false;
            button.textContent = 'Aktifkan Sekarang';
        });
    }, 1000);
}
