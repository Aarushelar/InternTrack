InternTrack

A MERN stack app to track internship applications. It lets users update application statuses with one click. Users can. Filter applications. The app also gives next-step guidance using AI or offline tips.

Tech Stack

Features: Live clickable stats cards, Add/Edit/Delete with validation, status filter + search and Get Guidance tips (Gemini AI or built-in offline tips).

Stack: MongoDB, Express.js, React.js (Vite), Node.js.

Structure: client/ (React UI). Server/ (Express API & MongoDB models).

Setup & Run

bash

npm install --prefix server

npm install --prefix client

npm run dev:memory --prefix server   # Terminal 1 (or use server/.env with MONGODB_URI)

npm run dev --prefix client          # Terminal 2 -> open http://localhost:5173

Tests: npm test --prefix server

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
-Add Dark Mode toggle & Clear Filters UI — Added a theme toggle in the header and a one-click Clear Filters button in the filter bar (App.jsx, FilterBar.jsx, index.css).
- Build summary stats cards for application statuses. Displays live counts for each stage and lets users filter the list by clicking a card.
- Add sample internship data seeder for quick testing. Populates realistic starter applications when running in demo mode or via npm run seed.
- Ignore node_modules, environment secrets and build output. Keeps sensitive.env files and large generated folders out of the GitHub repo.
