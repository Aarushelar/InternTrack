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




AI Tool Usage (Code0)

Used Code0 (frigga.code0) in VS Code for:
-Add Dark Mode toggle & Clear Filters UI — Added a theme toggle in the header and a one-click Clear Filters button in the filter bar (App.jsx, FilterBar.jsx, index.css).
- Build summary stats cards for application statuses. Displays live counts for each stage and lets users filter the list by clicking a card.
- Add sample internship data seeder for quick testing. Populates realistic starter applications when running in demo mode or via npm run seed.
- Ignore node_modules, environment secrets and build output. Keeps sensitive.env files and large generated folders out of the GitHub repo.
