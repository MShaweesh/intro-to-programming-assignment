# Route Academy — AI & Machine Learning Diploma
## Introduction to Programming (NumPy) Assignment Showcase

- **Student:** Eng. Mohammed Ibraheem Mohammed Shaweesh (Software Engineering Specialist) — المهندس محمد إبراهيم محمد شويش (أخصائي هندسة برمجيات)
- **Supervised by Lecturer:** Eng. Hend Emad — المحاضرة المهندسة هند عماد
- **Mentor:** Eng. Ahmed Abdelkader — المنتور المهندس أحمد عبد القادر
- **Academy:** [Route Academy](https://routeeg.com/)

---

## Features
- **Glassmorphism + AI/ML Neural Theme** aligned with Route Academy's brand identity (`#00298e` Royal Blue, `#00a0cd` Cyan, `IBM Plex Sans Arabic`).
- **Full Bilingual Support (Arabic RTL / English LTR)** with instant switching.
- **Dark Mode & Light Mode** with persistent preferences.
- **Live Date & Time Clock** displaying date + hours, minutes, and seconds.
- **All 6 NumPy Problems** with documented Python code, syntax highlighting, copy-to-clipboard, verified Jupyter outputs, AI/ML engineering relevance notes, and **6 Live Interactive Tensor Simulators**.
- **Download Original `.ipynb`** directly from the page.

---

## Local Development
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages (2 Easy Options)

### Option 1: Automatic via GitHub Actions (Recommended)
1. Initialize Git and push this folder to a new GitHub repository (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "Add Introduction to Programming NumPy Assignment Showcase"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` will build and publish your site automatically at:
   `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`

### Option 2: Direct CLI Deploy (`gh-pages`)
```bash
npm run deploy
```
Then set **Settings → Pages → Source** to the `gh-pages` branch.
