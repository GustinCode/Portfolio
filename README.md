# Gustavo Henrique — Developer & AI Portfolio

Modern, minimalist, and fully JSON-driven developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS**, **Framer Motion**, and **Resend**.

Designed both as my personal engineering showcase ([Live Portfolio](https://vertex-app.vercel.app)) and as a **modular open-source template** that anyone can fork and customize by editing JSON files—without touching React components.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-08080a?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-08080a?style=for-the-badge&logo=tailwindcss&logoColor=38B2AC)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-08080a?style=for-the-badge&logo=framer&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-08080a?style=for-the-badge&logo=resend&logoColor=white)

---

## Key Features

- **100% Modular JSON Content (`src/app/data/`):** Navigation links, animated metrics, skills/education tabs, software projects, and AI projects are all driven by clean JSON files.
- **Dedicated `Projects` & `AI` Sections:** Separate showcases for Web/Mobile software (`#projects`) and AI/Automation engineering (`#ai`) with **auto-generated filter pills** derived directly from your JSON tags.
- **First-Class Support for Private Repositories:** Set `"github": "#"` on commercial SaaS or proprietary client work to automatically display a `Private Repo` badge and hide broken links while still linking to a `Live Demo` (or displaying a `Private Case Study` badge).
- **Zero-Domain Resend Contact API (`/api/send`):** Works out of the box using Resend's `onboarding@resend.dev` sender + `reply_to` (no paid custom domain required), with HTML sanitization, payload validation, and an invisible anti-spam honeypot.
- **Performance & UX Ready:** Optimized `next/image` WebP delivery, active scroll-section highlighting in the navbar, locked dark color scheme (`#08080a`), OpenGraph/Twitter metadata, Vercel Analytics & Speed Insights, and direct native PDF resume download.

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── curriculum/               # Resume PDF served by the "Download CV" button
│   └── images/
│       └── projects/             # Project cover screenshots & fallback template
├── src/
│   └── app/
│       ├── api/send/route.js     # Serverless Resend email endpoint
│       ├── components/           # Modular UI sections (Hero, About, Projects, AI, Contact)
│       ├── data/                 # JSON files for zero-code portfolio customization
│       │   ├── achievementList.json
│       │   ├── aiProjectData.json
│       │   ├── navLinks.json
│       │   ├── projectData.json
│       │   └── TabData.json
│       ├── globals.css
│       ├── layout.js
│       ├── not-found.js
│       └── page.js
├── .env.example                  # Safe environment variable template
└── package.json
```

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/GustinCode/Portfolio.git
cd Portfolio
nvm install
nvm use
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` (which is ignored by Git):

```bash
cp .env.example .env.local
```

Fill in your Resend credentials in `.env.local`:

```dotenv
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
FROM_EMAIL="your-resend-account-email@gmail.com"
```

> **Using Resend without a custom domain:** By default, `/api/send` sends from `onboarding@resend.dev` directly to `FROM_EMAIL` and sets `reply_to` to the visitor's email. Make sure `FROM_EMAIL` matches the email address registered on your [Resend](https://resend.com) account. If you later verify a custom domain, simply set `RESEND_FROM_ADDRESS="Your Name <contact@yourdomain.com>"`.

### 3. Run Locally & Build

```bash
# Start development server on http://localhost:4000
npm run dev

# Run ESLint & verify production build
npm run lint
npm run build
```

Open [http://localhost:4000](http://localhost:4000) in your browser.

---

## Customizing for Your Own Portfolio (Fork Guide)

Edit the JSON files inside `src/app/data/` to make this portfolio yours:

| File | Purpose |
| :--- | :--- |
| `navLinks.json` | Top navigation bar links (`#about`, `#projects`, `#ai`, `#contact`). |
| `achievementList.json` | Animated counter metrics (`metric`, `value`, `prefix`, `postfix`). |
| `TabData.json` | `About Me` tabs (`Skills` supports `{ "name": "Python", "icon": "python" }`, custom `/images/...` icon paths, or plain strings). |
| `projectData.json` | Main **Projects** section cards. Filter buttons are generated automatically from `"tag"`. |
| `aiProjectData.json` | Dedicated **AI** section cards. Leave as `[]` to automatically hide the AI section. |

### Card JSON Schema (`projectData.json` & `aiProjectData.json`)

```json
{
  "id": 1,
  "title": "Project Name",
  "description": "Concise architectural summary and problem solved.",
  "status": "Completed",
  "created_at": "2026-12-08",
  "image": "/images/projects/template_project_image.jpeg",
  "tag": ["All", "Web"],
  "stack": ["Next.js", "TypeScript", "Docker"],
  "github": "https://github.com/username/repo",
  "preview": "https://your-live-demo.com"
}
```

- Set `"github": "#"` if the repository is private/proprietary.
- Set `"preview": "#"` if there is no public live deployment.
- Replace `public/curriculum/CV.GustavoHenrique.pdf` (and update the `href` in `HeroSection.jsx`) with your own resume PDF.

---

## License & Contact

Released under the [MIT License](./LICENSE).

- **Author:** Gustavo Henrique ([@GustinCode](https://github.com/GustinCode))
- **LinkedIn:** [linkedin.com/in/gustavohenrique-dev](https://www.linkedin.com/in/gustavohenrique-dev/)
- **Email:** [gustavogoncalves3ch@gmail.com](mailto:gustavogoncalves3ch@gmail.com)
