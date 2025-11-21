# ⚡ QUICK START - DragonBall Multiplayer Battle

## 🎮 What Is This?

A **real-time online multiplayer** DragonBall card game where:
- **2 players** compete online
- Each picks a **character** and an **attribute** 
- **Highest value wins!**

---

## 🚀 Start in 3 Steps

### 1️⃣ Install Dependencies

**Backend:**
```powershell
cd backend
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**Frontend:**
```powershell
cd frontend
npm install
```

### 2️⃣ Start Servers

**Easy Way:**
```powershell
.\start-game.ps1
```

**Manual Way:**

Terminal 1:
```powershell
cd backend
.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
```

Terminal 2:
```powershell
cd frontend
npm run dev
```

### 3️⃣ Play!

1. Open http://localhost:3000 in **Chrome**
2. Open http://localhost:3000 in **Edge**
3. Both: "Play Online" → "Quick Match"
4. Done! 🎉

---

## 🎯 Attributes Explained

| Attribute | Icon | Range | Best For |
|-----------|------|-------|----------|
| Attack | ⚔️ | 50-200+ | Raw power |
| Defense | 🛡️ | 40-180+ | Tanky chars |
| Speed | ⚡ | 60-200+ | Fast fighters |
| Ki Level | 💫 | **Millions to BILLIONS!** | Transformed characters |

**💡 Pro Tip:** Ki Level can be MASSIVE! Don't underestimate it!

---

## 📋 File Checklist

✅ `backend/main.py` - FastAPI server  
✅ `backend/game_manager.py` - Room system  
✅ `backend/utils.py` - Game logic  
✅ `frontend/app/page.tsx` - Main menu  
✅ `frontend/components/MultiplayerLobby.tsx` - Lobby  
✅ `frontend/components/GameRoom.tsx` - Game room  
✅ `frontend/lib/socket.ts` - WebSocket  

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | `pip install python-socketio python-multipart` |
| Frontend won't start | `npm install socket.io-client` |
| Can't connect | Check both servers are running |
| No opponent | Open TWO browser windows |
| Characters don't load | Restart backend |

---

## 📖 Documentation

- **INSTALL.md** - Detailed setup
- **MULTIPLAYER_GUIDE.md** - How to play
- **GAME_FLOW.md** - Visual walkthrough
- **CHANGES.md** - What changed
- **PROJECT_COMPLETE.md** - Full summary
- **README.md** - Complete docs

---

## 🎮 Test Game Flow

```
1. Start servers (both terminals)
2. Open 2 browser windows
3. Click "Play Online" (both)
4. Enter names (both)
5. Click "Quick Match" (both)
6. Wait 2 seconds → Connected!
7. Pick character (both)
8. Pick attribute (both)
9. Winner revealed!
10. Click "Rematch" to play again
```

⏱️ **Total time: ~2 minutes per game**

---

## 🌟 Game Modes

### Quick Match
- **Fastest way to play**
- Auto-finds opponent
- Instant matchmaking

### Private Room
- **Play with friends**
- Share 8-character code
- Custom lobbies

---

## 🎊 You're Ready!

Everything is set up. Just:
1. Run `.\start-game.ps1`
2. Open http://localhost:3000 twice
3. Play! 🐉⚡

---

**Need more info?** Read **PROJECT_COMPLETE.md**

**Have fun battling!** 🏆
