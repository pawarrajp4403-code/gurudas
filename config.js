// ==========================================
// WEDDING CONFIGURATION - EDIT THIS FILE ONLY
// ==========================================
const weddingConfig = {
    // Basic Info
    groomName: "Soham Pawar",
    brideName: "Shreya Kulkarni",
    groomShort: "SOHAM",
    brideShort: "SHREYA",
    weddingDate: "2027-11-28T11:30:00", // YYYY-MM-DDTHH:MM:SS

    // Family Details
    groomFather: "Mr. Ramesh Pawar",
    groomMother: "Mrs. Sunita Pawar",
    brideFather: "Mr. Vijay Kulkarni",
    brideMother: "Mrs. Anjali Kulkarni",

    // Venue
    venueName: "The Royal Grand Resort & Lawns",
    venueAddress: "Main Highway, Pune, Maharashtra - 411028",
    googleMapsLink: "https://maps.app.goo.gl/7NLxUaNfTSbKVBr6A?g_st=aw",
    googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.249453715886!2d73.8567437!3d18.5204303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m3!2s1Z9!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin",

    // Ceremonies
    ceremonies: [
        { name: "Haldi Ceremony", icon: "fa-sun", color: "text-amber-400", date: "Nov 26, 2027", time: "10:00 AM", venue: "Lawn A", desc: "A splash of turmeric, sunshine, laughter, and golden blessings." },
        { name: "Mehendi Night", icon: "fa-leaf", color: "text-emerald-400", date: "Nov 26, 2027", time: "04:00 PM", venue: "Courtyard", desc: "Henna patterns etched with love, music, and vibrant colors." },
        { name: "Sangeet Night", icon: "fa-music", color: "text-purple-400", date: "Nov 27, 2027", time: "07:00 PM", venue: "Ballroom", desc: "An evening of dance, family performances, and joy." },
        { name: "The Royal Phere", icon: "fa-fire-flame-curved", color: "text-red-400", date: "Nov 28, 2027", time: "11:30 AM", venue: "Main Mandap", desc: "The sacred seven vows around the holy fire as two souls unite." },
        { name: "Grand Reception", icon: "fa-glass-cheers", color: "text-yellow-400", date: "Nov 28, 2027", time: "07:00 PM", venue: "Banquet Hall", desc: "A grand dinner party to toast to the newly married couple." }
    ],

    // Gallery Images (place in assets/gallery/)
    galleryImages: [
        { src: "assets/gallery/1.jpg", alt: "Pre-wedding shoot - candid moment", thumb: "assets/gallery/thumb-1.jpg" },
        { src: "assets/gallery/2.jpg", alt: "Engagement ceremony - ring exchange", thumb: "assets/gallery/thumb-2.jpg" },
        { src: "assets/gallery/3.jpg", alt: "Couple portrait - royal palace backdrop", thumb: "assets/gallery/thumb-3.jpg" },
        { src: "assets/gallery/4.jpg", alt: "Mehendi ceremony - intricate designs", thumb: "assets/gallery/thumb-4.jpg" },
        { src: "assets/gallery/5.jpg", alt: "Sangeet night - family dance", thumb: "assets/gallery/thumb-5.jpg" },
        { src: "assets/gallery/6.jpg", alt: "Romantic moment - sunset silhouette", thumb: "assets/gallery/thumb-6.jpg" }
    ]
};

// Export for ES6 modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = weddingConfig;
}