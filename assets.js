// ======================================================
// ROYAL WEDDING INVITATION - ASSETS & IMAGE FALLBACKS
// Auto-generates royal SVG placeholder graphics if no
// external JPG photos are added to assets/ folder.
// ======================================================

const RoyalAssets = {
    // 1. Groom Royal Placeholder (SVG Data URL)
    groomPlaceholder: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">
        <defs>
            <linearGradient id="burgundyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="%232C080E"/>
                <stop offset="100%" stop-color="%231A0407"/>
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="%23BF953F"/>
                <stop offset="50%" stop-color="%23FCF6BA"/>
                <stop offset="100%" stop-color="%23AA771C"/>
            </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(%23burgundyGrad)"/>
        <rect x="15" y="15" width="370" height="470" rx="15" fill="none" stroke="url(%23goldGrad)" stroke-width="3" stroke-dasharray="8,4"/>
        <circle cx="200" cy="180" r="70" fill="none" stroke="url(%23goldGrad)" stroke-width="2"/>
        <!-- Groom Silhouette -->
        <path d="M200 120 C185 120 175 132 175 148 C175 160 182 170 192 174 L190 190 L170 205 L170 240 L230 240 L230 205 L210 190 L208 174 C218 170 225 160 225 148 C225 132 215 120 200 120 Z" fill="url(%23goldGrad)"/>
        <!-- Royal Turban Detail -->
        <path d="M170 135 C170 110 230 110 230 135 C220 125 180 125 170 135 Z" fill="%23D4AF37"/>
        <path d="M200 100 L205 115 L195 115 Z" fill="%23FCF6BA"/>
        <text x="200" y="320" font-family="'Cinzel', serif" font-size="24" font-weight="bold" fill="url(%23goldGrad)" text-anchor="middle">SOHAM</text>
        <text x="200" y="350" font-family="'Great Vibes', cursive" font-size="22" fill="%23F5E5C9" text-anchor="middle">The Royal Groom</text>
        <text x="200" y="420" font-family="sans-serif" font-size="12" fill="%23D4AF37" opacity="0.6" text-anchor="middle">(Replace with real photo: assets/groom.jpg)</text>
    </svg>`,

    // 2. Bride Royal Placeholder (SVG Data URL)
    bridePlaceholder: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">
        <defs>
            <linearGradient id="burgundyGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="%233B0A10"/>
                <stop offset="100%" stop-color="%231A0407"/>
            </linearGradient>
            <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="%23BF953F"/>
                <stop offset="50%" stop-color="%23FCF6BA"/>
                <stop offset="100%" stop-color="%23AA771C"/>
            </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(%23burgundyGrad2)"/>
        <rect x="15" y="15" width="370" height="470" rx="15" fill="none" stroke="url(%23goldGrad2)" stroke-width="3" stroke-dasharray="8,4"/>
        <circle cx="200" cy="180" r="70" fill="none" stroke="url(%23goldGrad2)" stroke-width="2"/>
        <!-- Bride Silhouette with Chunnat/Dupatta -->
        <path d="M200 120 C185 120 175 132 175 148 C175 160 182 170 192 174 L185 200 C165 210 155 230 155 250 L245 250 C245 230 235 210 215 200 L208 174 C218 170 225 160 225 148 C225 132 215 120 200 120 Z" fill="url(%23goldGrad2)"/>
        <!-- Dupatta Arc -->
        <path d="M160 140 Q 200 100 240 140 Q 200 120 160 140 Z" fill="%23D4AF37" opacity="0.8"/>
        <!-- Maang Tikka -->
        <circle cx="200" cy="125" r="4" fill="%23FCF6BA"/>
        <text x="200" y="320" font-family="'Cinzel', serif" font-size="24" font-weight="bold" fill="url(%23goldGrad2)" text-anchor="middle">SHREYA</text>
        <text x="200" y="350" font-family="'Great Vibes', cursive" font-size="22" fill="%23F5E5C9" text-anchor="middle">The Royal Bride</text>
        <text x="200" y="420" font-family="sans-serif" font-size="12" fill="%23D4AF37" opacity="0.6" text-anchor="middle">(Replace with real photo: assets/bride.jpg)</text>
    </svg>`,

    // 3. Generate Gallery Royal Placeholder SVGs
    getGalleryPlaceholder: function(index, title) {
        const titles = [
            "First Glance & Memories",
            "The Ring Exchange",
            "Pre-Wedding Celebration",
            "Mehendi & Music Night",
            "Sangeet Performances",
            "Together Into Eternity"
        ];
        const displayTitle = title || titles[index % titles.length];

        return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
            <defs>
                <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="%232C080E"/>
                    <stop offset="100%" stop-color="%231A0407"/>
                </linearGradient>
                <linearGradient id="gGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="%23BF953F"/>
                    <stop offset="50%" stop-color="%23FCF6BA"/>
                    <stop offset="100%" stop-color="%23AA771C"/>
                </linearGradient>
            </defs>
            <rect width="600" height="450" fill="url(%23bgGrad)"/>
            <rect x="20" y="20" width="560" height="410" rx="12" fill="none" stroke="url(%23gGrad)" stroke-width="2" stroke-dasharray="6,4"/>
            <circle cx="300" cy="180" r="60" fill="none" stroke="url(%23gGrad)" stroke-width="1.5"/>
            <!-- Heart Mandala Symbol -->
            <path d="M300 160 C290 140 260 140 260 170 C260 195 300 215 300 220 C300 215 340 195 340 170 C340 140 310 140 300 160 Z" fill="url(%23gGrad)"/>
            <text x="300" y="290" font-family="'Cinzel', serif" font-size="20" font-weight="bold" fill="url(%23gGrad)" text-anchor="middle">${displayTitle}</text>
            <text x="300" y="320" font-family="'Great Vibes', cursive" font-size="22" fill="%23F5E5C9" text-anchor="middle">Soham ❤️ Shreya</text>
            <text x="300" y="380" font-family="sans-serif" font-size="11" fill="%23D4AF37" opacity="0.5" text-anchor="middle">(Photo ${index + 1}: assets/gallery/${index + 1}.jpg)</text>
        </svg>`;
    },

    // 4. Auto-attach error handlers to all image tags
    attachAutoFallbacks: function() {
        document.addEventListener('DOMContentLoaded', () => {
            // Groom photo fallback
            const groomImg = document.getElementById('groom-photo');
            if (groomImg) {
                groomImg.onerror = function() {
                    this.src = RoyalAssets.groomPlaceholder;
                    this.onerror = null;
                };
            }

            // Bride photo fallback
            const brideImg = document.getElementById('bride-photo');
            if (brideImg) {
                brideImg.onerror = function() {
                    this.src = RoyalAssets.bridePlaceholder;
                    this.onerror = null;
                };
            }
        });
    }
};

// Initialize fallbacks automatically
RoyalAssets.attachAutoFallbacks();
