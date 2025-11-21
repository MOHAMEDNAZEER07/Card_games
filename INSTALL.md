# 🚀 Complete Installation & Setup Guide

## Prerequisites
- Python 3.8 or higher
- Node.js 18 or higher
- PowerShell (Windows)

---

## 📦 Step-by-Step Installation

### Step 1: Install Backend Dependencies

Open PowerShell in the `backend` folder:

```powershell
cd backend

# Create virtual environment (if not exists)
python -m venv .venv

# Activate virtual environment
.venv\Scripts\Activate.ps1

# Install all dependencies
pip install -r requirements.txt
```

**Expected output:**
```
Successfully installed fastapi-0.104.1 uvicorn-0.24.0 httpx-0.25.1 
pydantic-2.5.0 python-socketio-5.10.0 python-multipart-0.0.6
```

---

### Step 2: Install Frontend Dependencies

Open a NEW PowerShell window in the `frontend` folder:

```powershell
cd frontend

# Install all npm packages
npm install
```

**Expected output:**
```
added 250+ packages in 30s
```

**Important:** Make sure `socket.io-client` is installed. Check with:
```powershell
npm list socket.io-client
```

If not installed:
```powershell
npm install socket.io-client
```

---

### Step 3: Start the Backend Server

In the backend terminal:

```powershell
cd backend
.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
```

**Expected output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

**Keep this terminal open!**

---

### Step 4: Start the Frontend Server

In the frontend terminal:

```powershell
cd frontend
npm run dev
```

**Expected output:**
```
ready - started server on 0.0.0.0:3000
Local:        http://localhost:3000
```

**Keep this terminal open!**

---

## ✅ Verification

### Check Backend:
Open http://localhost:8000 in browser.

You should see:
```json
{"message":"DragonBall Battle Card Game API","status":"running"}
```

### Check Frontend:
Open http://localhost:3000 in browser.

You should see:
- "DragonBall Battle Card Game" title
- "Play Online" button
- How to play instructions

---

## 🎮 Test Multiplayer

### Option 1: Two Browser Windows
1. Open http://localhost:3000 in Chrome
2. Open http://localhost:3000 in Edge (or Chrome Incognito)
3. In both windows:
   - Click "Play Online"
   - Enter a name
   - Click "Quick Match"
4. Both should connect and see characters!

### Option 2: Two Tabs (Private Room)
1. **Tab 1**: Create Room → Get room code
2. **Tab 2**: Join Room → Enter code
3. Both tabs should show characters

---

## 🐛 Troubleshooting

### "Module not found: python-socketio"
```powershell
cd backend
.venv\Scripts\Activate.ps1
pip install python-socketio python-multipart
```

### "Cannot find module 'socket.io-client'"
```powershell
cd frontend
npm install socket.io-client
```

### Backend won't start
```powershell
# Check Python version
python --version  # Should be 3.8+

# Recreate virtual environment
cd backend
Remove-Item -Recurse -Force .venv
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Frontend won't start
```powershell
# Clear cache and reinstall
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force .next
npm install
npm run dev
```

### WebSocket connection failed
- Make sure backend is running on port 8000
- Check browser console (F12) for errors
- Try refreshing the page
- Check firewall settings

### Characters not loading
- Backend might not be running
- Check backend terminal for errors
- Verify DragonBall API is accessible
- Check browser console for fetch errors

---

## 🎯 Quick Commands Reference

### Backend:
```powershell
# Start backend
cd backend
.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000

# Check if running
curl http://localhost:8000
```

### Frontend:
```powershell
# Start frontend
cd frontend
npm run dev

# Build for production
npm run build
npm start
```

### Both (Easy Mode):
```powershell
# From root directory
.\start-game.ps1
```

---

## 📁 File Structure Check

Verify you have these files:

```
cards_games/
├── backend/
│   ├── main.py              ✅
│   ├── utils.py             ✅
│   ├── game_manager.py      ✅
│   ├── requirements.txt     ✅
│   └── .venv/              (created after setup)
├── frontend/
│   ├── app/
│   │   ├── page.tsx         ✅
│   │   ├── layout.tsx       ✅
│   │   └── globals.css      ✅
│   ├── components/
│   │   ├── MultiplayerLobby.tsx     ✅
│   │   ├── GameRoom.tsx             ✅
│   │   └── CharacterCard.tsx        ✅
│   ├── lib/
│   │   └── socket.ts        ✅
│   ├── package.json         ✅
│   ├── next.config.js       ✅
│   └── node_modules/       (created after npm install)
├── README.md               ✅
├── MULTIPLAYER_GUIDE.md    ✅
├── CHANGES.md              ✅
└── start-game.ps1          ✅
```

---

## 🎊 You're Ready!

If both servers start without errors:
1. Open http://localhost:3000
2. Click "Play Online"
3. Test Quick Match with two browser windows
4. Enjoy the game! 🐉⚡

---

## 📞 Still Having Issues?

Check the browser console (F12) and backend terminal for error messages.

Common issues and fixes are in the Troubleshooting section above.
