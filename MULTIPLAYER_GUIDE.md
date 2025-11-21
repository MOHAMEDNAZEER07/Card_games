# 🐉 DragonBall Multiplayer Battle Game - Quick Start Guide

## 🎮 What Changed?

The game is now a **real-time online multiplayer** experience where:
- **Two players** compete against each other
- Each player **chooses a character** from the DragonBall universe
- Each player **selects an attribute** (Attack, Defense, Speed, or Ki Level)
- The player with the **higher attribute value wins**!

## 🚀 How to Start

### Step 1: Install Backend Dependencies
```powershell
cd backend
.venv\Scripts\activate
pip install -r requirements.txt
```

### Step 2: Install Frontend Dependencies
```powershell
cd frontend
npm install
```

### Step 3: Start Backend Server
```powershell
cd backend
.venv\Scripts\activate
uvicorn main:app --reload --port 8000
```
Backend will run at: http://localhost:8000

### Step 4: Start Frontend Server (New Terminal)
```powershell
cd frontend
npm run dev
```
Frontend will run at: http://localhost:3000

## 🎯 How to Play

### Option 1: Quick Match (Recommended)
1. Open http://localhost:3000 in **TWO different browsers** (or incognito tabs)
2. In both browsers:
   - Click **"Play Online"**
   - Enter your name
   - Click **"Quick Match"**
3. Wait for the match to connect
4. Choose your character
5. Select your attribute
6. See who wins!

### Option 2: Private Room
1. **Player 1**:
   - Click "Play Online" → "Create Room"
   - Copy the room code (e.g., "A1B2C3D4")
2. **Player 2**:
   - Click "Play Online" → "Join Room"
   - Enter the room code
3. Both players choose characters and attributes
4. Winner is revealed!

## 🎴 Attributes Explained

- **⚔️ Attack** - Offensive power (typically 50-200+)
- **🛡️ Defense** - Defensive strength (typically 40-180+)
- **⚡ Speed** - Combat speed (typically 60-200+)
- **💫 Ki Level** - Maximum energy (can reach billions for powerful characters!)

**Strategy Tip**: Characters with transformations (like Goku, Vegeta) often have very high Ki Levels!

## 🔧 Troubleshooting

### "Cannot connect to server"
- Make sure backend is running on port 8000
- Check terminal for any Python errors

### "Waiting for opponent..." forever
- Make sure you have TWO separate browser windows/tabs open
- Try refreshing both pages
- Check browser console (F12) for errors

### Room not found
- Room codes are case-sensitive
- Rooms are deleted when empty
- Make sure Player 1 created the room first

## 📝 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:3000
- [ ] "Play Online" button works
- [ ] Can create a room (see room code)
- [ ] Can join a room with code
- [ ] Characters load in game room
- [ ] Can select a character
- [ ] Can select an attribute
- [ ] Result shows correctly
- [ ] Rematch works

## 🎊 New Files Added

### Backend:
- `game_manager.py` - Handles rooms and game state
- Updated `main.py` - Added WebSocket support

### Frontend:
- `components/MultiplayerLobby.tsx` - Lobby UI
- `components/GameRoom.tsx` - Game room with character/attribute selection
- `lib/socket.ts` - WebSocket client setup
- Updated `app/page.tsx` - New main menu

## 💡 Tips

1. **Use Quick Match** for fastest gameplay
2. **Ki Level** values can be HUGE (billions!) - great for surprise wins
3. **Characters vary widely** - try different ones to find favorites
4. **Rematch** lets you play again without leaving the room
5. Open browser DevTools (F12) to see real-time WebSocket events

## 🌟 Enjoy the Game!

Have fun battling with DragonBall characters online!
