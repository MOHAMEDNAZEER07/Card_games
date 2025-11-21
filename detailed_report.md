📄 Project Report – DragonBall Battle Card Game (FastAPI + Next.js)
1. Project Overview

This project is a full-stack Dragon Ball–themed battle card game built using:

FastAPI (Backend)

Next.js (Frontend)

DragonBall API (Data Source)

The game dynamically fetches characters from the DragonBall API, generates battle stats (Attack, Defense, Speed, Ki Level), and simulates a turn-based fight complete with:

Card UI animations

Aura glow effects

Health bar updates

Event logs

Sound effects (charging + Kamehameha impact)

The game is fully dynamic — not limited to Goku. Any character in the API can be used as a fighter.

2. Tech Stack
Backend (FastAPI)

Python 3.x

FastAPI

Uvicorn

Httpx

Custom utilities for KI parsing and battle logic

Frontend (Next.js)

React 18

Howler.js (sound handling)

Custom CSS for animations and aura glow

Responsive layout for battle arena

3. Key Features
✔ Dynamic Character Fetching

Characters are fetched in real time from the DragonBall API.
No hard-coded characters.

✔ Battle Engine (Turn-by-Turn)

Speed determines who attacks first

Attack vs Defense damage calculation

Critical hits based on speed

HP system derived from combined stats

Up to 200 turns max

✔ Fully Animated UI

Hover aura glow

Animated health bars

“VS” view battlefield

Event feed showing battle updates

✔ Sound Effects

Charging aura before battle

Kamehameha-like final sound after the winner is decided

✔ Modular Codebase

Backend and frontend are separated for easy deployment.

4. System Architecture
          ┌────────────────────┐
          │ DragonBall API      │
          │ (characters JSON)   │
          └─────────▲──────────┘
                    │
             httpx fetch
                    │
          ┌─────────┴──────────┐
          │     FastAPI         │
          │  /api/battle        │
          │  /api/characters    │
          └─────────▲──────────┘
                    │ JSON
                    ▼
           ┌─────────────────┐
           │   Next.js UI    │
           │  Card Renderer  │
           │ Sound + FX      │
           └─────────────────┘

5. Backend Logic Summary
1. Parse KI values

Handles strings like:

"60.000.000"

"3 Billion"

"90 Septillion"

Converts them into integers for calculation.

2. Generate Stats

Each character gets:

Attack

Defense

Speed

Ki Level (max transformation KI)

Saiyans get buffs automatically.

3. Battle Simulation

Speed decides turn order

Randomized hit/crit logic

Defense reduces damage

HP decreases live

Events logged and sent to frontend

6. Frontend Logic Summary
1. Random Fighters

Fetch two random characters from the backend.

2. Battle Button

Calls /api/battle → receives:

initial HP

fighter stats

event sequence

winner

3. Live Event Playback

Events run one-by-one with animations and sound FX.

4. UI Elements

Character Cards

Health Bars

VS Arena

Event Feed

7. How to Run the Project
Backend
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

Frontend
cd frontend
npm install
npm run dev


Next.js dev server runs at:
➡ http://localhost:3000

FastAPI backend runs at:
➡ http://localhost:8000

8. How the Battle Works (Formula)
Damage Calculation
base_damage = attack * (0.8–1.4)
              - defense * (0.3–0.8)

Critical Hit
chance = speed / 300
crit_damage = base_damage * 1.5

HP System
HP = (attack + defense + speed) * 2


Winner is:

Fighter with HP > 0

or highest score if turns exceed limit

9. Future Improvements

Real multiplayer using WebSockets

Card collection system

Character rarity levels

Transformation system mid-battle

FX upgrades using Framer Motion

Raid bosses (Jiren, Beerus, Moro)

🧾 GitHub README.md (Ready to Copy)
DragonBall Battle Card Game (FastAPI + Next.js)

A fully dynamic Dragon Ball card battle game powered by the DragonBall API, featuring:

FastAPI backend battle simulator

Next.js animated front-end

Aura glow, health bars, sound effects

Random fighters

Turn-based combat engine

🚀 Live Features

✔ Dynamic character fetching
✔ Turn-based engine
✔ Critical hits
✔ Event-based playback
✔ Sound effects
✔ Animated UI
✔ Health bars

🛠 Tech Stack
Backend

FastAPI

Uvicorn

Httpx

Frontend

Next.js

React

Howler.js

📦 Installation
Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

Frontend
cd frontend
npm install
npm run dev


You must add this in next.config.js:

async rewrites() {
  return [
    { source: '/api/:path*', destination: 'http://localhost:8000/api/:path*' }
  ]
}

🧠 How It Works
1. Fetch characters
2. Generate stats
3. Simulate damage
4. Update HP
5. Send animations and events to UI
6. Declare winner with sound FX
📸 Screenshots

Add your screenshots here:

/screenshots/home.png

/screenshots/battle.png

🎯 About the Project

This project is built for fun and as a demonstration of:

API integration

Frontend/Backend architecture

Animation + sound design

Turn-based game logic