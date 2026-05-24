/* ===== Image Gallery Application ===== */
class ImageGallery {
    constructor() {
        // Gallery Configuration
        this.images = [
            {
                id: 1,
                title: 'Mountain Serenity',
                src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
                category: 'landscape',
                description: 'Majestic mountain landscape with golden hour lighting'
            },
            {
                id: 2,
                title: 'Urban Architecture',
                src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop',
                category: 'urban',
                description: 'Modern city architecture and design elements'
            },
            {
                id: 3,
                title: 'Wild Eagle',
                src: 'https://images.unsplash.com/photo-1444464666175-1642a9ff1fa3?w=500&h=500&fit=crop',
                category: 'animals',
                description: 'Powerful eagle in its natural habitat'
            },
            {
                id: 4,
                title: 'Forest Path',
                src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
                category: 'nature',
                description: 'Serene forest trail with beautiful greenery'
            },
            {
                id: 5,
                title: 'Ocean Waves',
                src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop',
                category: 'landscape',
                description: 'Powerful ocean waves under blue sky'
            },
            {
                id: 6,
                title: 'City Lights',
                src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop',
                category: 'urban',
                description: 'Bustling city streets at night with vibrant lights'
            },
            {
                id: 7,
                title: 'Butterfly Paradise',
                src: 'https://images.unsplash.com/photo-1526336024174-c3a7ac86a8d4?w=500&h=500&fit=crop',
                category: 'animals',
                description: 'Colorful butterfly on flower petals'
            },
            {
                id: 8,
                title: 'Sunset Flowers',
                src: 'https://images.unsplash.com/photo-1490957014055-8a88e1d13d14?w=500&h=500&fit=crop',
                category: 'nature',
                description: 'Beautiful wildflowers during sunset'
            },
            {
                id: 9,
                title: 'Mountain Lake',
                src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
                category: 'landscape',
                description: 'Crystal clear mountain lake reflection'
            },
            {
                id: 10,
                title: 'Street Photography',
                src: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&h=500&fit=crop',
                category: 'urban',
                description: 'Candid street photography with human elements'
            },
            {
                id: 11,
                title: 'Wildlife Encounter',
                src: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=500&h=500&fit=crop',
                category: 'animals',
                description: 'Majestic lion in the savanna'
            },
            {
                id: 12,
                title: 'Morning Dew',
                src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=500&fit=crop',
                category: 'nature',
                description: 'Nature\'s beauty with morning dew drops'
            }
        ];

        // DOM Elements
        this.galleryGrid = document.getElementById('galleryGrid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxTitle = document.getElementById('lightboxTitle');
        this.lightboxCategory = document.getElementById('lightboxCategory');
        this.lightboxDescription = document.getElementById('lightboxDescription');
        this.closeLightbox = document.getElementById('closeLightbox');
        this.prevImage = document.getElementById('prevImage');
        this.nextImage = document.getElementById('nextImage');
        this.currentImageSpan = document.getElementById('currentImage');
        this.totalImagesSpan = document.getElementById('totalImages');

        // State
        this.currentFilter = 'all';
        this.currentLightboxIndex = 0;
        this.filteredImages = [...this.images];
        this.touchStartX = 0;
        this.touchEndX = 0;

        this.init();
    }

    /* ===== Initialization ===== */
    init() {
        this.renderGallery();
        this.attachEventListeners();
        this.totalImagesSpan.textContent = this.images.length;
    }

    /* ===== Event Listeners ===== */
    attachEventListeners() {
        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });

        // Lightbox controls
        this.closeLightbox.addEventListener('click', () => this.closeLightboxModal());
        this.prevImage.addEventListener('click', () => this.showPreviousImage());
        this.nextImage.addEventListener('click', () => this.showNextImage());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch/Swipe support
        this.lightbox.addEventListener('touchstart', (e) => this.handleTouchStart(e), false);
        this.lightbox.addEventListener('touchend', (e) => this.handleTouchEnd(e), false);

