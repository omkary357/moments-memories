# Moments & Milestones — React Website

https://moments-memories-xi.vercel.app/

A luxury event planning website built with React JS.

## ✦ Project Structure

```
moments-milestones/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── About.jsx / About.css
│   │   ├── Services.jsx / Services.css
│   │   ├── Portfolio.jsx / Portfolio.css
│   │   ├── Testimonials.jsx / Testimonials.css
│   │   ├── Contact.jsx / Contact.css
│   │   └── Footer.jsx / Footer.css
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## ✦ Sections Included

- **Navbar** — Fixed, transparent → frosted glass on scroll, mobile hamburger menu
- **Hero** — Full-screen with parallax image, animated headline, stats bar
- **About** — Overlapping image layout with Est. badge, pillars of service
- **Services** — Scrolling marquee + 2×2 card grid with hover effects
- **Portfolio** — Filterable masonry grid (All / Weddings / Corporate / Celebrations / Galas)
- **Testimonials** — Auto-rotating carousel with avatars and dot controls
- **Contact** — Full enquiry form with live state, success message
- **Footer** — Brand, navigation links, social links

## ✦ Quick Start (macOS)

### Step 1 — Prerequisites
Make sure you have Node.js installed. Check by running:
```bash
node -v
npm -v
```
If not installed, download from https://nodejs.org (LTS version recommended).

### Step 2 — Open the project in VS Code
```bash
cd moments-milestones
code .
```

### Step 3 — Install dependencies
Open the VS Code terminal (Ctrl + ` or Terminal → New Terminal) and run:
```bash
npm install
```

### Step 4 — Start the development server
```bash
npm start
```
Your browser will automatically open at **http://localhost:3000**

---

## ✦ Customisation Guide

### Colors
All colors are defined as CSS variables in `src/styles/global.css`:
```css
--gold: #C9A96E        /* Primary gold accent */
--gold-light: #E8D5B0  /* Lighter gold for italic text */
--dark: #0E0C0A        /* Main dark background */
--cream: #F5F0E8       /* Light section background */
```

### Fonts
Fonts are loaded from Google Fonts in `public/index.html`:
- **Cormorant Garamond** — Display / headings
- **Jost** — Body text / UI

### Images
All images use free Unsplash URLs. To replace with your own:
1. Add your images to `public/images/` folder
2. Update the `src` attributes in each component, e.g.:
   ```jsx
   src="/images/your-photo.jpg"
   ```

### Portfolio Projects
Edit the `projects` array in `src/components/Portfolio.jsx`:
```js
const projects = [
  {
    id: 1,
    category: 'Weddings',       // Filter category
    title: 'Your Event Title',
    location: 'City, State',
    image: 'https://...',       // Your image URL
    span: 'wide',               // Optional: 'wide' or 'tall'
  },
  ...
];
```

### Testimonials
Edit the `testimonials` array in `src/components/Testimonials.jsx`.

### Contact Form
The form currently simulates submission with a 1.8s delay.
To connect a real backend, replace the `setTimeout` in `handleSubmit` with a `fetch` call:
```js
const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');
  try {
    await fetch('https://your-api-endpoint.com/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setStatus('success');
  } catch {
    setStatus('error');
  }
};
```

### Business Details
Update contact details in `src/components/Contact.jsx`:
- Email, phone, studio address, business hours
- Social media links

---

## ✦ Build for Production
```bash
npm run build
```
This creates an optimised `build/` folder ready for deployment (Netlify, Vercel, etc.).

## ✦ Deploy to Vercel (free)
```bash
npm install -g vercel
vercel
```

## ✦ Deploy to Netlify
Drag and drop the `build/` folder to https://app.netlify.com/drop
