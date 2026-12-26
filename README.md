# Pulasani Navaroj Reddy — Personal Portfolio

[![GitHub Profile](https://img.shields.io/badge/GitHub-navarojreddy48-181717?style=flat-square&logo=github)](https://github.com/navarojreddy48)
[![LinkedIn Profile](https://img.shields.io/badge/LinkedIn-navarojreddy48-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/navarojreddy48)
[![Portfolio Website](https://img.shields.io/badge/Website-Live%20Portfolio-4263EB?style=flat-square)](https://navaroj.netlify.app/)

Welcome to the source repository for the personal portfolio of **Pulasani Navaroj Reddy**, a Computer Science Engineering (AI & ML) student at MLR Institute of Technology, Hyderabad. 

This portfolio showcases end-to-end projects spanning **Machine Learning, Computer Vision, Agentic AI, and Full-Stack Web Development**, built with a focus on performant, accessible, and user-centered engineering.

---

## ⚡ Highlights & Features

- **Zero Heavy Frameworks:** Hand-crafted using vanilla HTML5, modern semantic CSS3, and modular ES6+ JavaScript for instant load times and zero build dependencies.
- **Visual Identity & Custom SVGs:** Bespoke SVG branding, real project screenshots, and custom badge icons.
- **Live GitHub Activity:** Dynamic client-side integration with the GitHub REST API displaying public repository count, followers, and recently updated repositories.
- **Interactive Project Filtering:** Accessible, filterable gallery (`More work`, `AI & machine learning`, `Full-stack`) with live screen-reader announcements (`aria-live`).
- **Glass Design System:** Translucent dark surfaces and shared design tokens in plain CSS, with solid fallbacks where background blur is unsupported or transparency is reduced.
- **Interactive Hero:** The name's letters swell under the cursor, and the portrait shifts gently on a glass disc.
- **Restrained Motion:** Short spring transitions and reveals that switch off with `prefers-reduced-motion`.
- **Accessibility & Contrast Focused:** Audited color contrast ratios (WCAG AA compliant), skip-to-content links, visible focus outlines, and keyboard accessibility.

---

## 🚀 Featured Projects

| Project | Tech Stack | Highlights | Links |
| :--- | :--- | :--- | :--- |
| **NeuroInsight** | React, TypeScript, FastAPI, PyTorch, TensorFlow, Grad-CAM, SHAP | Explainable multimodal AI system that places a person into CN, MCI or AD from 3D MRI, amyloid PET (18F-AV45) and clinical data. Correct for 173 of 203 held-out participants (85.2%); a separate CN vs AD model without cognitive tests was correct for 74 of 82 (90.2%). | [Repo](https://github.com/navarojreddy48/NeuroInsight) |
| **ShopDesk** | Electron, React, TypeScript, SQLite, Tailwind CSS | Freelance Windows billing software for farm supplies shops: GST invoices, stock by batch and expiry, customer dues, encrypted backups and offline records. In use at a shop. | [Repo](https://github.com/navarojreddy48/ShopDesk) · [Project overview](https://navaroj.netlify.app/projects/shopdesk.html) |
| **Cotton Leaf Disease Prediction** | Python, OpenCV, Flask | Computer vision app that measures leaf damage from color and shape, and outlines signs of disease on the photo. | [Repo](https://github.com/navarojreddy48/CottoVision) · [Demo](https://cotton-leaf-disease-prediction-with.onrender.com/) |
| **Hostel Connect** | React, Flask, MySQL, Agentic AI | Comprehensive operations platform featuring 5 role-based dashboards (Admin, Warden, Student, Security, Technician) with an agentic monitoring layer for automated alerts. | [Repo](https://github.com/navarojreddy48/HostelConnect) · [Demo](https://hostelconnect.site/) |
| **NeuroFleetX** | React, Java Spring Boot, MySQL, Vite | Team project (my role: frontend and database management). Urban fleet operations platform with simulated vehicle tracking, traffic views and separate admin, manager, driver and customer portals. | [Repo](https://github.com/navarojreddy48/NeuroFleetX) |
| **Restaurant Competitor Price Watcher** | React, Flask, MySQL, BeautifulSoup | Competitor menu scraping engine with scheduled data pipelines, pricing analytics, and automated price-drop notifications. | [Repo](https://github.com/navarojreddy48/PriceWatcher_AI) |
| **Samvahi** | Flutter, Dart, SQLCipher, Supabase | Offline-first Android app for records of money between people, with shared accounts and groups. | [Repo](https://github.com/navarojreddy48/samvahi) · [Download](https://navarojreddy48.github.io/samvahi/) |
| **AegisVault** | Kotlin, Jetpack Compose, Google Tink | Offline, encrypted Android vault for notes, photos, documents and videos. | [Repo](https://github.com/navarojreddy48/AegisVault) · [Download](https://github.com/navarojreddy48/AegisVault/releases/latest/download/AegisVault.apk) |

---

## 🛠️ Tech Stack & Skills

- **Languages:** Python, Java, JavaScript (ES6+), SQL, HTML5, CSS3
- **AI & Data Science:** PyTorch, OpenCV, Image Processing, Scikit-learn, Grad-CAM, SHAP, Agentic AI
- **Web & Backend:** React.js, FastAPI, Flask, Spring Boot, REST APIs, Microservices, JWT Authentication
- **Databases & Tools:** PostgreSQL, MySQL, Git, GitHub, VS Code, Jupyter Notebook

---

## 📂 Repository Structure

```text
portfolio/
├── index.html                 # Main portfolio HTML with semantic markup
├── styles.css                 # Responsive styling, design tokens & animations
├── script.js                  # Navigation, filter logic, GitHub API integration
├── project.js                 # Screenshot popup for the project overview pages
├── projects/                  # One project overview page per project
├── 404.html                   # Shown for addresses that do not exist
├── robots.txt, sitemap.xml    # Help search engines find every page
├── Navaroj-Reddy-Resume.pdf   # Downloadable resume
├── Navaroj-Reddy-Resume-with-Photo.pdf
├── README.md                  # Project documentation
├── QA_REPORT.md               # Accessibility & readability verification report
└── src/
    └── assets/
        ├── fonts/             # Instrument Serif and Inter (SIL Open Font License)
        ├── branding/          # Custom SVG logos & monogram marks
        ├── certificates/      # Certificate images and badge
        ├── resume/            # Resume page images for the popup
        ├── hero/              # Portrait, plus the leaf photos used by the Cotton Leaf project overview
        ├── project-covers/    # Main image for each project
        ├── project-shots/     # Extra screenshots for the project overviews
        └── project-logos/     # Vector logos for individual projects
```

---

## 💻 Local Development & Preview

Because this project is built entirely with vanilla web standards, you can preview it locally using any static web server:

### Option 1: Python
```bash
# In the portfolio directory
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 2: VS Code Live Server
Open the project folder in VS Code, right-click `index.html`, and choose **"Open with Live Server"**.

### Option 3: Node `serve` / `npx`
```bash
npx serve .
```

---

<details>
<summary>📬 Contact Details</summary>
<br>

- **Email:** [navarojreddy48@gmail.com](mailto:navarojreddy48@gmail.com)
- **LinkedIn:** [linkedin.com/in/navarojreddy48](https://www.linkedin.com/in/navarojreddy48)
- **GitHub:** [github.com/navarojreddy48](https://github.com/navarojreddy48)

</details>

## Database and admin page

Optional. See [supabase/README.md](supabase/README.md).
