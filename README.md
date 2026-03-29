# Shriram Patil — Portfolio Website

A fully responsive, single-page portfolio built with **vanilla HTML, CSS, and JavaScript**. No frameworks, no build tools. Just open `index.html` in a browser.

---

## 📁 File Structure

```
portfolio/
├── index.html          ← All content & structure
├── styles.css          ← All styles (CSS variables, responsive, animations)
├── script.js           ← Interactivity (theme, nav, filter, form validation)
├── Shriram-Patil-Resume.pdf   ← Place your resume PDF here
└── README.md
```

---

## 🚀 Getting Started

1. Clone or download the folder.
2. Place your resume PDF in the root folder named `Shriram-Patil-Resume.pdf`  
   _(or update the filename in `script.js` → `dlBtn` handler)_.
3. Open `index.html` in any modern browser — done!

To deploy: upload all files to **Vercel**, **Netlify**, **GitHub Pages**, or any static host.

---

## ✏️ How to Customize

### Personal Info
Open `index.html` and find each section to update:

| What to change | Where in HTML |
|---|---|
| Name, tagline | `<section id="home">` hero section |
| About paragraphs | `<section id="about">` |
| LinkedIn / GitHub URLs | `<div class="about-links">` and `<ul class="contact-list">` |
| Job roles & bullets | `<ol class="timeline">` |
| Projects (title, desc, links) | `<div id="projects-grid">` — each `<article class="project-card">` |
| Skills lists | `<section id="skills">` |
| Education entries | `<section id="education">` |
| Contact details | `<ul class="contact-list">` |

### Colors & Fonts
All design tokens live at the top of `styles.css` in `:root` and `[data-theme]` blocks:

```css
:root {
  --accent: #00e5c8;           /* Change accent color */
  --font-display: 'Syne', ...  /* Change display font */
  --font-body: 'DM Sans', ...  /* Change body font */
}
```

To swap fonts, replace the Google Fonts `<link>` in `<head>` of `index.html` too.

### Project Filter Categories
Each project card has `data-category="fullstack"` (or `frontend` / `backend`).  
To add a new category (e.g. `mobile`):
1. Add a button in `.filter-bar`: `<button class="filter-btn" data-filter="mobile">Mobile</button>`
2. Set `data-category="mobile"` on the project card.

### Adding More Projects
Copy this block inside `<div id="projects-grid">`:

```html
<article class="project-card" data-category="frontend" role="listitem" data-aos>
  <div class="project-num" aria-hidden="true">04</div>
  <div class="project-body">
    <div class="project-cat">Frontend · Category</div>
    <h3 class="project-title">My New Project</h3>
    <p class="project-desc">Short description here.</p>
    <ul class="project-highlights">
      <li>Feature one</li>
      <li>Feature two</li>
    </ul>
    <div class="project-tech">
      <span>React</span><span>Firebase</span>
    </div>
  </div>
  <div class="project-links">
    <a href="YOUR_GITHUB_URL" class="project-link" target="_blank" rel="noopener">GitHub ↗</a>
    <a href="YOUR_DEMO_URL" class="project-link project-link-demo" target="_blank" rel="noopener">Live Demo ↗</a>
  </div>
</article>
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Dark / Light theme** | Persists via `localStorage`, toggleable via ☀/◐ button |
| **Responsive** | Mobile-first; hamburger nav on small screens |
| **Scroll animations** | `IntersectionObserver`-based `data-aos` reveals |
| **Active nav highlight** | Tracks scroll position |
| **Project filter** | Filter by `all / fullstack / frontend / backend` |
| **Resume download** | Click "↓ Resume" button to download PDF |
| **Contact form** | Client-side validation with accessible error messages |
| **Print-ready** | `@media print` hides nav/hero, formats content for printing |
| **Accessible** | Skip-link, ARIA labels, keyboard nav, `role` attributes |

---

## 📬 Contact Form Backend (optional)

The form currently simulates submission. To actually send emails, replace the `setTimeout` block in `script.js` with a real `fetch()` call to:
- [Formspree](https://formspree.io) — add your form endpoint to `<form action="...">`
- [EmailJS](https://emailjs.com) — add their SDK and call `emailjs.sendForm(...)`
- Your own Node/Express backend

---

## 🖨️ Print / PDF Resume

Open the page in a browser → File → Print → "Save as PDF".  
The `@media print` styles in `styles.css` hide the navbar and hero and format the content cleanly.

---

## 🏗️ Tech Stack

- **HTML5** — Semantic elements, ARIA landmarks
- **CSS3** — Custom properties, Grid, Flexbox, `clamp()`, animations
- **Vanilla JS** — No dependencies, ES6+, `IntersectionObserver`

---

Made with ♥ by Shriram Patil
