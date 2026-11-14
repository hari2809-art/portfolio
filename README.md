# Harinath Gurram — Personal Portfolio Website
> **Beyond Data. Into Intelligence.**  
> *Turning complex data into meaningful insights and building intelligent solutions through technology.*

[![Deploy to GitHub Pages](https://github.com/hari2809-art/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/hari2809-art/portfolio/actions/workflows/deploy.yml)

A modern, minimal dark premium personal portfolio website designed and built for **Harinath Gurram**, an AI & ML graduate targeting **Data Analyst** and entry-level technology roles.

**Live Website:** [https://hari2809-art.github.io/portfolio/](https://hari2809-art.github.io/portfolio/)

---

## ✦ Key Highlights & Features

- **Minimal Dark Premium Design System:**
  - One primary refined accent color (`#6366f1` Indigo).
  - Complete dark and light mode color palettes with zero theme flash.
  - Smooth toggle with automatic system theme preference detection and `localStorage` persistence.
- **Lightweight Interactive Particle Background:**
  - Canvas-based subtle floating particles with gentle connecting lines.
  - Zero heavy 3D dependencies.
  - Fully respects `prefers-reduced-motion` accessibility settings.
- **Modern Editorial Layouts:**
  - Sticky blurred navigation bar with active section indicator and smooth scrolling.
  - Recruiter-focused Hero section with verified metrics (8.65 CGPA, 10K+ records, 87.7% accuracy).
  - Compact About section with structured details and an active availability badge.
- **7 Categorized Technical Skills:**
  - Programming, Data Analysis, Data Visualization, Databases, Machine Learning, Web Technologies, and Tools.
  - Clean uniform cards without arbitrary percentage bars.
- **4 Featured Practical Projects:**
  1. **Zomato Sentiment Analysis** (NLP, TF-IDF, Logistic Regression, K-Means, PCA) — [GitHub](https://github.com/hari2809-art/Zomato-Project)
  2. **iTunes Music Store Analysis** (MySQL, SQL, Power BI) — [GitHub](https://github.com/hari2809-art/Itunes-project)
  3. **Netflix Clustering** (Python, Scikit-learn, EDA) — [GitHub](https://github.com/hari2809-art/Netflix-Clustering)
  4. **Customer Data Analysis** (SQL, Power BI Dashboard) — *Repository pending upload*
  - Includes interactive image lightbox preview for high-resolution dashboard inspections.
- **Timeline & Verified Academics:**
  - Compact vertical timeline for internships (SkillDzire & Indo-Synchronization).
  - Education cards: B.Tech AIML (8.65 CGPA), Intermediate (95.2%), SSC (9.7 GPA).
- **Interactive Certificate Viewer Modal:**
  - DataMites Certified Data Analyst (CDA) — 112 hours.
  - Tata Data Analytics Virtual Job Simulation (Forage).
  - GeeksforGeeks JavaScript Certification.
- **Resume Actions:**
  - One-click Download PDF resume (`Harinath_Gurram_Resume.pdf`).
  - View Resume in a new browser tab.
- **Interactive Contact Section:**
  - Form validation for required fields and email format.
  - Loading states, success alerts, and duplicate submission prevention.
  - Direct EmailJS integration ready via environment variables + fallback to pre-filled mailto.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animation:** HTML5 Canvas Particle Engine + CSS Smooth Transitions

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/hari2809-art/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will be live at `http://localhost:5173`.

---

## 📦 Building for Production

```bash
npm run build
```
This generates an optimized production bundle in `./dist` with relative asset paths suitable for GitHub Pages or any static host.

Preview production build locally:
```bash
npm run preview
```

---

## 🌐 GitHub Pages Deployment Setup

The repository includes a ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push your code to the `main` branch of `https://github.com/hari2809-art/portfolio`.
2. On GitHub, navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The workflow will automatically trigger on push and deploy `./dist` to `https://hari2809-art.github.io/portfolio/`.

---

## 📧 Email Integration Setup (Optional)

The contact form is pre-configured to work with [EmailJS](https://www.emailjs.com/). If environment variables are not provided, it gracefully falls back to launching the visitor's default email client with the message pre-filled.

To enable direct automated email delivery:
1. Create a free account on [EmailJS](https://www.emailjs.com/).
2. Create an Email Service and an Email Template.
3. In the project root, create a `.env.local` file:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
4. Restart the development server or rebuild.

---

## 📄 License
© 2026 Harinath Gurram. All rights reserved.
