document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    const btnYes = document.querySelector('.btn-yes');
    const btnNo = document.querySelector('.btn-no');
    const initialCover = document.getElementById('initialCover');
    const firstSlideContent = document.getElementById('firstSlideContent'); // Konten slide pertama

    let currentSlide = 0;

    // Fungsi untuk menampilkan slide tertentu
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });

        // Sembunyikan/tampilkan tombol navigasi untuk slide awal
        // Di dalam fungsi showSlide

        if (index === 0) {
            prevButton.classList.add('hidden');
            nextButton.classList.add('hidden'); // Diubah dari .remove menjadi .add

        } else {
            prevButton.classList.remove('hidden');
            nextButton.classList.remove('hidden');
        }
        if (index === slides.length - 1) {
            nextButton.classList.add('hidden');
        }
    }

    // Event listener untuk tombol Yes
    btnYes.addEventListener('click', () => {
        currentSlide = 1; // Pindah ke slide kedua setelah "Yes"
        showSlide(currentSlide);
    });

    // Event listener untuk tombol No (gerak acak)
    btnNo.addEventListener('mouseover', () => {
        const noButton = document.querySelector('.btn-no');
        const container = document.querySelector('.buttons'); // Kontainer tombol
        const containerRect = container.getBoundingClientRect();
        const noButtonRect = noButton.getBoundingClientRect();

        let newLeft, newTop;
        const maxAttempts = 100; // Mencegah loop tak terbatas
        let attempts = 0;

        do {
            newLeft = Math.random() * (containerRect.width - noButtonRect.width);
            newTop = Math.random() * (containerRect.height - noButtonRect.height);
            attempts++;
            if (attempts > maxAttempts) break; // Keluar jika terlalu banyak percobaan
        } while (
            // Pastikan tombol tidak terlalu dekat dengan tepi dan tidak tumpang tindih dengan tombol Yes
            newLeft < 10 || newTop < 10 ||
            newLeft > containerRect.width - noButtonRect.width - 10 ||
            newTop > containerRect.height - noButtonRect.height - 10 ||
            (newLeft < btnYes.offsetLeft + btnYes.offsetWidth + 20 &&
             newLeft + noButtonRect.width > btnYes.offsetLeft - 20 &&
             newTop < btnYes.offsetTop + btnYes.offsetHeight + 20 &&
             newTop + noButtonRect.height > btnYes.offsetTop - 20)
        );
        
        noButton.style.position = 'absolute';
        noButton.style.left = `${newLeft}px`;
        noButton.style.top = `${newTop}px`;
    });

    // Event listener untuk tombol Next
    nextButton.addEventListener('click', () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    });

    // Event listener untuk tombol Previous
    prevButton.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    });

    // Event listener untuk dot navigasi
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // --- Fungsionalitas Cover Amplop ---
    initialCover.addEventListener('click', () => {
        initialCover.classList.add('fade-out'); // Mulai animasi fade out

        // Setelah animasi selesai, sembunyikan cover dan tampilkan slide pertama
        initialCover.addEventListener('transitionend', () => {
            initialCover.style.display = 'none'; // Sembunyikan sepenuhnya
            firstSlideContent.classList.add('active'); // Tampilkan konten slide pertama
            showSlide(0); // Pastikan navigasi diatur ke slide 0
        }, { once: true }); // Pastikan event listener hanya dijalankan sekali
    });

    // PENTING: Awalnya hanya tampilkan cover, konten slide pertama disembunyikan
    // Karena kita memakai cover interaktif, kita tidak memanggil showSlide(0) di awal DOMContentLoaded
    // showSlide(0); // Ini TIDAK dipanggil lagi di awal
    
    // Pastikan slide pertama disembunyikan sampai cover dibuka
    firstSlideContent.classList.remove('active');
});