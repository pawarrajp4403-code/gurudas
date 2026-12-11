# Soham ❤️ Shreya - Royal Wedding Invitation

Ultra-premium, fully responsive digital Indian wedding invitation website.

## 🌟 Features

- **Royal Envelope Opening Animation** - Interactive 3D envelope with wax seal
- **Cinematic Hero Section** - Full-screen with live countdown timer
- **Bride & Groom Portraits** - Editable photo placeholders with fallback icons
- **Love Story Timeline** - Elegant vertical timeline with animations
- **Wedding Ceremonies** - 5 event cards with icons, dates, venues
- **Google Maps Integration** - Embedded map + directions button
- **Family Details** - Both families with parents' names
- **Photo Gallery** - Horizontal slider with lightbox modal
- **RSVP Form** - Functional form with localStorage persistence
- **Background Music** - Web Audio API Indian classical ambient loop
- **Floating Petals** - Optimized canvas animation (30 FPS capped)
- **WhatsApp Share** - Dynamic share link with RSVP data
- **Print/Download** - Clean print stylesheet for physical cards
- **Accessibility** - ARIA labels, keyboard navigation, reduced motion support
- **Mobile-First** - Optimized for WhatsApp sharing on smartphones

## 🎨 Design System

- **Colors**: Royal Burgundy, Champagne Gold, Ivory White, Soft Blush Pink, Deep Maroon
- **Fonts**: Cinzel Decorative (headings), Cormorant Garamond (body), Great Vibes (accents), Plus Jakarta Sans (UI)
- **Effects**: Glassmorphism, gold gradients, subtle glows, smooth transitions

## 📁 Project Structure

```
soham-shreya-wedding/
├── index.html          # Main HTML structure
├── styles.css          # All styling & animations
├── script.js           # All interactivity & logic
├── config.js           # Wedding configuration (EDIT THIS)
├── assets.js           # Image fallback system (auto SVG placeholders)
├── assets/
│   ├── groom.jpg       # Groom photo (replace placeholder)
│   ├── bride.jpg       # Bride photo (replace placeholder)
│   └── gallery/        # Gallery images (6 recommended)
│       ├── 1.jpg
│       ├── 2.jpg
│       ├── 3.jpg
│       ├── 4.jpg
│       ├── 5.jpg
│       └── 6.jpg
└── README.md           # This file
```

## ⚙️ Configuration

**Edit `config.js` only** to customize all wedding details:

```javascript
const weddingConfig = {
    groomName: "Soham Pawar",
    brideName: "Shreya Kulkarni",
    groomShort: "SOHAM",
    brideShort: "SHREYA",
    weddingDate: "2027-11-28T11:30:00",
    // ... all other details
};
```

## 🚀 GitHub Pages Deployment

### Method 1: GitHub Web Interface (Easiest)

1. **Create Repository**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `soham-shreya-wedding`
   - Public ✓ (required for free GitHub Pages)
   - Don't initialize with README

2. **Upload Files**
   - Click "uploading an existing file"
   - Drag all files: `index.html`, `styles.css`, `script.js`, `config.js`, `assets.js`, `README.md`
   - Create `assets` folder → upload `groom.jpg`, `bride.jpg`, `gallery/` images
   - Commit changes

3. **Enable Pages**
   - Go to **Settings** → **Pages** (left sidebar)
   - Source: **Deploy from a branch**
   - Branch: `main` → `/ (root)`
   - Save

4. **Your Live URL**
   - `https://YOUR_USERNAME.github.io/soham-shreya-wedding/`
   - Takes 1-2 minutes to deploy

### Method 2: Git Command Line

```bash
git clone https://github.com/YOUR_USERNAME/soham-shreya-wedding.git
cd soham-shreya-wedding
# Copy all project files here
git add .
git commit -m "Initial commit: Royal wedding invitation"
git push origin main
# Then enable Pages in Settings as above
```

## 📱 Mobile Testing

Test on real devices:
- Chrome DevTools device toolbar (F12 → Ctrl+Shift+M)
- Send link to WhatsApp → open on phone
- Test: envelope open, countdown, music, RSVP, gallery swipe

## 🖼️ Adding Real Photos

Replace placeholder images in `assets/` folder:
```
assets/
├── groom.jpg          # 400x500px recommended (portrait)
├── bride.jpg          # 400x500px recommended (portrait)
└── gallery/
    ├── 1.jpg          # 800x600px (landscape)
    ├── 2.jpg
    ├── 3.jpg
    ├── 4.jpg
    ├── 5.jpg
    └── 6.jpg
```

**Photo specs:**
- Portraits: 400×500px, < 250 KB
- Gallery: 800×600px, < 300 KB
- Compress at: https://tinypng.com

## 🎵 Music Notes

- Uses Web Audio API (no external files needed)
- Generates Indian classical pentatonic ambient loop
- Requires user interaction to start (browser policy)
- Respects `prefers-reduced-motion` setting

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels & roles
- Keyboard navigation support
- Focus indicators
- Reduced motion support
- Alt text for all images
- Color contrast ratios WCAG AA compliant

## 🔧 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Android)

## 📄 License

Personal use for Soham & Shreya's wedding. Feel free to adapt for your own events.

---

**Made with ❤️ for Soham & Shreya's Royal Celebration**