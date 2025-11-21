# Connection Testing Guide

## The Issue
Players showing (0/2) even after joining the room.

## Root Cause Analysis

The issue is likely that:
1. ✅ Socket.IO connection is working (WebSocket upgrade successful)
2. ❌ Players are not being properly added to the room OR
3. ❌ The `player_joined` event is not being received by clients

## Fixes Applied

### Backend (`main.py`)
1. ✅ Added `room_id` validation in `select_card` handler
2. ✅ Enhanced logging with player list details
3. ✅ Fixed player list emission format

### Frontend (`GameRoom.tsx`)
1. ✅ Added `room_id` to `select_card` emit
2. ✅ Added `room_id` to `rematch` emit
3. ✅ Added player count display: `<p>Players: ({players.length}/2) joined</p>`
4. ✅ Enhanced console logging

### Frontend (`MultiplayerLobby.tsx`)
1. ✅ Already has proper event handlers
2. ✅ Connection state checking before emits
3. ✅ Response validation

## Testing Steps

### 1. Restart Both Servers
```powershell
cd c:\Users\moham\OneDrive\Desktop\cards_games
.\start-game.ps1
```

### 2. Open Two Browser Windows
- **Window 1**: Chrome → http://localhost:3000
- **Window 2**: Edge → http://localhost:3000

### 3. Open Developer Console (F12) in BOTH windows

### 4. Test Create Room Flow

**Window 1 (Creator):**
1. Click "Play Online"
2. Enter name: "Player1"
3. Click "Create Room"
4. Note the Room ID displayed
5. **Check Console for:**
   - ✅ `Socket connected: [socket_id]`
   - ✅ `📤 Creating room for: Player1`
   - ✅ `📥 Create room response: {success: true, room_id: "xxxxxxxx"}`
   - ✅ `📝 Room created: {room_id: "xxxxxxxx", player_name: "Player1"}`
   - ✅ `👥 Player joined: {player_name: "Player1", players: [...]}`

**Window 2 (Joiner):**
1. Click "Play Online"
2. Enter name: "Player2"
3. Click "Join Room"
4. Enter the Room ID from Window 1
5. Click "Join"
6. **Check Console for:**
   - ✅ `Socket connected: [socket_id]`
   - ✅ `📤 Joining room: xxxxxxxx as Player2`
   - ✅ `📥 Join room response: {success: true, room_id: "xxxxxxxx"}`
   - ✅ `👥 Player joined: {player_name: "Player2", players: [...]}`

### 5. Test Quick Match Flow

**Both Windows:**
1. Click "Play Online"
2. Enter names: "Player1" and "Player2"
3. **Both click "Quick Match" quickly**
4. **Check Console for:**
   - First player: Creates new room
   - Second player: Joins existing room
   - Both should see: `👥 Player joined` events

### 6. Check Backend Logs

In the backend terminal window, you should see:
```
✅ Client connected: [sid1]
✅ Client connected: [sid2]
📝 Room created: xxxxxxxx by Player1
👥 Player1 joined room: xxxxxxxx
📊 Current players in room xxxxxxxx: [{'name': 'Player1'}]
👥 Player2 joined room: xxxxxxxx
📊 Current players in room xxxxxxxx: [{'name': 'Player1'}, {'name': 'Player2'}]
🎮 Room xxxxxxxx is full, fetching characters...
```

## Expected UI Behavior

After both players join:
- ✅ Room header shows: "Players: (2/2) joined"
- ✅ Game state changes from "waiting" to "selecting"
- ✅ 20 character cards appear
- ✅ Both players can select characters

## If Still Not Working

### Check 1: Are sockets connecting?
Look for `✅ Socket connected` in browser console

### Check 2: Are room events firing?
Look for `📝 Room created` and `👥 Player joined` in browser console

### Check 3: Is the players array empty?
Add this in browser console:
```javascript
console.log('Current players state:', players);
```

### Check 4: Backend room state
The backend should log the player list after each join.

## Common Issues

1. **Socket not connecting**: Check if backend is running on port 8000
2. **Room not found**: Check if room ID is being converted to lowercase correctly
3. **Players array empty**: Check if `player_joined` event handler is updating state
4. **Connection drops**: Check WebSocket upgrade in Network tab (should show 101 Switching Protocols)

## Next Debug Steps

If issue persists after these fixes:
1. Add `useEffect` dependency tracking for `players` state in GameRoom
2. Verify Socket.IO room joining with `await sio.enter_room(sid, room_id)`
3. Check if both sockets are in the same room with backend logging
