/* =========================================================
   PART 1 & 2: VARIABEL & FUNGSI HERO SLIDER UTAMA
========================================================= */
const heroTrack = document.querySelector('.slider-track');
const heroNextBtn = document.querySelector('.next-btn');
const heroPrevBtn = document.querySelector('.prev-btn');
const heroDots = document.querySelectorAll('.dot');
const totalHeroSlides = document.querySelectorAll('.slide').length;

let heroIsMoving = false;
let currentHeroIndex = 0;

function updateHeroDots() {
    if (!heroDots.length) return;
    heroDots.forEach(dot => dot.classList.remove('active'));
    heroDots[currentHeroIndex].classList.add('active');
}

/* =========================================================
   PART 3: LOGIKA LOMPAT SLIDE & KLIK TITIK INDIKATOR
========================================================= */
if (heroTrack) {
    
    // Fungsi khusus saat Titik (Dot) diklik
    heroDots.forEach((dot, targetIndex) => {
        dot.addEventListener('click', () => {
            if (heroIsMoving || targetIndex === currentHeroIndex) return;
            heroIsMoving = true;
            
            let diff = targetIndex - currentHeroIndex;
            
            // KUNCI SINKRONISASI: Ubah bentuk dot SEKARANG JUGA sebelum gambar bergeser
            currentHeroIndex = targetIndex;
            updateHeroDots();
            
            // Jika foto tujuan ada di depan (Geser ke Kiri)
            if (diff > 0) {
                // Kecepatan diatur 0.6s agar sama dengan kecepatan elastis CSS dot
                heroTrack.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
                heroTrack.style.transform = `translateX(-${diff * 100}%)`;
                
                setTimeout(() => {
                    heroTrack.style.transition = "none";
                    for(let i=0; i<diff; i++) {
                        heroTrack.appendChild(heroTrack.firstElementChild);
                    }
                    heroTrack.style.transform = "translateX(0)";
                    heroIsMoving = false;
                }, 600); // 600ms = 0.6s
            } 
            // Jika foto tujuan ada di belakang (Geser ke Kanan)
            else {
                let absDiff = Math.abs(diff);
                heroTrack.style.transition = "none";
                for(let i=0; i<absDiff; i++) {
                    heroTrack.prepend(heroTrack.lastElementChild);
                }
                heroTrack.style.transform = `translateX(-${absDiff * 100}%)`;
                
                setTimeout(() => {
                    heroTrack.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
                    heroTrack.style.transform = "translateX(0)";
                }, 20);
                
                setTimeout(() => {
                    heroIsMoving = false;
                }, 620);
            }
        });
    });

    // Event Listener Tombol Kanan (Next)
    if (heroNextBtn) {
        heroNextBtn.addEventListener('click', () => {
            if (heroIsMoving) return;
            heroIsMoving = true;

            // KUNCI SINKRONISASI UNTUK TOMBOL PANAH
            currentHeroIndex = (currentHeroIndex + 1) % totalHeroSlides;
            updateHeroDots();

            heroTrack.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
            heroTrack.style.transform = `translateX(-100%)`;

            setTimeout(() => {
                heroTrack.style.transition = "none";
                heroTrack.appendChild(heroTrack.firstElementChild);
                heroTrack.style.transform = "translateX(0)";
                heroIsMoving = false;
            }, 600);
        });
    }

    // Event Listener Tombol Kiri (Prev)
    if (heroPrevBtn) {
        heroPrevBtn.addEventListener('click', () => {
            if (heroIsMoving) return;
            heroIsMoving = true;

            // KUNCI SINKRONISASI UNTUK TOMBOL PANAH
            currentHeroIndex = (currentHeroIndex - 1 + totalHeroSlides) % totalHeroSlides;
            updateHeroDots();

            heroTrack.style.transition = "none";
            heroTrack.prepend(heroTrack.lastElementChild);
            heroTrack.style.transform = `translateX(-100%)`;

            setTimeout(() => {
                heroTrack.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
                heroTrack.style.transform = "translateX(0)";
            }, 20);

            setTimeout(() => {
                heroIsMoving = false;
            }, 620);
        });
    }

    // Autoplay tiap 4 detik
    setInterval(() => {
        if (!heroIsMoving && heroNextBtn) {
            heroNextBtn.click();
        }
    }, 4000);
}

/* =========================================================
   PART 4: SLIDER KOTAK - INFINITE CONVEYOR BELT
========================================================= */
const trackConveyor = document.querySelector('.thumb-track');
const btnNext = document.querySelector('.thumb-next');
const btnPrev = document.querySelector('.thumb-prev');

