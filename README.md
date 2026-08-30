<div align="center">

# 🧠 Bakhtiar Siddiqui — ML/AI Engineer Portfolio

### End‑to‑end machine learning systems, from data pipeline to deployed product.

<img src="public/assets/avatar.png" width="140" alt="Bakhtiar Siddiqui" style="border-radius: 50%;" />

<p>
  <img src="https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Made%20with-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

<p>
  <a href="#-live-demo"><b>Live Demo</b></a> ·
  <a href="#-features"><b>Features</b></a> ·
  <a href="#-featured-projects"><b>Projects</b></a> ·
  <a href="#-getting-started"><b>Getting Started</b></a> ·
  <a href="#-contact"><b>Contact</b></a>
</p>

</div>

---

## ✨ Overview

This is the source for my personal portfolio — a fast, animated, single‑page site built with **React 19 + Vite + Tailwind CSS**. It's designed to feel less like a static resume and more like a small product: tilt‑interactive cards, a live scroll‑driven hero, a marquee of keywords, and a **working AI‑style resume matcher** that scores a pasted job description against my actual skill set in real time.

I ship ML systems across **NLP, computer vision, and applied data science** — this repo is where I also get to obsess over motion, layout, and interaction design.

## 🖥️ Live Demo

> 🚧 Not deployed yet? Spin it up locally in 60 seconds — see [Getting Started](#-getting-started) — or deploy the `dist/` folder to **Vercel** / **Netlify** / **GitHub Pages** in one click once ready, then drop the link here:
>
> **[your-portfolio-url.com](#)**

## 🚀 Features

| | |
|---|---|
| 🎨 **Motion‑first UI** | Tilt‑reactive project cards, floating stat chips, smooth scroll, and a marquee keyword ticker |
| 🤖 **Live Resume Matcher** | A genuinely interactive widget — paste any job description and watch it match against my real skill set instantly |
| 🧩 **Filterable project grid** | Toggle between NLP / Computer Vision / Data projects with animated modals for deep dives |
| 📊 **Metrics that mean something** | Real numbers — accuracy, latency, efficiency gains — not vanity stats |
| 🌗 **Dark, editorial aesthetic** | Custom type system (Space Grotesk / Plus Jakarta Sans / JetBrains Mono) with an amber accent |
| 📱 **Fully responsive** | Built mobile-first, tested down to small viewports |
| ⚡ **Zero-bloat stack** | React + Vite + Tailwind — no heavy UI kit, just `lucide-react` for icons |

## 🧠 Featured Projects

<table>
<tr>
<td width="33%">

<img src="public/assets/project_nlp.png" alt="AI Resume Analyzer" />

**AI Resume Analyzer & Job‑Matching System**
`NLP` `TF‑IDF` `Cosine Similarity` `Streamlit`

TF‑IDF + cosine‑similarity matching engine hitting **~80–85% relevance accuracy** across 50+ resume/JD pairs, cutting manual screening effort by **~60%**.

</td>
<td width="33%">

<img src="public/assets/project_vision.png" alt="Real-Time Facial Recognition" />

**Real‑Time Facial Recognition System**
`Computer Vision` `OpenCV` `Deep Embeddings`

Live‑webcam face detection + recognition pipeline at **~90% accuracy** and **~200–300ms/frame**, with a **~25%** inference speed‑up after profiling.

</td>
<td width="33%">

<img src="public/assets/project_price.png" alt="AI Price Tracker" />

**AI‑Powered Price Tracker & Prediction Engine**
`Web Scraping` `Regression` `Time Series`

Automated scraper + regression pipeline over 100+ product price points, forecasting trends at **~75–80% accuracy** to surface optimal buying windows.

</td>
</tr>
</table>

Each card in the live site opens a full case‑study modal — problem, solution, architecture flow, and measurable outcomes.

## 🛠️ Tech Stack

**Frontend**
```
React 19 · Vite 8 · Tailwind CSS 3 · lucide-react
```

**ML / AI (what the projects are actually built with)**
```
Python · Scikit-learn · OpenCV · Keras · TF-IDF & Cosine Similarity
Pandas · NumPy · SQL · Prompt Engineering · RAG fundamentals
```

## 📂 Project Structure

```
PORTFOLIO/
├── public/
│   ├── assets/            # Project + avatar images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Landing section
│   │   ├── Metrics.jsx           # Stat strip + keyword marquee
│   │   ├── Capabilities.jsx      # Architect / Stack / Vision pillars
│   │   ├── Projects.jsx          # Filterable project grid
│   │   ├── ProjectModal.jsx      # Case-study deep dive
│   │   ├── Skills.jsx            # Grouped skill chips
│   │   ├── LiveResumeMatcher.jsx # Interactive JD-matching demo
│   │   ├── Contact.jsx           # Contact form + socials
│   │   ├── Navbar.jsx
│   │   ├── TiltCard.jsx          # Reusable 3D tilt wrapper
│   │   └── SocialIcons.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## ⚡ Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/bakhtiarsiddiqui/PORTFOLIO.git
cd PORTFOLIO

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Then open **http://localhost:5173** — the site hot‑reloads as you edit.

<details>
<summary><b>Other scripts</b></summary>

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Lint with oxlint
```

</details>

## 📬 Contact

<div align="center">

I'm currently open to ML/AI engineering roles.

[![Email](https://img.shields.io/badge/Email-bakhtiarsiddiqui2%40gmail.com-F2A81C?style=for-the-badge&logo=gmail&logoColor=white)](mailto:bakhtiarsiddiqui2@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](#)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bakhtiarsiddiqui)

</div>

---

<div align="center">

Built with 🖤 by **Bakhtiar Siddiqui** — B.Tech CS (AI/ML), graduating 2027.

⭐ If you like the design or the resume‑matcher demo, a star on the repo is always appreciated.

</div>
