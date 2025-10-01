function purchasePlan(planType) {
    const planNames = {
        'annual': 'Premium Tahunan (Rp75.000/tahun)',
        'lifetime': 'Premium Seumur Hidup (Rp99.000)'
    };
    
    const message = `Terima kasih atas minat Anda pada paket ${planNames[planType]}!\n\nFitur pembelian akan tersedia di versi resmi aplikasi. Saat ini aplikasi IspyoShield adalah prototipe edukasi untuk pembelajaran.\n\nAnda tetap dapat menggunakan semua fitur versi gratis untuk mempelajari cara kerja aplikasi keamanan digital.`;
    
    alert(message);
    
    showNotification('Fitur pembelian akan tersedia di versi resmi', 'success');
}
