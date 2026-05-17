# Vivekanand Vaidya — Personal Portfolio

A modern, animated personal brand website built with **React + Vite + Framer Motion**.

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed → https://nodejs.org

### Steps

```bash
# 1. Unzip the project folder and navigate into it
cd vivek-vaidya-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser. Changes are live-reloaded.

---

## 🏗️ Project Structure

```
vivek-vaidya-portfolio/
├── index.html                  # Entry HTML
├── vite.config.js              # Vite config
├── package.json
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Page assembly
    ├── index.css               # Global CSS variables & reset
    ├── data.js                 # ✏️  ALL your content lives here
    ├── components/
    │   ├── Navbar.jsx / .module.css
    │   ├── SectionHeader.jsx / .module.css
    │   └── Footer.jsx / .module.css
    └── sections/
        ├── Hero.jsx / .module.css
        ├── Experience.jsx / .module.css
        ├── Skills.jsx / .module.css
        ├── Impact.jsx / .module.css
        ├── Education.jsx / .module.css
        └── Contact.jsx / .module.css
```

## ✏️ Customising Content

All your profile data is in **`src/data.js`** — edit that file to update:
- Name, tagline, summary, social links → `profile`
- Stats (3 numbers on the hero) → `stats`
- Work experience cards → `experience`
- Skills grid → `skills`
- Impact cards → `impact`
- Education entries → `education`

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `dist/` — a static folder ready to deploy anywhere.

---

## 🌐 Deployment Options

### Option 1 — Netlify (Easiest, free)
1. Go to https://netlify.com/drop
2. Drag & drop the `dist/` folder
3. Done — live URL instantly!

Or via CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 2 — Vercel (Free, great for React)
```bash
npm install -g vercel
vercel --prod
```
Vercel auto-detects Vite. Just follow the prompts.

### Option 3 — GitHub Pages
1. Push repo to GitHub
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
4. Run: `npm run build && npm run deploy`

### Option 4 — Any static host
Upload the contents of `dist/` to any web host (Hostinger, InMotion, etc).

---

## 🎨 Theming

Colors and fonts are CSS variables in `src/index.css` under `:root { ... }`. Change `--accent`, `--teal`, `--amber` to restyle the whole site instantly.

---

## 📱 Features

- ✅ Fully responsive (mobile + desktop)
- ✅ Animated with Framer Motion (fade-in, slide-in, hover effects)
- ✅ Typewriter role animation in the hero
- ✅ Expandable experience cards (accordion)
- ✅ Custom scrollbar & smooth scroll
- ✅ SEO meta tags in index.html
- ✅ Dark theme with ambient glow effects
