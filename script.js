// ==========================================
// ROYAL WEDDING - SCRIPT.JS
// All interactivity & logic
// ==========================================

// Global State
let audioCtx = null;
let isPlaying = false;
let petals = [];
let animationId = null;
let lastFrameTime = 0;
let countdownInterval = null;
let currentLightboxIndex = 0;
const TARGET_FPS = 30;
const FRAME_INTERVAL = 1000 / TARGET_FPS;

// DOM Elements Cache
const elements = {};

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    // Cache DOM elements
    cacheElements();

    // Detect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) document.body.classList.add('reduce-motion');

    // Initialize all modules
    injectConfig();
    initCountdown();
    initPetals(prefersReducedMotion);
    initScrollReveal();
    initGallery();
    initLightbox();
    initSmoothScroll();

    // Setup event listeners
    setupEventListeners();

    console.log('🎉 Royal Wedding Invitation Loaded Successfully');
});

// ==========================================
// DOM CACHING
// ==========================================
function cacheElements() {
    const ids = [
        'envelope-overlay', 'main-content', 'env-names', 'nav-brand',
        'hero-groom', 'hero-bride', 'card-groom-name', 'card-bride-name',
        'card-groom-desc', 'card-bride-desc', 'venue-title', 'venue-address',
        'venue-map', 'directions-btn', 'fam-groom-father', 'fam-groom-mother',
        'fam-bride-father', 'fam-bride-mother', 'footer-names',
        'events-grid', 'gallery-track', 'gallery-prev', 'gallery-next',
        'lightbox', 'lightbox-img', 'rsvp-form', 'rsvp-success',
        'guest-name', 'guest-phone', 'guest-count', 'guest-attendance',
        'guest-message', 'sound-btn', 'sound-icon', 'sound-text',
        'whatsapp-share', 'mobile-menu', 'petalCanvas', 'days', 'hours',
        'minutes', 'seconds', 'countdown', 'groom-photo', 'bride-photo'
    ];
    ids.forEach(id => elements[id] = document.getElementById(id));
}

// ==========================================
// CONFIG INJECTION
// ==========================================
function injectConfig() {
    const c = weddingConfig;

    // Envelope
    if (elements['env-names']) elements['env-names'].textContent = `${c.groomShort} & ${c.brideShort}`;

    // Navigation
    if (elements['nav-brand']) elements['nav-brand'].textContent = `${c.groomShort[0]} & ${c.brideShort[0]}`;

    // Hero
    if (elements['hero-groom']) elements['hero-groom'].textContent = c.groomShort;
    if (elements['hero-bride']) elements['hero-bride'].textContent = c.brideShort;

    // Couple Cards
    if (elements['card-groom-name']) elements['card-groom-name'].textContent = c.groomShort;
    if (elements['card-bride-name']) elements['card-bride-name'].textContent = c.brideShort;

    // Groom and Bride Photo Fallbacks
    if (elements['groom-photo']) {
        elements['groom-photo'].onerror = function() {
            if (window.RoyalAssets) this.src = RoyalAssets.groomPlaceholder;
        };
    }
    if (elements['bride-photo']) {
        elements['bride-photo'].onerror = function() {
            if (window.RoyalAssets) this.src = RoyalAssets.bridePlaceholder;
        };
    }

    // Venue
    if (elements['venue-title']) elements['venue-title'].textContent = c.venueName;
    if (elements['venue-address']) elements['venue-address'].textContent = c.venueAddress;
    if (elements['directions-btn']) elements['directions-btn'].href = c.googleMapsLink;
    if (elements['venue-map']) elements['venue-map'].src = c.googleMapEmbedUrl;

    // Family
    if (elements['fam-groom-father']) elements['fam-groom-father'].textContent = c.groomFather;
    if (elements['fam-groom-mother']) elements['fam-groom-mother'].textContent = c.groomMother;
    if (elements['fam-bride-father']) elements['fam-bride-father'].textContent = c.brideFather;
    if (elements['fam-bride-mother']) elements['fam-bride-mother'].textContent = c.brideMother;

    // Footer
    if (elements['footer-names']) elements['footer-names'].textContent = `${c.groomShort} ❤️ ${c.brideShort}`;

    // Ceremonies
    renderCeremonies();

    // Gallery
    renderGallery();

    // WhatsApp Share
    const shareText = encodeURIComponent(
        `You are cordially invited to the Royal Wedding of ${c.groomShort} & ${c.brideShort}! 💍\n\n` +
        `Date: ${new Date(c.weddingDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n` +
        `Venue: ${c.venueName}\n\n` +
        `View Invitation: ${window.location.origin}${window.location.pathname}`
    );
    if (elements['whatsapp-share']) elements['whatsapp-share'].href = `https://api.whatsapp.com/send?text=${shareText}`;
}

