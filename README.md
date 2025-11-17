# Outcome Lab — Static UI Demo

Modern, experimental digital marketing agency prototype built with React, Vite, and TailwindCSS.

**Note:** This is a UI-only prototype with no backend or database. All functionality is client-side for rapid prototyping and demos.

## Features

- 🎨 Dark theme with teal → violet gradient accents
- 🪟 Glassmorphism design with smooth animations
- 📱 Fully responsive (mobile-first)
- ⚡ Interactive Campaign Studio (generates instant campaign sketches)
- 📊 Animated proof metrics with scroll-triggered counters
- 🔄 Re-run case study tests with pre-filled Campaign Studio
- 🎯 Three productized service packages
- 📖 Story-mode case studies
- 💬 Auto-rotating testimonials carousel

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **clsx** - Conditional class utility

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Badge/
│   ├── Button/
│   ├── CampaignStudio/  # Interactive campaign generator
│   ├── Card/
│   ├── CaseStudyPreview/
│   ├── Footer/
│   ├── Header/
│   ├── Hero/
│   ├── Modal/
│   ├── OutcomePackages/
│   ├── ProofWall/       # Animated metrics
│   └── TestimonialsCarousel/
├── data/
│   └── data.js          # Mock data (case studies, packages, testimonials)
├── hooks/
│   ├── useAnimatedCounter.js
│   ├── useIntersectionObserver.js
│   └── usePrefill.js    # Pre-fill Campaign Studio from case studies
├── pages/
│   ├── Home.jsx         # Main landing page
│   ├── CaseStudy.jsx    # Story-mode case study detail
│   └── PackageDetail.jsx
├── App.tsx              # Router setup
├── main.tsx             # App entry point
└── index.css            # Global styles + CSS variables
```

## Key Components

### Campaign Studio

Located in `src/components/CampaignStudio/`, this interactive widget:

- Takes inputs: Objective, Budget, Timeline, Industry
- Generates a campaign sketch with:
  - Recommended channels (based on objective)
  - Budget split across channels
  - Creative asset recommendations
  - Estimated ROI (heuristic-based calculation)
- **ROI Calculation:** Simple heuristic multiplies budget by a factor (1.8-3.0x) based on industry averages and objective type
- Purely client-side (no API calls)
- Export button is a placeholder for future `html2canvas` integration

### Pre-fill Helper

The `usePrefill` hook (`src/hooks/usePrefill.js`) enables case study buttons to pre-populate Campaign Studio inputs via URL params, creating a seamless "re-run this test" experience.

### Animated Metrics

The `ProofWall` component uses Intersection Observer to trigger counter animations when scrolled into view. Counters ease from 0 to target value using `requestAnimationFrame`.

## Customization

### Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --color-bg-dark: #0a0a0f;
  --color-teal: #14b8a6;
  --color-violet: #8b5cf6;
  /* ... */
}
```

### Content

All mock data lives in `src/data/data.js`:

- Case studies
- Service packages
- Testimonials
- Proof metrics
- Industries & objectives

Replace placeholder content here to customize the demo.

### Images

Current images use Unsplash and Pravatar placeholders. Replace URLs in `data.js` with your own assets.

## Future Integration Points

### Campaign Studio Export

To enable real PDF/PNG export:

1. Install `html2canvas` and `jspdf`:
   ```bash
   npm install html2canvas jspdf
   ```

2. In `CampaignStudio/index.jsx`, update the `handleDownload` function:
   ```javascript
   import html2canvas from 'html2canvas';
   import jsPDF from 'jspdf';

   const handleDownload = async () => {
     const element = document.getElementById('campaign-result');
     const canvas = await html2canvas(element);
     const imgData = canvas.toDataURL('image/png');
     const pdf = new jsPDF();
     pdf.addImage(imgData, 'PNG', 10, 10);
     pdf.save('campaign-plan.pdf');
   };
   ```

### Calendly Integration

To add real scheduling:

1. Create a Calendly account and get your scheduling link
2. Install Calendly widget:
   ```bash
   npm install react-calendly
   ```
3. Replace placeholder "Book a Call" buttons with Calendly popup

### Real API Integration

To connect to a backend:

1. Create API endpoints for:
   - Campaign generation (with real data/ML)
   - Form submissions
   - Case study fetching
2. Replace mock data imports with API calls using `fetch` or `axios`
3. Add loading states and error handling

## Deployment

### Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Vercel

```bash
npm run build
vercel --prod
```

### Manual Static Host

Upload the `dist/` folder contents to any static host (S3, GitHub Pages, etc.)

## License

MIT — Free to use for demos and prototypes

---

**Static UI Demo — No Backend / No Database**

Built with React + Vite + TailwindCSS
