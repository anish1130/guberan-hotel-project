# Guberan Hotel — Tittakudi Website

Premium, modern, fully responsive hotel website for **GUBERAN HOTEL**, located in **Tittakudi, Cuddalore District, Tamil Nadu, India**.

Proprietor: **Thennarasu**  
Phone: **7358366459**  
Tagline: *"Comfort. Privacy. Hospitality."*

---

## 🌟 Hotel Overview & Pricing

- **Refresh Room**: **₹100 / 1 Hour**  
  Convenient short-stay option for travellers in transit looking for a clean, private, and comfortable space to refresh, change clothes, or rest.
- **Daily Stay Room**: **₹1,000 / Day**  
  Comfortable overnight stay for families, business travellers, pilgrims, and guests visiting Tittakudi.

*Note: All facilities and imagery reflect verified on-premise quality standards without unconfirmed claims or misleading star classifications.*

---

## 🛠 Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Typography**: Playfair Display (Serif) & Plus Jakarta Sans (Sans-serif)
- **Structured Data**: Schema.org `LodgingBusiness` JSON-LD

---

## 📁 Architecture & Folder Structure

```
├── index.html                  # SEO Title, Meta tags, OpenGraph, Schema.org JSON-LD
├── package.json                # Scripts & dependencies
├── tailwind.config.js          # Custom gold, navy, cream palettes & fonts
├── vite.config.js              # Vite server & build configurations
└── src/
    ├── main.jsx                # Application root
    ├── App.jsx                 # App controller & modal/toast state manager
    ├── index.css               # Global styles, scrollbar & glassmorphism
    ├── data/
    │   ├── hotelData.js        # Data-driven room, facility, gallery & FAQ configs
    │   └── mockReviews.js      # Sample customer testimonials (easily editable)
    └── components/
        ├── Logo.jsx            # Custom Guberan architectural hotel crest & wordmark
        ├── Navbar.jsx          # Sticky responsive header with scroll effect & drawer
        ├── Hero.jsx            # Full-screen hero with background & badges
        ├── BookingCard.jsx     # Floating availability card in hero
        ├── RoomCard.jsx        # Transparent room card with checklist & price
        ├── Rooms.jsx           # Room comparison section & assistance banner
        ├── Facilities.jsx      # 12 verified facilities with category filter tabs
        ├── WhyChooseUs.jsx     # 4 core feature cards
        ├── About.jsx           # Hotel narrative featuring owner Thennarasu
        ├── Gallery.jsx         # Masonry grid with category filter
        ├── GalleryLightbox.jsx # Fullscreen lightbox with Next/Prev/Esc controls
        ├── Reviews.jsx         # Testimonial carousel with autoplay & pause
        ├── Location.jsx        # Address, direct call & Google Maps embed
        ├── Contact.jsx         # Plan Your Stay form with validation & call button
        ├── Faq.jsx             # Accordion for frequent visitor questions
        ├── Footer.jsx          # Complete site footer with links & 2026 copyright
        ├── QuickBookingBar.jsx # Mobile sticky bottom bar (Call + Book) & desktop pill
        ├── BookingModal.jsx    # Interactive booking modal
        └── Toast.jsx           # Elegant feedback toast notifications
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🔄 Updating Hotel Photos & Content

To update hotel photos, phone numbers, or amenities with zero code changes:
- **Photos & Amenities**: Edit [src/data/hotelData.js](file:///home/anish/Documents/demo/src/data/hotelData.js)
- **Reviews**: Edit [src/data/mockReviews.js](file:///home/anish/Documents/demo/src/data/mockReviews.js)
# guberan-hotel-project
