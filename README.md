# 🇫🇷 Visha V — French Educator & EdTech Innovator Portfolio

A modern portfolio website built for **Visha V**: French Teacher (Grades 8, 9, 10 CBSE) at United Indian School, Kuwait, Master's Graduate in French Translation & Interpretation (Pondicherry University), Université de Lille Exchange Alum, DELF B2 certified (pursuing DALF C1), and Creator of the French 10 EdTech platform.

---

## 🌟 Key Features

1. **🌐 Instant Bilingual Switcher (EN / FR):**
   - Seamless one-click switch between **English** and **Français**.
   - Translates all content: Hero, Bio, About, Experience, Education, Diplomas, EdTech projects, and Contact.

2. **🌓 Elegant Theme Controller (Dark Mode & French Chic Light Mode):**
   - **Dark Mode:** Deep midnight sapphire, glowing royal indigo/cyan accents, and glassmorphic cards.
   - **Light Mode:** French porcelain chic with royal navy and gold accents.

3. **⚡ Featured AI & EdTech Showcase:**
   - Prominently showcases the **Master Grammar App — CBSE Class 10 French** ([Live Demo Link](https://vvisha48-a11y.github.io/french10/docs/app.html)).
   - **Interactive Live Mini-Verb Simulator**: Visitors can test French verb conjugations (*Parler*, *Finir*, *Aller*) across 6 tenses (*Présent*, *Passé Composé*, *Imparfait*, *Futur Simple*, *Conditionnel*, *Subjonctif*) with colour-coded stems and endings right on the page!

4. **🔊 French Voice Greeting (Web Speech API):**
   - Click "Listen in French: 'Bonjour !'" to hear an authentic French pronunciation greeting directly through your browser.

5. **📄 Printable Official CV Modal (`@media print`):**
   - Clicking **"Resume"** opens a print-ready modal of your updated curriculum vitae.
   - Includes a one-click **"Print / Save PDF"** button formatted cleanly for standard A4 paper with zero website clutter.

6. **💼 Comprehensive Updated Career Timeline:**
   - **2026 Jan – Present:** French Teacher (8th, 9th, 10th CBSE), **United Indian School, Kuwait**.
   - **2025 May – Oct:** French Teacher (CBSE), **New Horizon International School, Bengaluru**.
   - **2023 – 2025:** M.A. French (Translation & Interpretation), **Pondicherry University** (Completed May 2025).
   - **2022 Jan – Jul:** Exchange Program [Translation Studies], **Université de Lille, France**.
   - **2020 – 2023:** B.A. French Literature, **Loyola College, Chennai**.
   - **Diplomas:** DELF B2 (Sep 2024), DELF B1 (Mar 2023), Pursuing DALF C1 at Alliance Française.

7. **📱 Fast Contact Options:**
   - One-click **WhatsApp Chat** (`wa.me/916385544813`).
   - Direct Email composer (`vvisha48@gmail.com`).
   - GitHub link (`vvisha48-a11y`).

---

## 🚀 How to Run Locally

You can open `index.html` directly in any web browser, or run a local dev server with Node.js or Python:

### Option A: Open directly in your browser
Double-click `index.html` in your file explorer.

### Option B: Local Server (Node.js)
```bash
npx serve .
# or
node -e "const http=require('http'),fs=require('fs'),path=require('path');http.createServer((q,s)=>{let f=path.join(__dirname,q.url==='/'?'index.html':q.url);fs.readFile(f,(e,d)=>{s.writeHead(e?404:200);s.end(d)})}).listen(3000,()=>console.log('Running on http://localhost:3000'))"
```

---

## 🌐 How to Host Free on GitHub Pages

1. Create a new GitHub repository named `portfolio` (or `vvisha48-a11y.github.io`).
2. Push `index.html`, `style.css`, `script.js`, and `avatar.jpg` to the repository.
3. In GitHub Settings -> **Pages**, choose the `main` branch and `/ (root)`.
4. Your website will be live at:
   `https://vvisha48-a11y.github.io/portfolio/`
