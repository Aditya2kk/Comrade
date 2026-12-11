# Comrade — Frontend

Frontend for **Comrade**, a study planning and accountability web app built with HTML, CSS, and vanilla JavaScript.

## Pages

- `index.html` — Landing page with product overview, interactive course preview, and login navigation
- `login.html` / `admin-login.html` — Student and admin sign-in pages with portal switcher animation
- `dashboard.html` — Student workspace (Home, Today's Focus, Adaptive Roadmap, Custom Course Analyzer, Goal Feasibility, Behaviour Rules, Calls & Accountability settings, Future Self simulator, Progress charts, Notifications bell, Day/Night mode)
- `admin.html` — Admin dashboard for learner overview, escalation logs, rules, and cohort broadcasts

## Features

- Add custom courses or upload a syllabus file (`.txt`, `.md`, `.csv`, `.json`) to generate a staged roadmap
- Goal feasibility calculator and adaptive daily workload (`Recovery`, `Balanced`, `Stretch`)
- Call preferences with phone number, preferred call language (with live language autocomplete under Other), automatic rescheduling after missed Day 2 calls, and optional parent/relative reminder opt-in & opt-out
- Admin broadcast notifications delivered to the student notification bell
- Client-side persistence using `localStorage` and Day/Night theme toggle

## Run Locally

Open a terminal in the project folder and start any static server:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500/`.

## Demo Accounts

- **Student:** `aditya@student.dev` / `student123`
- **Admin:** `admin@comrade.ai` / `admin123` (Access Key: `COMRADE-ADMIN`)
