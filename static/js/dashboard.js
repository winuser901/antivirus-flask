function removeThreat(threatId) {
    const card = document.getElementById(`threat-${threatId}`);
    
    if (confirm('Apakah Anda yakin ingin menghapus ancaman ini?')) {
        card.style.animation = 'fadeOut 0.5s ease-out';
        
        fetch(`/api/remove-threat/${threatId}`, {
            method: 'POST'
        })
        .then(response => response.json())
        .then(data => {
            setTimeout(() => {
                card.remove();
                
                if (data.remaining_threats === 0) {
                    location.reload();
                }
                
                showNotification('Ancaman berhasil dihapus!', 'success');
            }, 500);
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Terjadi kesalahan saat menghapus ancaman', 'error');
        });
    }
}

function removeAllThreats() {
    if (confirm('Apakah Anda yakin ingin menghapus semua ancaman?')) {
        const threatsList = document.getElementById('threatsList');
        threatsList.style.animation = 'fadeOut 0.5s ease-out';
        
        fetch('/api/remove-all', {
            method: 'POST'
        })
        .then(response => response.json())
        .then(data => {
            setTimeout(() => {
                location.reload();
            }, 500);
            
            showNotification(data.message, 'success');
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Terjadi kesalahan saat menghapus ancaman', 'error');
        });
    }
}

const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
`;
document.head.appendChild(fadeOutStyle);
