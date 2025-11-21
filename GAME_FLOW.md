# 🎮 DragonBall Multiplayer Battle - Game Flow

## Visual Game Flow

```
                    GAME START
                        │
                        ▼
        ┌───────────────────────────────┐
        │    Main Menu Screen           │
        │  "Play Online" Button         │
        └───────────────┬───────────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Multiplayer Lobby           │
        │   - Enter Player Name         │
        │   - Quick Match               │
        │   - Create Room               │
        │   - Join Room                 │
        └───────┬───────────────────────┘
                │
        ┌───────┴────────┐
        │                │
        ▼                ▼
  Quick Match      Private Room
        │                │
        │      ┌─────────┴──────────┐
        │      │                    │
        │      ▼                    ▼
        │  Create Room          Join Room
        │  (Get Code)           (Enter Code)
        │      │                    │
        └──────┴────────┬───────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Waiting for Players...      │
        │   Room: ABC12345              │
        │   Players: 1/2 or 2/2         │
        └───────────────┬───────────────┘
                        │
                    Both Ready
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Character Selection         │
        │   (20 random characters)      │
        │   - Goku                      │
        │   - Vegeta                    │
        │   - Piccolo                   │
        │   - ...                       │
        └───────────────┬───────────────┘
                        │
                Player Picks One
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Attribute Selection         │
        │   Choose ONE:                 │
        │   ⚔️  Attack                   │
        │   🛡️  Defense                  │
        │   ⚡ Speed                     │
        │   💫 Ki Level                  │
        └───────────────┬───────────────┘
                        │
                Player Picks One
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Waiting for Opponent...     │
        │   (Opponent has selected)     │
        └───────────────┬───────────────┘
                        │
                Both Selected
                        │
                        ▼
        ┌───────────────────────────────┐
        │      COMPARISON                │
        │                               │
        │  Player 1:                    │
        │  Goku - Attack: 185           │
        │           VS                  │
        │  Player 2:                    │
        │  Vegeta - Speed: 195          │
        │                               │
        │  195 > 185                    │
        └───────────────┬───────────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │   🏆 WINNER REVEALED! 🏆       │
        │                               │
        │   Winner: Player 2            │
        │   Character: Vegeta           │
        │   Attribute: Speed (195)      │
        │                               │
        │   [Rematch] [Leave]           │
        └───────────────┬───────────────┘
                        │
                ┌───────┴────────┐
                │                │
                ▼                ▼
            Rematch           Leave
                │                │
            New Game          Main Menu
```

---

## Step-by-Step Player Experience

### 1. **Main Menu** (5 seconds)
```
┌─────────────────────────────────┐
│  ⚡ DragonBall Battle Card Game  │
│                                 │
│  Online Multiplayer             │
│  Choose Your Attribute!         │
│                                 │
│     [🌐 Play Online]             │
└─────────────────────────────────┘
```

### 2. **Lobby** (10 seconds)
```
┌─────────────────────────────────┐
│  🌐 Multiplayer Lobby            │
│                                 │
│  Your Name: [__________]        │
│                                 │
│  [⚡ Quick Match]                │
│  [🏠 Create Room]                │
│  [🚪 Join Room]                  │
└─────────────────────────────────┘
```

### 3. **Waiting Room** (0-30 seconds)
```
┌─────────────────────────────────┐
│  Room: F7E3A1B2                 │
│  Playing as: Goku Fan           │
│                                 │
│  ⏳ Waiting for opponent...      │
│                                 │
│  Players in room: 1/2           │
└─────────────────────────────────┘
```

### 4. **Character Selection** (15 seconds)
```
┌─────────────────────────────────────────────┐
│  🎴 Choose Your Character                   │
│                                             │
│  [Goku]  [Vegeta]  [Piccolo]  [Frieza]     │
│  [Gohan] [Trunks]  [Cell]     [Buu]        │
│  ...                                        │
└─────────────────────────────────────────────┘
```

