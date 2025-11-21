# 🐉 DragonBall Battle Card Game - Online Multiplayer

A real-time online multiplayer Dragon Ball card battle game where two players compete by selecting characters and attributes!

## 🎮 Game Modes

### 🌐 Online Multiplayer (New!)
- **Two-player real-time battles**
- **Attribute-based competition**: Each player chooses a character and picks an attribute (Attack, Defense, Speed, or Ki Level)
- **The player with the higher attribute value wins!**
- **Quick Match**: Automatically find an opponent
- **Private Rooms**: Create a room and share the code with friends
- **Real-time updates** via WebSocket

## 🚀 Features

✔ **Real-time multiplayer** with Socket.IO  
✔ **Room-based matchmaking**  
✔ **Quick match** for instant games  
✔ **Private rooms** with shareable codes  
✔ **Attribute selection**: Choose Attack, Defense, Speed, or Ki Level  
✔ **Dynamic character pool** from DragonBall API  
✔ **Instant results** with winner announcement  
✔ **Rematch functionality**  
✔ **Responsive design** for all devices  

## 🛠 Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Socket.IO** - Real-time bidirectional communication
- **Uvicorn** - ASGI server
- **Httpx** - Async HTTP requests
- Custom game room management system

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **Socket.IO Client** - Real-time communication
- **TypeScript** - Type safety
- **CSS Modules** - Scoped styling

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv .venv
```

3. Activate the virtual environment:
```bash
# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the FastAPI server:
```bash
uvicorn main:app --reload --port 8000
```

The backend will be available at: **http://localhost:8000**

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at: **http://localhost:3000**

## 🎮 How to Play

### Quick Match (Fastest Way!)
1. Open the game at `http://localhost:3000`
2. Click **"Play Online"**
3. Enter your name
4. Click **"Quick Match"**
5. Wait for an opponent (or have a friend do the same)
6. Once matched, choose your character
7. Select your attribute (Attack, Defense, Speed, or Ki Level)
8. The player with the higher value wins!
9. Click **"Rematch"** to play again

### Private Room
1. Player 1: Click **"Create Room"** and share the room code
2. Player 2: Click **"Join Room"** and enter the code
3. Both players choose characters and attributes
4. Winner is determined by highest attribute value

## 🧠 How It Works

### Multiplayer System

1. **Room Creation**: Players can create private rooms or use quick match
2. **WebSocket Connection**: Real-time communication between players
3. **Character Pool**: 20 random characters fetched from DragonBall API
4. **Attribute Selection**: Each player selects:
   - **Attack** (⚔️) - Raw offensive power
   - **Defense** (🛡️) - Defensive capability
   - **Speed** (⚡) - Combat speed
   - **Ki Level** (💫) - Maximum energy level
5. **Winner Calculation**: Player with higher selected attribute value wins
6. **Rematch**: Play again with new character pool

### Game Flow
```
Player 1 Creates/Joins Room
         ↓
Player 2 Joins Room
         ↓
Both Players See Character Pool
         ↓
Each Player Selects Character
         ↓
Each Player Selects Attribute
         ↓
Values Compared → Winner Declared
         ↓
Rematch or Leave
```

### API Endpoints

**REST Endpoints:**
- `GET /api/characters` - Fetch all characters
- `GET /api/characters/random` - Get two random fighters with stats

**WebSocket Events:**
- `create_room` - Create a new game room
- `join_room` - Join an existing room
- `quick_match` - Find or create a match
- `select_card` - Submit character and attribute selection
- `rematch` - Start a new game in the same room
- `disconnect` - Leave the room

## 🎨 Features

### Real-Time Multiplayer
- WebSocket-based instant updates
- Room system with unique codes
- Quick match for instant gameplay
- Rematch without leaving room

### Dynamic Stats
- Characters receive stats based on their Ki levels
- Saiyans get automatic attack and speed buffs
- Ki values parsed from various formats (millions, billions, etc.)

### Attribute Competition
- **Attack** - Offensive strength
- **Defense** - Protective power
- **Speed** - Combat velocity
- **Ki Level** - Maximum energy (can be in billions!)

### Beautiful UI
- Animated character cards
- Smooth transitions
- Responsive design for mobile and desktop
- Real-time opponent status
- Winner celebrations

## 📁 Project Structure

```
cards_games/
├── backend/
│   ├── main.py              # FastAPI app with WebSocket support
│   ├── utils.py             # Stat generation utilities
│   ├── game_manager.py      # Room and game state management
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── app/
│   │   ├── page.tsx         # Main menu
│   │   ├── layout.tsx       # Root layout
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── MultiplayerLobby.tsx    # Lobby component
│   │   ├── GameRoom.tsx            # Game room with selection
│   │   ├── CharacterCard.tsx       # Character display
│   │   └── [CSS Modules]           # Component styles
│   ├── lib/
│   │   └── socket.ts        # Socket.IO client setup
│   ├── package.json
│   ├── next.config.js       # Next.js config with WebSocket proxy
│   └── tsconfig.json
└── README.md
```

## 🔮 Future Improvements

- [ ] Tournament system
- [ ] Leaderboards and rankings
- [ ] Player profiles and statistics
- [ ] Best-of-3 matches
- [ ] Spectator mode
- [ ] Chat system
- [ ] Character favorites
- [ ] Custom attribute weights
- [ ] Team battles (2v2)
- [ ] Power-ups and bonuses

## 🐛 Troubleshooting

### Backend not connecting
- Ensure the backend is running on port 8000
- Check that CORS is properly configured in `main.py`
- Verify the DragonBall API is accessible

### Frontend errors
- Make sure all npm packages are installed (including `socket.io-client`)
- Check that `next.config.js` has the correct API proxy settings
- Clear `.next` cache and rebuild: `rm -rf .next && npm run dev`

### WebSocket connection issues
- Ensure both backend and frontend are running
- Check browser console for connection errors
- Verify Socket.IO is properly installed on backend
- Make sure firewall isn't blocking WebSocket connections

### Room joining issues
- Room codes are case-sensitive
- Rooms expire when both players leave
- Only 2 players can be in a room at once

### Character images not loading
- The DragonBall API provides image URLs
- Check browser console for CORS or network errors
- Images are configured in `next.config.js` domains

## 📄 License

This project is for educational and entertainment purposes. DragonBall characters and artwork are property of their respective owners.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📧 Contact

For questions or suggestions, feel free to open an issue on the repository.

---

**Built with ❤️ and ⚡ Ki Energy**
