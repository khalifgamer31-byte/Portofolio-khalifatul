// Menambahkan efek interaktif pada gambar proyek
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach((card, index) => {
        // Efek muncul bergantian (staggered animation)
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index);

        // Klik untuk memperbesar gambar (sederhana)
        card.addEventListener('click', () => {
            alert('Membuka detail project ke-' + (index + 1));
        });
    });

    // Membuat partikel bintang secara dinamis untuk background
    const starContainer = document.getElementById('stars');
    let shadows = "";
    for(let i = 0; i < 700; i++) {
        shadows += `${Math.random() * 2000}px ${Math.random() * 2000}px #FFF${i < 699 ? ',' : ''}`;
    }
    starContainer.style.boxShadow = shadows;
});