        // Close lightbox on overlay click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightboxModal();
            }
        });
    }

    /* ===== Gallery Rendering ===== */
    renderGallery() {
        this.galleryGrid.innerHTML = '';

        if (this.filteredImages.length === 0) {
            this.galleryGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;"><p>No images found in this category.</p></div>';
            return;
        }

        this.filteredImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${image.src}" alt="${image.title}" loading="lazy">
                <div class="gallery-overlay">
                    <div class="overlay-icon">
                        <i class="fas fa-search-plus"></i>
                    </div>
                    <div class="overlay-title">${image.title}</div>
                    <div class="overlay-category">${image.category}</div>
                </div>
            `;

            galleryItem.addEventListener('click', () => this.openLightbox(index));
            this.galleryGrid.appendChild(galleryItem);
        });
    }

    /* ===== Filtering Logic ===== */
    handleFilter(event) {
        const filter = event.target.dataset.filter;
        this.currentFilter = filter;

        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Filter images
        if (filter === 'all') {
            this.filteredImages = [...this.images];
        } else {
            this.filteredImages = this.images.filter(img => img.category === filter);
        }

        this.renderGallery();
        this.animateGallery();
    }

    /* ===== Lightbox Functions ===== */
    openLightbox(index) {
        this.currentLightboxIndex = index;
        this.updateLightboxContent();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightboxModal() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    updateLightboxContent() {
        const image = this.filteredImages[this.currentLightboxIndex];
        this.lightboxImage.src = image.src;
        this.lightboxImage.alt = image.title;
        this.lightboxTitle.textContent = image.title;
        this.lightboxCategory.textContent = `Category: ${image.category.toUpperCase()}`;
        this.lightboxDescription.textContent = image.description;
        this.currentImageSpan.textContent = this.currentLightboxIndex + 1;
    }

    showNextImage() {
        this.currentLightboxIndex = (this.currentLightboxIndex + 1) % this.filteredImages.length;
        this.updateLightboxContent();
    }

    showPreviousImage() {
        this.currentLightboxIndex = (this.currentLightboxIndex - 1 + this.filteredImages.length) % this.filteredImages.length;
        this.updateLightboxContent();
    }

    /* ===== Keyboard Navigation ===== */
    handleKeyboard(event) {
        if (!this.lightbox.classList.contains('active')) return;

        switch (event.key) {
            case 'ArrowRight':
                this.showNextImage();
                break;
            case 'ArrowLeft':
                this.showPreviousImage();
                break;
            case 'Escape':
                this.closeLightboxModal();
                break;
        }
    }

    /* ===== Touch/Swipe Navigation ===== */
    handleTouchStart(event) {
        this.touchStartX = event.changedTouches[0].screenX;
    }

    handleTouchEnd(event) {
        this.touchEndX = event.changedTouches[0].screenX;
        this.handleSwipe();
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const difference = this.touchStartX - this.touchEndX;

        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Swiped left - show next image
                this.showNextImage();
            } else {
                // Swiped right - show previous image
                this.showPreviousImage();
            }
        }
    }

    /* ===== Animation ===== */
    animateGallery() {
        const items = document.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = `fadeIn 0.6s ease ${index * 0.1}s forwards`;
            }, 10);
        });
    }
}

/* ===== Initialize Gallery on DOM Ready ===== */
document.addEventListener('DOMContentLoaded', () => {
    const gallery = new ImageGallery();

    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add loading state for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

/* ===== Accessibility Enhancements ===== */
document.addEventListener('keydown', (e) => {
    // Close lightbox with Escape key
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

/* ===== Lazy Loading for Performance ===== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ===== Performance: Debounce Scroll Events ===== */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('resize', debounce(() => {
    // Handle resize events
    const gallery = document.querySelector('.gallery-grid');
    if (gallery) {
        gallery.style.opacity = '1';
    }
}, 250));

/* ===== Preload Next/Prev Images ===== */
function preloadImage(src) {
    const img = new Image();
    img.src = src;
}

// Preload adjacent images for faster lightbox navigation
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const galleryItems = document.querySelectorAll('.gallery-item img');
        galleryItems.forEach((img, index) => {
            if (index < 3) {
                preloadImage(img.src);
            }
        });
    }, 1000);
});
