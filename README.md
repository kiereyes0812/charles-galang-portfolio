# Charles Galang — Portfolio Website

A full-featured portfolio website for a Graphic Designer & Social Media Manager.
Built with Next.js 14, Tailwind CSS, and vanilla canvas animations.

## ✨ Features

- **Galaxy/Star background** — Animated canvas with parallax stars, nebula clouds, and shooting stars
- **3D effects** — Orbit rings in Hero, tilt-on-hover cards in Works and About
- **Custom cursor** — Glowing violet dot + ring that responds to hover
- **Smooth scroll navigation** — Navbar highlights active section
- **Typewriter hero** — Cycling through job titles
- **Skill bars** — Animated on scroll-into-view
- **Work portfolio** — Filterable cards with tilt-3D and video hover-play
- **Resume download** — Direct PDF download from Navbar and About
- **Contact form** — Ready for EmailJS integration
- **Mobile responsive** — Full mobile hamburger menu + adaptive layouts
- **Color palette** — Black → Deep Blue → Violet (void, cosmic, electric, neon)

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

---

## 📁 Project Structure

```
charles-portfolio/
├── app/
│   ├── globals.css        # Global styles, fonts, animations
│   ├── layout.js          # Root layout + metadata
│   └── page.js            # Main page assembling all sections
├── components/
│   ├── Navbar.js          # Fixed nav with scroll spy + mobile menu
│   ├── Hero.js            # Hero with typewriter + orbit 3D decoration
│   ├── About.js           # Bio, experience timeline, resume download
│   ├── Skills.js          # Animated skill bars + software cards
│   ├── FeaturedWorks.js   # Filterable portfolio with 3D tilt cards
│   ├── Contact.js         # Contact form + social links
│   ├── Footer.js          # Footer with nav + contact links
│   ├── StarBackground.js  # Canvas galaxy animation
│   └── CustomCursor.js    # Custom cursor with lag ring
├── public/
│   └── resume/
│       └── charles-galang-resume.pdf  ← ADD YOUR RESUME HERE
├── package.json
├── tailwind.config.js
├── next.config.mjs
└── vercel.json
```

---

## 🎨 Customization Guide

### 1. Add Your Profile Photo

In `components/Hero.js`, find the orbit center div and replace:
```jsx
// Replace the "CG" initials div with:
<Image src="/images/profile.jpg" alt="Charles" fill className="object-cover" />
```
Put your photo at `public/images/profile.jpg`.

### 2. Replace Portfolio Work

In `components/FeaturedWorks.js`, edit the `works` array:
```js
{
  id: 1,
  title: 'Your Project Title',
  category: 'Branding',        // All | Branding | Social Media | Video | Print
  type: 'image',               // 'image' or 'video'
  src: '/images/work1.jpg',    // Path to your image in /public/images/
  tags: ['Logo', 'Branding'],
  desc: 'Brief description of the project.',
},
```

For videos:
```js
{
  type: 'video',
  src: '/videos/work.mp4',
  poster: '/images/work-thumb.jpg',  // Thumbnail shown before play
}
```

### 3. Add Your Resume PDF

Drop your resume as: `public/resume/charles-galang-resume.pdf`

It will auto-link from the Navbar "Resume" button and About section "Download CV".

### 4. Enable Contact Form (EmailJS)

1. Sign up at https://www.emailjs.com (free tier = 200 emails/month)
2. Create a service, template, and get your public key
3. Install: `npm install emailjs-com`
4. In `components/Contact.js`, replace the simulated delay:

```js
import emailjs from 'emailjs-com';

const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    setStatus('success');
  } catch {
    setStatus('error');
  }
};
```

### 5. Update Colors

All colors are defined in `tailwind.config.js` under `theme.extend.colors`.
The CSS variables in `app/globals.css` also control the palette.

---

## 🌐 Deploy to Vercel

### Method A: Vercel CLI (fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Production deploy
vercel --prod
```

### Method B: GitHub + Vercel Dashboard

1. Push this project to a GitHub repository:
```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR_USERNAME/charles-portfolio.git
git push -u origin main
```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site will be live at `https://charles-portfolio.vercel.app` (or custom domain)

### Custom Domain

1. In Vercel dashboard → your project → Settings → Domains
2. Add your domain (e.g., `charlesgalang.com`)
3. Update your DNS records as instructed by Vercel

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | Framework (App Router) |
| Tailwind CSS | Styling |
| Canvas API | Star/galaxy background |
| CSS Animations | 3D transforms, orbits |
| Google Fonts | Cinzel Decorative + Rajdhani + Share Tech Mono |

---

## 🔧 Build for Production

```bash
npm run build
npm start
```

---

Made with ✦ for Charles Galang