### 5. **Attribute Selection** (10 seconds)
```
┌─────────────────────────────────┐
│  Selected: Goku                 │
│                                 │
│  📊 Choose Your Attribute:      │
│                                 │
│  [⚔️ Attack: 185]                │
│  [🛡️ Defense: 145]               │
│  [⚡ Speed: 170]                 │
│  [💫 Ki Level: 60,000,000,000]  │
└─────────────────────────────────┘
```

### 6. **Waiting** (1-10 seconds)
```
┌─────────────────────────────────┐
│  Your Selection:                │
│  Goku - Attack (185)            │
│                                 │
│  ⏳ Waiting for opponent...      │
│  ✅ Opponent has selected!       │
└─────────────────────────────────┘
```

### 7. **Result** (20+ seconds)
```
┌─────────────────────────────────────────┐
│        🏆 WINNER! 🏆                     │
│                                         │
│  ┌──────────┐    VS    ┌──────────┐    │
│  │ Player 1 │          │ Player 2 │    │
│  │   Goku   │          │  Vegeta  │    │
│  │  Attack  │          │  Speed   │    │
│  │   185    │          │   195    │  ✓ │
│  └──────────┘          └──────────┘    │
│                                         │
│  [🔄 Rematch]  [← Leave Room]           │
└─────────────────────────────────────────┘
```

---

## Game States

### Backend States:
1. `waiting` - Room created, waiting for players
2. `selecting` - Both players choosing cards/attributes
3. `finished` - Game over, result shown

### Frontend States:
1. `menu` - Main menu
2. `lobby` - Multiplayer lobby
3. `waiting` - Waiting for opponent
4. `selecting` - Choosing character/attribute
5. `result` - Winner announced

---

## WebSocket Events Flow

```
Player 1                Server              Player 2
   │                      │                    │
   │──create_room────────>│                    │
   │<───room_created──────│                    │
   │                      │<──join_room────────│
   │<──player_joined──────│───player_joined──>│
   │                      │                    │
   │<──game_ready─────────│────game_ready────>│
   │                      │                    │
   │──select_card────────>│                    │
   │                      │──opponent_selected>│
   │                      │<──select_card──────│
   │<─opponent_selected───│                    │
   │                      │                    │
   │<──game_result────────│────game_result───>│
   │                      │                    │
```

---

## Timing Breakdown

**Total Time Per Game: ~1-2 minutes**

- Main Menu: 5 sec
- Lobby: 10 sec  
- Waiting for opponent: 0-30 sec
- Character selection: 15 sec
- Attribute selection: 10 sec
- Waiting for opponent selection: 1-10 sec
- Viewing result: 20+ sec
- **Total: 61-95 seconds**

---

## Decision Tree

```
Start
  │
  ├─ Play Online?
  │    ├─ Yes → Enter Name
  │    │         │
  │    │         ├─ Quick Match? → Find/Create Room
  │    │         ├─ Create Room? → Share Code
  │    │         └─ Join Room? → Enter Code
  │    │
  │    └─ No → Stay on Menu
  │
  └─ In Game Room
       │
       ├─ Choose Character?
       │    ├─ High Attack? → Pick Goku
       │    ├─ High Speed? → Pick Vegeta
       │    └─ Mega Ki? → Pick Super Saiyan forms
       │
       └─ Choose Attribute?
            ├─ Pick Strongest Stat?
            ├─ Gamble on Ki Level?
            └─ Balance with Speed?
```

---

## Success Paths

### Fastest Win Path:
1. Click Play Online
2. Quick Match
3. Pick character with highest Ki
4. Choose Ki Level
5. Win instantly (if opponent didn't pick Ki)

### Strategic Path:
1. Look at character stats
2. Identify strongest stat
3. Pick that attribute
4. Higher chance to win

### Fun Path:
1. Pick favorite character
2. Choose any attribute
3. Hope for the best! 🎲

---

## Visual Summary

```
🎮 Main Menu
    ↓
🌐 Lobby (name + mode)
    ↓
🏠 Room (waiting)
    ↓
🎴 Pick Character (from 20)
    ↓
📊 Pick Attribute (from 4)
    ↓
⏳ Wait for opponent
    ↓
🏆 See Result (winner!)
    ↓
🔄 Rematch or Leave
```

**That's it! Simple, fast, and fun!** 🐉⚡
