# Mudavath Hariprasad — Portfolio Website

Modern, responsive, and high-converting personal portfolio website built for **Mudavath Hariprasad** using Next.js App Router, TypeScript, Tailwind CSS, Lucide React icons, Next-Themes, and Framer Motion micro-interactions.

---

## 🚀 Features

- **Theme Toggle:** Dark Mode & Light Mode support with smooth transition (`next-themes`).
- **Hero Section:** Dynamic headline, animated terminal code snippet card, CTA buttons, and direct social profile links (GitHub, LinkedIn, LeetCode, HackerRank).
- **About Me:** B.Tech CSE (Data Science) profile story, academic standings (CGPA: 7.41), core values, and soft skills badges.
- **Skills Grid:** Interactive skills showcase categorized by Languages, Machine Learning & AI, Web Technologies, Databases, and Tools.
- **Projects Showcase:** Detailed card grid featuring:
  1. *Hybrid Serenity Sync* (AI Emotion Detection System with Explainable AI & Gen AI).
  2. *Bitcoin Price Prediction* (ML Cryptocurrency Forecasting Pipeline with XGBoost & Flask).
  - Includes interactive detail modal popups & direct code repository links.
- **Education & Credentials:** Academic timeline at Global Institute of Engineering & Technology, plus verified Infosys Springboard certifications.
- **Working Contact Form:** Interactive form with one-click copy actions for email (`hariprasad4876@gmail.com`) and phone (`+91 6300497963`).
- **Zero-Config Vercel Deployment:** Built and structured for seamless deployment on Vercel.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Themes:** `next-themes`

---

## 💻 Local Development Setup

### 1. Install Node.js
Ensure you have **Node.js (v18+)** installed on your machine.

### 2. Install Dependencies
Open your terminal in the project directory (`c:\Users\Harimudavath21\OneDrive\Desktop\portfolio`) and run:

```bash
npm install
```

### 3. Run Development Server
Start the Next.js local dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view your portfolio.

### 4. Build for Production (Verification)
To verify there are zero build errors:

```bash
npm run build
```

---

## 🌐 How to Push to GitHub & Deploy on Vercel

### Step 1: Push Code to GitHub

1. Open your terminal in the portfolio directory:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Mudavath Hariprasad Portfolio"
   ```
2. Create a new repository on [GitHub](https://github.com/new) named `portfolio` or `hariprasad-portfolio`.
3. Link your local repo and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/harimudavath21/portfolio.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel (Zero-Config)

1. Go to [Vercel](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New..."** -> **"Project"**.
3. Select your `portfolio` repository from GitHub.
4. Keep all default settings (Framework Preset: **Next.js**).
5. Click **"Deploy"**.

Vercel will automatically build and publish your site with a custom `.vercel.app` URL within 1-2 minutes! Continuous Deployment will automatically deploy any new commits pushed to GitHub.