// ==========================================
// CEREMONIES RENDERING
// ==========================================
function renderCeremonies() {
    const grid = elements['events-grid'];
    if (!grid) return;

    grid.innerHTML = weddingConfig.ceremonies.map((ceremony, index) => `
        <article class="royal-glass rounded-2xl p-6 sm:p-8 border border-gold-400/30 text-center reveal" style="transition-delay: ${index * 100}ms" role="listitem">
            <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-burgundy-800 border border-gold-400/40 flex items-center justify-center ${ceremony.color} text-2xl">
                <i class="fa-solid ${ceremony.icon}"></i>
            </div>
            <h3 class="font-cinzel text-xl sm:text-2xl font-bold text-gold-300 mb-2">${ceremony.name}</h3>
            <p class="font-cormorant text-sm text-gold-200 italic mb-4">${ceremony.desc}</p>
            <div class="space-y-2 text-xs font-sans text-gold-100/90 border-t border-gold-400/20 pt-4">
                <p><i class="fa-solid fa-calendar-days text-gold-400 mr-2"></i> ${ceremony.date}</p>
                <p><i class="fa-solid fa-clock text-gold-400 mr-2"></i> ${ceremony.time}</p>
                <p><i class="fa-solid fa-location-dot text-gold-400 mr-2"></i> ${ceremony.venue}</p>
            </div>
        </article>
    `).join('');
}

// ==========================================
// GALLERY RENDERING
// ==========================================
function renderGallery() {
    const track = elements['gallery-track'];
    if (!track) return;

    const images = weddingConfig.galleryImages || [];

    track.innerHTML = images.map((img, index) => {
        const fallbackSrc = window.RoyalAssets ? RoyalAssets.getGalleryPlaceholder(index, img.alt) : '';
        return `
            <div class="gallery-item royal-glass rounded-xl overflow-hidden border border-gold-400/30 reveal" style="transition-delay: ${index * 100}ms" role="listitem">
                <img src="${img.thumb || img.src}" alt="${img.alt}" loading="lazy" data-full="${img.src}" data-index="${index}" onerror="if(window.RoyalAssets) this.src = RoyalAssets.getGalleryPlaceholder(${index}, '${img.alt}');">
                <div class="p-4 text-center">
                    <p class="font-cinzel text-xs text-gold-300">${img.alt}</p>
                </div>
            </div>
        `;
    }).join('');

    // Add click listeners to gallery images
    track.querySelectorAll('img').forEach(img => {
        img.addEventListener('click', () => openLightbox(parseInt(img.dataset.index)));
    });

    setupGalleryArrows();
}

function setupGalleryArrows() {
    const track = elements['gallery-track'];
    const prev = elements['gallery-prev'];
    const next = elements['gallery-next'];
    if (!track || !prev || !next) return;

    const checkArrows = () => {
        prev.style.display = track.scrollLeft > 10 ? 'flex' : 'none';
        next.style.display = (track.scrollWidth - track.scrollLeft - track.clientWidth) > 10 ? 'flex' : 'none';
    };

    track.addEventListener('scroll', checkArrows, { passive: true });
    checkArrows();

    prev.addEventListener('click', () => track.scrollBy({ left: -320, behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: 320, behavior: 'smooth' }));
}

