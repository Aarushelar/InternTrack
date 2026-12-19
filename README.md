nternTrack

A simple MERN stack app to track internship applications in one place.

Features-

Live Stats: Clickable cards for Total, Applied, Interviewing, Offers, and Rejected.
Add, Edit & Delete: Easy form with input checks and delete confirmation.
Search & Filter: Filter by status, search by company/role, or reset with Clear Filters.
Dark Mode: Switch between light and dark themes.
Next-Step Guidance: Click Get Guidance on any card for 3 quick tips.

Tech Stack-

MongoDB (Database)
Express.js (Backend API)
React.js + Vite (Frontend UI)
Node.js (Server runtime)
Architecture
text

InternTrack/
├── client/   # React UI (App, StatsBar, ApplicationForm, FilterBar, ApplicationCard)
└── server/   # Express API & MongoDB (models, routes, controllers, guidance, seed)

Setup & Installation -
bash
git clone https://github.com/<your-username>/InternTrack.git
cd InternTrack
npm install --prefix server
npm install --prefix client

How to Run
bash
# Terminal 1 (Backend)
npm run dev:memory --prefix server   # Demo mode (or use: npm run dev --prefix server)
# Terminal 2 (Frontend)
npm run dev --prefix client          # Open http://localhost:5173

Run tests: npm test --prefix server

Screenshots

WEBSITE-
<img width="1917" height="971" alt="Screenshot 2026-12-20 003932" src="https://github.com/user-attachments/assets/73c68a3d-78ac-4d73-9d41-5a4a6bddbb0a" />
<img width="1917" height="931" alt="Screenshot 2026-12-20 003815" src="https://github.com/user-attachments/assets/d0bc5fd1-1f3e-4835-a104-a8a29ca0c462" />
<img width="1917" height="971" alt="Screenshot 2026-12-20 003450" src="https://github.com/user-attachments/assets/d3ea6a4f-0ca1-409e-a982-e07ebede963d" />

CODE0 AI-
<img width="1917" height="1075" alt="Screenshot 2026-12-20 004508" src="https://github.com/user-attachments/assets/7b6bb129-83b4-459f-8a40-d089370a6487" />
<img width="1278" height="997" alt="Screenshot 2026-12-20 004702" src="https://github.com/user-attachments/assets/350bf1b0-3794-43b4-bedf-7b44c9f1a1c8" />

AI Tool Usage (Code0)

Used Code0 (frigga.code0) in VS Code for:

I used the Code0 VS Code extension (frigga.code0) to build UI features, add starter data, and keep the repo clean, then tested each change myself.

Specific Code0 Tasks:

Dark Mode & Clear Filters UI (App.jsx, FilterBar.jsx, index.css) — Added theme toggle and filter reset, then tested both in the browser.
Clickable Stats Cards (StatsBar.jsx) — Connected status cards to filter the list; verified counts match.
Sample Data Seeder (seed.js) — Added 4 starter applications for demo mode; verified no duplicates on restart.
Ignore Rules (.gitignore) — Excluded node_modules/ and .env; verified with git status
