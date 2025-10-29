// Pop-up alert saat tombol diklik
document.getElementById('alertButton').addEventListener('click', function() {
    alert('Ini adalah motor favorit hari ini! 🏍️');
});

// Validasi form sederhana
document.getElementById('contactForm').addEventListener('submit', function(e) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name === '' || email === '') {
        alert('Semua field harus diisi!');
        e.preventDefault(); // mencegah form submit
    } else {
        alert(`Terima kasih, ${name}! Form berhasil dikirim.`);
    }
});