// ==========================================
// LIGHTBOX
// ==========================================
let lightboxImages = [];

function initLightbox() {
    lightboxImages = (weddingConfig.galleryImages || []).map(img => img.src);
}

function openLightbox(index) {
    currentLightboxIndex = index;
    const lb = elements['lightbox'];
    const lbImg = elements['lightbox-img'];
    if (!lb || !lbImg) return;

    const imgSrc = lightboxImages[index];
    lbImg.src = imgSrc;
    lbImg.onerror = function() {
        if (window.RoyalAssets) this.src = RoyalAssets.getGalleryPlaceholder(index);
    };
    lbImg.alt = weddingConfig.galleryImages[index]?.alt || `Gallery image ${index + 1}`;
    lb.classList.replace('hidden', 'flex');
    document.body.style.overflow = 'hidden';
    lbImg.focus();
}

function closeLightbox() {
    const lb = elements['lightbox'];
    if (!lb) return;
    lb.classList.replace('flex', 'hidden');
    document.body.style.overflow = '';
}

function nextLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % (lightboxImages.length || 1);
    openLightbox(currentLightboxIndex);
}

function prevLightboxImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + (lightboxImages.length || 1)) % (lightboxImages.length || 1);
    openLightbox(currentLightboxIndex);
}

document.addEventListener('keydown', (e) => {
    const lb = elements['lightbox'];
    if (!lb || lb.classList.contains('hidden')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightboxImage();
    if (e.key === 'ArrowLeft') prevLightboxImage();
});

// ==========================================
// COUNTDOWN TIMER
// ==========================================
function initCountdown() {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const target = new Date(weddingConfig.weddingDate);
    const now = new Date();
    const diff = target - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        if (elements['days']) elements['days'].textContent = String(days).padStart(2, '0');
        if (elements['hours']) elements['hours'].textContent = String(hours).padStart(2, '0');
        if (elements['minutes']) elements['minutes'].textContent = String(minutes).padStart(2, '0');
        if (elements['seconds']) elements['seconds'].textContent = String(seconds).padStart(2, '0');
    } else {
        clearInterval(countdownInterval);
        if (elements['countdown']) {
            elements['countdown'].innerHTML = `
                <div class="col-span-4 text-gold-300 font-cinzel text-2xl py-2 animate-fade-in-up">
                    The Celebration Has Begun! 🎉
                </div>
            `;
        }
    }
}

// ==========================================
// ENVELOPE OPENING
// ==========================================
function openInvitation() {
    const overlay = elements['envelope-overlay'];
    const main = elements['main-content'];
    if (!overlay || !main) return;

    overlay.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => {
        overlay.style.display = 'none';
        main.classList.remove('opacity-0');
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }, 800);

    startAudio();
}

// ==========================================
// AUDIO (Web Audio API - Indian Wedding Style)
// ==========================================
function startAudio() {
    if (isPlaying) return;
    try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        isPlaying = true;
        updateAudioUI(true);
        playAmbientLoop();
    } catch (e) {
        console.log('Audio initialization failed:', e);
    }
}

function playAmbientLoop() {
    if (!isPlaying || !audioCtx) return;

    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    const freq = notes[Math.floor(Math.random() * notes.length)];
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 1);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 4);

    setTimeout(playAmbientLoop, 2000 + Math.random() * 1500);
}

function toggleAudio() {
    if (!isPlaying) startAudio();
    else stopAudio();
}

function stopAudio() {
    isPlaying = false;
    if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
    }
    updateAudioUI(false);
}

