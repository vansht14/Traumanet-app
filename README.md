# TraumaNet — Emergency Trauma Triage & Hospital Routing Platform

**Live Website:** [https://traumanet-app.vercel.app/](https://traumanet-app.vercel.app/)

**TraumaNet** is a Next.js web application for coordinating emergency trauma care across **Paramedics**, **Hospital ER teams**, and **Families** (Nagpur Pilot network). It combines patient vitals assessment, hospital ICU routing, CGHS bill auditing, and real-time demo simulation — and works **out of the box with built-in deterministic fallbacks** (no API key required to run).

---

## Languages, Frameworks & Technologies Used
- **Languages:** TypeScript (`5.5`), TSX (React), CSS, JSON
- **Web Framework:** Next.js `14` (App Router & API Routes), React `18`
- **Styling & UI:** Tailwind CSS `3.4`, `lucide-react` icons, `framer-motion`, `clsx`, `tailwind-merge`
- **Maps & Visualization:** Leaflet (`leaflet`)
- **AI & Clinical Logic:** Google Gemini (`@google/generative-ai`) with built-in deterministic ATLS / CGHS offline fallback engines
- **State, Sync & Persistence:** React Context, Browser `BroadcastChannel`, Firebase / Firestore SDK (`firebase`), PWA Service Worker (`public/sw.js`) & Web Audio API

---

## Key Pages & Routes

| Route | Screen | Purpose |
|---|---|---|
| `/` & `/dashboard` | **Command Dashboard** | Overview of active emergency sessions, metrics, and quick navigation |
| `/paramedic` | **Paramedic View** | Enter vitals, clinical notes, run triage, and route to a hospital |
| `/hospital-er` | **Hospital ER Command** | Manage ICU bed holds, accept/reroute patients, and view alerts |
| `/family-portal` | **Family Portal** | Pre-admission details, ABHA/insurance info, and cost breakdown |
| `/emergency` | **Active Emergency** | Live emergency status, vitals monitor, and hospital matching |
| `/hospitals` | **Hospital Directory** | Browse Nagpur trauma centers, ICU beds, and trauma levels |
| `/audits` | **Bill Guard Audits** | Compare hospital bills against CGHS package caps |
| `/map` | **Live Map** | Interactive Leaflet map of Nagpur corridors and hospitals |
| `/live` | **Live Cockpit** | Real-time synchronized multi-role status view |
| `/admin-demo` | **Demo Control Panel** | Trigger demo scenarios and test `/api/triage` |

---

## How to Run Locally (2 Steps)

### Prerequisites
- **Node.js 18+** (with `npm`)

### Steps
```bash
git clone https://github.com/vansht14/Traumanet-app.git
cd Traumanet-app
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

*(Optional)* To use a live Gemini API key, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY`. Without a key, TraumaNet runs using its built-in deterministic clinical fallback.

### Production Build Check
```bash
npm run build
npm run start
```

### Live Deployment
Hosted on Vercel: **[https://traumanet-app.vercel.app/](https://traumanet-app.vercel.app/)** (`vercel.json` included).