// Mencegah klik terlalu cepat yang bikin animasi error
let isMoving = false;

if (trackConveyor && btnNext && btnPrev) {

    // Tombol Kanan (Next)
    btnNext.addEventListener('click', () => {
        if (isMoving) return;
        isMoving = true;

        const item = document.querySelector('.box-item');
        const gap = window.innerWidth <= 768 ? 10 : 20; // Deteksi PC / HP
        const moveDistance = item.offsetWidth + gap;

        // Berikan animasi geser ke kiri
        trackConveyor.style.transition = "transform 0.4s ease-in-out";
        trackConveyor.style.transform = `translateX(-${moveDistance}px)`;

        // Setelah selesai geser, pindahkan elemen pertama ke paling belakang
        setTimeout(() => {
            trackConveyor.style.transition = "none";
            trackConveyor.appendChild(trackConveyor.firstElementChild);
            trackConveyor.style.transform = "translateX(0)";
            isMoving = false;
        }, 400); // 400ms sesuai dengan waktu transition
    });

    // Tombol Kiri (Prev)
    btnPrev.addEventListener('click', () => {
        if (isMoving) return;
        isMoving = true;

        const item = document.querySelector('.box-item');
        const gap = window.innerWidth <= 768 ? 10 : 20;
        const moveDistance = item.offsetWidth + gap;

        // Pindahkan elemen terakhir ke paling depan TANPA animasi dulu
        trackConveyor.style.transition = "none";
        trackConveyor.prepend(trackConveyor.lastElementChild);
        trackConveyor.style.transform = `translateX(-${moveDistance}px)`;

        // Berikan jeda super singkat, lalu hidupkan animasi geser ke kanan
        setTimeout(() => {
            trackConveyor.style.transition = "transform 0.4s ease-in-out";
            trackConveyor.style.transform = "translateX(0)";
        }, 20); // Jeda singkat agar browser merekam posisi awal

        setTimeout(() => {
            isMoving = false;
        }, 420);
    });
}
/* =========================================================
   PART 4B: LOGIKA PERGERAKAN SLIDER BERPUTAR (JS LOOP)
========================================================= */
// 2. Fungsi Menghitung Lebar dan Posisi Awal
function initializeThumbSlider() {
    if(!thumbCarousel) return;
    
    // Hitung lebar item (width PC/HP + gap PC/HP)
    const currentGap = window.innerWidth <= 768 ? 10 : 20;
    thumbItemWidth = thumbItems[0].offsetWidth + currentGap;
    
    // Beri offset awal agar item asli yang muncul pertama (melewati kloning)
    thumbCarousel.style.transition = 'none';
    thumbCarousel.style.transform = `translateX(-${numClones * thumbItemWidth}px)`;
}

// 3. Fungsi Inti Pergerakan Slider
function moveThumbSlider(index, withAnimation = true) {
    thumbIndex = index;
    const offset = -(numClones * thumbItemWidth) - (thumbIndex * thumbItemWidth);

    if (withAnimation) {
        thumbCarousel.style.transition = 'transform 0.5s ease-in-out';
    } else {
        thumbCarousel.style.transition = 'none';
    }

    thumbCarousel.style.transform = `translateX(${offset}px)`;

    // 4. Logika Lompatan "Ajaib" Infinite Loop
    if (withAnimation) {
        // Tunggu transisi selesai sebelum melompat instan
        setTimeout(() => {
            if (thumbIndex >= totalThumbItems) {
                // Mencapai item kloning terakhir -> Lompat instan ke item asli pertama
                moveThumbSlider(0, false);
            } else if (thumbIndex < 0) {
                // Mencapai item kloning pertama -> Lompat instan ke item asli terakhir
                moveThumbSlider(totalThumbItems - 1, false);
            }
        }, 500); // Harus sama dengan transition duration di CSS
    }
}

// Jalankan fungsi inisialisasi saat load dan resize
window.addEventListener('load', initializeThumbSlider);
window.addEventListener('resize', initializeThumbSlider);

// Event Listener untuk Tombol Panah
if (thumbNext && thumbPrev) {
    thumbNext.addEventListener('click', () => {
        // Pindah ke item selanjutnya
        moveThumbSlider(thumbIndex + 1);
    });

    thumbPrev.addEventListener('click', () => {
        // Pindah ke item sebelumnya
        moveThumbSlider(thumbIndex - 1);
    });
}