function updateAudioUI(playing) {
    if (elements['sound-text']) elements['sound-text'].textContent = playing ? 'PAUSE MUSIC' : 'PLAY MUSIC';
    if (elements['sound-icon']) {
        elements['sound-icon'].classList.replace(playing ? 'fa-music' : 'fa-volume-high', playing ? 'fa-volume-high' : 'fa-music');
    }
}

// ==========================================
// FLOATING PETALS (Canvas Animation)
// ==========================================
function initPetals(prefersReducedMotion) {
    if (prefersReducedMotion) return;

    const canvas = elements['petalCanvas'];
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    class Petal {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 6 + 4;
            this.speedY = Math.random() * 1 + 0.5;
            this.rotation = Math.random() * 360;
            this.rotSpeed = (Math.random() - 0.5) * 2;
            this.color = ['#F8E5E5', '#E6C894', '#E899A5', '#D4AF37'][Math.floor(Math.random() * 4)];
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.y += this.speedY;
            this.rotation += this.rotSpeed;
            if (this.y > canvas.height + 20) this.reset();
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, this.size / 2, this.size / 4, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    const count = window.innerWidth < 768 ? 15 : 25;
    for (let i = 0; i < count; i++) petals.push(new Petal());

    function animate(time) {
        if (time - lastFrameTime < FRAME_INTERVAL) {
            animationId = requestAnimationFrame(animate);
            return;
        }
        lastFrameTime = time;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => { p.update(); p.draw(); });
        animationId = requestAnimationFrame(animate);
    }

    animate(0);
}

// ==========================================
// SCROLL REVEAL
// ==========================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ==========================================
// RSVP FORM HANDLING
// ==========================================
function handleRSVP(e) {
    e.preventDefault();
    const form = elements['rsvp-form'];
    if (!form) return;

    const name = elements['guest-name']?.value?.trim();
    const phone = elements['guest-phone']?.value?.trim();
    const attendance = elements['guest-attendance']?.value;

    if (!name || !phone || !attendance) {
        alert('Please fill all required fields.');
        return;
    }

    const rsvpData = {
        name,
        phone,
        guests: elements['guest-count']?.value,
        attendance,
        message: elements['guest-message']?.value?.trim(),
        timestamp: new Date().toISOString()
    };

    try {
        const existing = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
        existing.push(rsvpData);
        localStorage.setItem('wedding_rsvps', JSON.stringify(existing));
    } catch (e) {
        console.warn('Could not save to localStorage:', e);
    }

    form.classList.add('hidden');
    if (elements['rsvp-success']) elements['rsvp-success'].classList.remove('hidden');

    const c = weddingConfig;
    const confirmText = encodeURIComponent(
        `✅ RSVP Confirmed for ${c.groomShort} & ${c.brideShort}!\n\n` +
        `Name: ${name}\n` +
        `Guests: ${rsvpData.guests}\n` +
        `Status: ${attendance}\n` +
        `Message: ${rsvpData.message || 'Blessings!'}\n\n` +
        `View Invitation: ${window.location.origin}${window.location.pathname}`
    );
    if (elements['whatsapp-share']) {
        elements['whatsapp-share'].href = `https://api.whatsapp.com/send?text=${confirmText}`;
    }
}

function resetRSVPForm() {
    const form = elements['rsvp-form'];
    if (form) {
        form.reset();
        form.classList.remove('hidden');
        if (elements['rsvp-success']) elements['rsvp-success'].classList.add('hidden');
        injectConfig();
    }
}

function toggleMobileMenu() {
    const menu = elements['mobile-menu'];
    if (!menu) return;

    menu.classList.toggle('hidden');
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupEventListeners() {
    const lb = elements['lightbox'];
    if (lb) {
        lb.addEventListener('click', (e) => {
            if (e.target === lb) closeLightbox();
        });
    }

    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            const menu = elements['mobile-menu'];
            if (menu && !menu.classList.contains('hidden')) toggleMobileMenu();
        });
    });
}

window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
    if (countdownInterval) clearInterval(countdownInterval);
    if (audioCtx) audioCtx.close().catch(() => {});
});
