
// Gallery Data
const galleryItems = [
    {
        src: 'images/convention-gallery/hall-wide-stage.jpg',
        category: ['convention', 'interior'],
        alt: 'Wide View of Convention Hall with Stage',
        size: 'large'
    },
    {
        src: 'images/convention-gallery/centre-ext-side.jpg',
        category: ['convention', 'exterior'],
        alt: 'Convention Centre Side View',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/hall-interior-wide.jpg',
        category: ['convention', 'interior'],
        alt: 'Expansive Hall Interior',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/centre-facade-day.jpg',
        category: ['convention', 'exterior'],
        alt: 'Convention Centre Main Facade',
        size: 'large'
    },
    {
        src: 'images/convention-gallery/lobby-entrance.jpg',
        category: ['convention', 'interior'],
        alt: 'Elegant Lobby Entrance',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/hall-balcony-view.jpg',
        category: ['convention', 'interior'],
        alt: 'View from Hall Balcony',
        size: 'large'
    },
    {
        src: 'images/convention-gallery/hall-seating-view.jpg',
        category: ['convention', 'interior'],
        alt: 'Convention Seating Arrangement',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/chandelier-feature.jpg',
        category: ['convention', 'interior'],
        alt: 'Grand Chandelier Feature',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/hall-interior-1.jpg',
        category: ['convention', 'interior'],
        alt: 'Grand Convention Hall Interior',
        size: 'large'
    },
    {
        src: 'images/convention-gallery/hall-interior-2.jpg',
        category: ['convention', 'interior'],
        alt: 'Modern Event Seating',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/centre-exterior-1.jpg',
        category: ['convention', 'exterior'],
        alt: 'Sreelakshmi Park Main Entrance',
        size: 'normal'
    },
    {
        src: 'images/convention-gallery/centre-exterior-2.jpg',
        category: ['convention', 'exterior'],
        alt: 'Premium Convention Centre Facade',
        size: 'large'
    },
    {
        src: 'images/convention-gallery/hall-interior-3.jpg',
        category: ['convention', 'interior'],
        alt: 'Grand Hall Layout',
        size: 'normal'
    },
    {
        src: 'images/real-hall-1.jpg',
        category: ['convention', 'interior'],
        alt: 'Grand Convention Hall',
        size: 'large'
    },
    {
        src: 'images/real-ext-day.jpg',
        category: ['convention', 'exterior'],
        alt: 'Sreelakshmi Park Exterior',
        size: 'normal'
    },
    {
        src: 'images/real-chandelier.jpg',
        category: ['convention', 'interior'],
        alt: 'Elegant Chandelier',
        size: 'normal'
    },
    {
        src: 'images/real-ext-night.jpg',
        category: ['convention', 'exterior'],
        alt: 'Night View',
        size: 'large'
    },
    {
        src: 'images/real-hall-2.jpg',
        category: ['convention', 'interior'],
        alt: 'Convention Interior',
        size: 'normal'
    },
    {
        src: 'images/hotel-gallery/room-view-1.jpg',
        category: ['hotel', 'interior'],
        alt: 'Premium Hotel Suite',
        size: 'large'
    },
    {
        src: 'images/hotel-gallery/lobby-overview.jpg',
        category: ['hotel', 'interior'],
        alt: 'Hotel Lobby Overview',
        size: 'normal'
    },
    {
        src: 'images/hotel-gallery/restaurant-interior.jpg',
        category: ['hotel', 'dining', 'interior'],
        alt: 'Restaurant Interior',
        size: 'normal'
    },
    {
        src: 'images/hotel-gallery/room-view-2.jpg',
        category: ['hotel', 'interior'],
        alt: 'Executive Room View',
        size: 'large'
    },
    {
        src: 'images/hotel-gallery/banquet-hall.jpg',
        category: ['hotel', 'interior'],
        alt: 'Hotel Banquet Hall',
        size: 'normal'
    },
    {
        src: 'images/hotel-gallery/dining-close-up.jpg',
        category: ['hotel', 'dining', 'interior'],
        alt: 'Hotel Dining Detail',
        size: 'normal'
    },
    {
        src: 'images/hotel-gallery/hotel-exterior-wide.jpg',
        category: ['hotel', 'exterior'],
        alt: 'Hotel Sreelakshmi Park Wide Exterior',
        size: 'large'
    }
];

document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Gallery Logic ---
    const galleryGrid = document.querySelector('.gallery-grid');
    const mainFilters = document.querySelectorAll('.filter-main');
    const subFilters = document.querySelectorAll('.filter-sub');

    let currentMain = 'all';
    let currentSub = 'all';

    // Function to render gallery
    function renderGallery() {
        if (!galleryGrid) return;

        galleryGrid.innerHTML = ''; // Clear current

        // Filter items
        const filteredItems = galleryItems.filter(item => {
            const matchesMain = currentMain === 'all' || (Array.isArray(item.category) ? item.category.includes(currentMain) : item.category === currentMain);
            const matchesSub = currentSub === 'all' || (Array.isArray(item.category) ? item.category.includes(currentSub) : item.category === currentSub);

            return matchesMain && matchesSub;
        });

        // Add items to DOM with animation delay
        filteredItems.forEach((item, index) => {
            const div = document.createElement('div');
            const className = item.size === 'large' ? 'gallery-item-large' : 'gallery-item';
            div.className = className;

            div.style.opacity = '0';
            div.style.transform = 'scale(0.9)';

            div.innerHTML = `<img src="${item.src}" alt="${item.alt}">`;
            div.addEventListener('click', () => openLightbox(item.src));

            galleryGrid.appendChild(div);

            setTimeout(() => {
                div.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                div.style.opacity = '1';
                div.style.transform = 'scale(1)';
            }, index * 50);
        });
    }

    // Event Listeners for Main Filters
    mainFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            mainFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMain = btn.getAttribute('data-main');
            renderGallery();
        });
    });

    // Event Listeners for Sub Filters
    subFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            subFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSub = btn.getAttribute('data-sub');
            renderGallery();
        });
    });

    // Initial Render
    renderGallery();


    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    window.openLightbox = function (src) { // Exposed if needed, but local usage preferred
        if (lightbox && lightboxImg) {
            lightbox.style.display = 'flex';
            lightboxImg.src = src;
            setTimeout(() => {
                lightbox.classList.add('active');
            }, 10);
        }
    }

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            setTimeout(() => {
                lightbox.style.display = 'none';
            }, 300);
        }
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });


    // --- Modal Logic (Booking Popup) ---
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-modal');

    // Show modal after 2 seconds
    setTimeout(() => {
        openModal();
    }, 2000);

    function openModal() {
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        }
    }

    window.closeModal = function () {
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

});
