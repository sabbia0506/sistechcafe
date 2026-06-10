# Sistech Cafe Local Coffee by Extraordinary Women

**Live Demo:** [https://sistechcafe-black.vercel.app/](https://sistechcafe-black.vercel.app/)

A fully responsive, interactive front-end website for **Sistech Cafe**, a women-led coffee shop born from the initiative of **SISTECH (Sisters in Tech)** under **RISTEK Fasilkom UI**. Built as a selection task for the SISTECH 2026 Front-End Engineering Portfolio Program.

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework with App Router for file-based routing |
| **TypeScript** | Type-safe development across all components |
| **Tailwind CSS** | Utility-first CSS for rapid, consistent styling |
| **react-icons** | Icon library for UI elements (FontAwesome icons) |
| **Vercel** | Deployment and hosting platform |

---

## Project Structure

```
sistech-cafe/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout with Poppins font, Navbar, Footer
│   │   ├── page.tsx              # Home page (Hero + Marquee + Highlights)
│   │   ├── globals.css           # Global styles, animations, 3D effects
│   │   ├── menu/page.tsx         # Menu page with 10 items + cart + modal
│   │   ├── about/page.tsx        # About page with story, 3D map, reviews
│   │   ├── promo/page.tsx        # Promo page with 4 active promotions
│   │   └── login/page.tsx        # Login page with form validation
│   ├── components/
│   │   ├── Navbar.tsx            # Responsive navbar with dark mode toggle
│   │   ├── Footer.tsx            # Footer with social links + background image
│   │   ├── HeroSection.tsx       # Hero with pink wavy background
│   │   ├── HomeHighlights.tsx    # Delivery platforms, stats, favorites, stamp card
│   │   ├── MarqueePromo.tsx      # Scrolling promo text banner
│   │   ├── ProductModal.tsx      # Product detail popup with cart functionality
│   │   ├── FallingPetals.tsx     # Falling flower petal animation overlay
│   │   ├── ScrollToTop.tsx       # Scroll-to-top floating button
│   │   ├── SectionWrapper.tsx    # Scroll-triggered fade-in animation wrapper
│   │   ├── StarRating.tsx        # Interactive 5-star rating component
│   │   └── Toast.tsx             # Toast notification popup
│   └── hooks/
│       └── useScrollAnimation.ts # IntersectionObserver hook for scroll animations
├── public/                       # Static assets
├── tailwind.config.ts            # Tailwind config with custom colors + animations
├── next.config.mjs               # Next.js config with image domains
└── package.json
```

---

## Running Locally (VS Code)

```bash
# 1. Clone the repository
git clone https://github.com/sabbia0506/sistechcafe.git

# 2. Navigate into the project
cd sistechcafe

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

---

## Level Breakdown

### Level 0 — Project Setup
Initialized a **Next.js 14** project with the App Router, TypeScript, and Tailwind CSS. Configured the development environment including ESLint, PostCSS, and custom Tailwind theme with the Sistech Cafe color palette (`#FF74B1` primary pink, `#FFF0F6` soft pink, `#333333` dark).

### Level 1 Navbar
Built a **fixed navigation bar** matching the Figma design:
- "SISTECH CAFE" logo in pink on the left, linking back to home
- Navigation links: **Menu**, **About Us**, **Promo** (bold, right-aligned)
- **Login** button with pink background and slight border radius
- Active link indicator (pink underline on current page)
- Responsive hamburger menu for mobile with smooth slide-in animation

### Level 2 Hero Section
Created the **hero section** as the landing area of the home page:
- Centered "SISTECH CAFE" heading with gradient shimmer animation
- Tagline: "Local Coffee brewed by Extraordinary Women in Indonesia"
- "See our Menu" call-to-action button with pulsing glow effect
- Pink wavy background image covering the entire section

### Level 3 Footer Section
Designed the **footer** to complete every page:
- Social media icons (Instagram, Twitter, WhatsApp) with hover scale effects
- Background image with pink overlay for visual depth
- Credit text: "Made with Love by Sabbia Meilandri Putri Delarosya"

### Level 4 Multi-Page Navigation (Pagination)
Implemented **file-based routing** using Next.js App Router:
- `/` -> Home page
- `/menu` -> Menu page
- `/about` -> About Us page
- `/promo` -> Promo page
- `/login` -> Login page
- Shared layout with Navbar and Footer rendered on every page via `layout.tsx`
- Active page highlighting in the navbar

### Level 5 Creativity

#### Visual & Animation
1. **Gradient shimmer text**: The "SISTECH CAFE" hero title uses a multi-stop pink gradient (`#FF74B1 -> #FF9ECB -> #E8559A`) with a continuously looping shimmer animation that sweeps across the text, creating a premium, eye-catching effect.

2. **Falling flower petals**: 18 petal elements fall from the top of the screen with randomized positions, delays, durations, and sizes. Each petal rotates 360 degrees as it falls, creating an organic, natural feel. Fully transparent backgrounds with 60% opacity.

3. **Scroll-triggered fade-in animations**: Every section and card uses an `IntersectionObserver`-based hook that detects when elements enter the viewport. Elements fade in from below with configurable delays, making the page feel alive as users scroll.

4. **Glassmorphism navbar on scroll**: The navbar starts with a clean white background. As the user scrolls past 20px, it transitions to a semi-transparent white with a `backdrop-filter: blur(12px)` glass effect and a subtle shadow, adding depth without obstructing content.

5. **Animated hamburger menu**: On mobile, the hamburger icon smoothly transforms into an X using CSS rotate and translate transforms on each of the three bars, with a 300ms transition for a polished feel.

6. **Pulsing glow CTA button** : The "See our Menu" button on the hero section has a continuously pulsing box-shadow animation that cycles between `8px` and `24px` spread in pink, drawing attention without being intrusive.

7. **Custom themed scrollbar** : The browser scrollbar is styled with a pink (`#FF74B1`) thumb on a soft pink (`#fdf2f8`) track with rounded corners, maintaining brand consistency even in browser chrome.

8. **3D card hover effects** : Menu cards and delivery platform cards use CSS `perspective` and `transform-style: preserve-3d` to create a subtle 3D tilt effect on hover (`rotateY(5deg) rotateX(3deg) scale(1.03)`), adding tactile depth.

9. **Marquee scrolling promo banner**: Below the hero section, a continuous scrolling text banner displays active promotions ("25% OFF . FIRST SIP FREE . STUDY BUDDY BUNDLE...") using a CSS `translateX` animation that loops infinitely at a steady 20-second pace.

10. **Animated blob shapes**: Multiple organic blob shapes with morphing border-radius animations (`60% 40% 30% 70%` cycling to `30% 60% 70% 40%` over 8 seconds) are placed throughout the site as decorative background elements.

#### Interactivity & Functionality
11. **Product detail modal**: Clicking any menu item opens a full-screen modal with the product image, star rating, quantity selector (+/- buttons), "Add to Cart" button, heart/wishlist toggle, and tabbed sections for Description and Reviews. The modal appears with a scale-in animation and closes by clicking outside.

12. **Shopping cart system**: Each menu item has an "Add to Cart" button. A floating cart badge appears in the bottom-left corner showing the total number of items added, providing persistent feedback across the menu page.

13. **Interactive star rating**: A reusable star rating component supports both display (read-only) and input modes. In input mode, stars highlight on hover to preview the rating before clicking, with smooth color transitions between filled (yellow) and empty (gray) states.

14. **Review submission form**: On the About Us page, users can submit reviews with their name, a star rating, and text feedback. Submitted reviews instantly appear at the top of the review list with a "Just now" timestamp, demonstrating real-time state management.

15. **Toast notification system**: A non-intrusive toast notification slides in from the right with a checkmark icon when users submit reviews or copy promo codes. It auto-dismisses after 3 seconds with no user action needed.

16. **Copy promo code to clipboard**: Each promo card has a "Copy" button that writes the promo code to the clipboard using `navigator.clipboard.writeText()`. The button text changes to "Copied!" with a green background for 2 seconds as visual confirmation.

17. **Countdown timers on promos**: Every promo card calculates and displays the remaining time (days and hours) until the promo expires, updating every 60 seconds using `setInterval`.

18. **Interactive stamp card**: A fully functional stamp card tracker on the home page lets users click "Add Stamp (Demo)" to fill stamps one by one. The grid of 8 stamps visually transitions from gray (empty) to pink with a star icon (filled). At 8/8 stamps, the button changes to "Redeem Your Free Drink!" with a congratulations message.

19. **Login form with validation**: The login page features real-time validation for email format and minimum password length (6 characters). Error messages appear below invalid fields. Includes a show/hide password toggle and a loading spinner animation during the simulated login process.

20. **Dark mode / Light mode**: A sun/moon toggle button in the navbar switches the entire site between light and dark themes using Tailwind's `darkMode: "class"` strategy. All components, backgrounds, text colors, borders, and cards adapt seamlessly to the selected theme.

#### Layout & Content
- **Delivery platform cards**: GoFood, GrabFood, and ShopeeFood cards with full logos (no cropping) and "Order Now" links
- **Animated stats bar**: A pink banner showing key metrics (500+ Happy Guests, 10+ Coffee Origins, 100% Women Team, 5.0 Avg Rating) with scroll-triggered count animations
- **Interactive 3D campus map**: An isometric CSS 3D map of the UI campus showing Fasilkom (pink), FMIPA (blue), FIK (yellow), and Farmasi (purple) buildings with a bouncing map pin. Clicking Fasilkom reveals a detailed floor plan popup showing the cafe's exact location between Taman Catur and Taman Gizi
- **Book-style story section**: The "Our Story" section uses a two-column layout resembling an open book, with the title on the left page and narrative text on the right, telling the story of how SISTECH under RISTEK UI created the cafe
- **Stamp card in polaroid frame**: The stamp card image is displayed inside a CSS-styled polaroid frame with a slight rotation that straightens on hover
- **Responsive mobile design**: All pages are fully responsive with breakpoints for mobile, tablet, and desktop. The navbar collapses to a hamburger menu, grids adjust column counts, and spacing adapts to screen size
- **Scroll-to-top button**: A pink floating arrow button appears in the bottom-right corner after scrolling 300px, providing one-click smooth scroll back to the top

---

## Design System

| Element | Value |
|---------|-------|
| Primary Pink | `#FF74B1` |
| Dark Pink | `#E8559A` |
| Light Pink | `#FF9ECB` |
| Soft Pink (BG) | `#FFF0F6` |
| White | `#FFFFFF` |
| Dark (text) | `#333333` |
| Font | Poppins (300–900 weights) |

---

## About Sistech Cafe

Sistech Cafe was born from the initiative of extraordinary women at **RISTEK Fasilkom UI**, an organization that serves as a Tech Talent Incubator and IT Products & Projects Accelerator. **SISTECH (Sisters in Tech)** is a program under RISTEK UI, fully run by women. From this program, Sistech Cafe emerged — a coffee shop that carries the spirit of women empowerment and self-built technology, focused on delivering quality coffee from the finest Indonesian beans.

---

**Built by Sabbia Meilandri Putri Delarosya (SISTECH 2026 Front-End Engineering Selection Task)**