from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
import random
import socketio
from utils import generate_stats, simulate_battle
from game_manager import game_manager

app = FastAPI(title="DragonBall Battle Card Game API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Socket.IO server
sio = socketio.AsyncServer(
    async_mode='asgi',
    cors_allowed_origins='*',  # Allow all origins for development
    logger=True,
    engineio_logger=True,
    ping_timeout=20,
    ping_interval=25,
    max_http_buffer_size=1000000,
    allow_upgrades=True,
    http_compression=True,
    compression_threshold=1024,
    cookie=None,
    always_connect=True
)
socket_app = socketio.ASGIApp(
    sio, 
    other_asgi_app=app,
    socketio_path='socket.io'
)

DRAGONBALL_API = "https://dragonball-api.com/api/characters"


@app.get("/")
async def root():
    return {"message": "DragonBall Battle Card Game API", "status": "running"}


@app.get("/api/characters")
async def get_characters(limit: int = 50):
    """
    Fetch characters from DragonBall API
    """
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{DRAGONBALL_API}?limit={limit}")
            response.raise_for_status()
            data = response.json()
            return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching characters: {str(e)}")


@app.get("/api/characters/random")
async def get_random_fighters():
    """
    Get two random fighters with generated stats
    """
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{DRAGONBALL_API}?limit=50")
            response.raise_for_status()
            data = response.json()
            
            characters = data.get('items', [])
            if len(characters) < 2:
                raise HTTPException(status_code=404, detail="Not enough characters available")
            
            # Select 2 random characters
            fighters = random.sample(characters, 2)
            
            # Generate stats for each fighter
            for fighter in fighters:
                fighter['stats'] = generate_stats(fighter)
            
            return {
                'fighter1': fighters[0],
                'fighter2': fighters[1]
            }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching random fighters: {str(e)}")


@app.post("/api/battle")
async def battle(fighter1: dict, fighter2: dict):
    """
    Simulate a battle between two fighters
    Expects fighter objects with stats already generated
    """
    try:
        if not fighter1.get('stats') or not fighter2.get('stats'):
            raise HTTPException(status_code=400, detail="Fighters must have stats")
        
        battle_result = simulate_battle(fighter1, fighter2)
        
        return {
            'fighter1': {
                'name': fighter1['name'],
                'initial_hp': fighter1['stats']['hp'],
                'stats': fighter1['stats']
            },
            'fighter2': {
                'name': fighter2['name'],
                'initial_hp': fighter2['stats']['hp'],
                'stats': fighter2['stats']
            },
            'battle': battle_result
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error simulating battle: {str(e)}")


# Socket.IO Event Handlers
@sio.event
async def connect(sid, environ):
    print(f"✅ Client connected: {sid}")
    await sio.emit('connection_success', {'sid': sid}, room=sid)


@sio.event
async def disconnect(sid):
    print(f"❌ Client disconnected: {sid}")
    game_manager.leave_room(sid)


@sio.event
async def create_room(sid, data):
    """Create a new game room"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        player_name = data.get('player_name', f'Player-{sid[:4]}')
        
        if not player_name or len(player_name.strip()) == 0:
            return {'success': False, 'error': 'Player name is required'}
        
        if len(player_name) > 20:
            return {'success': False, 'error': 'Player name too long (max 20 characters)'}
        
        room_id = game_manager.create_room()
        
        if game_manager.join_room(room_id, sid, player_name):
            await sio.enter_room(sid, room_id)
            print(f"📝 Room created: {room_id} by {player_name}")
            await sio.emit('room_created', {
                'room_id': room_id,
                'player_name': player_name
            }, room=sid)
            return {'success': True, 'room_id': room_id}
        else:
            return {'success': False, 'error': 'Failed to join room'}
    except Exception as e:
        print(f"❌ Error creating room: {e}")
        return {'success': False, 'error': str(e)}


@sio.event
async def join_room(sid, data):
    """Join an existing game room"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        room_id = data.get('room_id')
        player_name = data.get('player_name', f'Player-{sid[:4]}')
        
        if not room_id or len(room_id.strip()) == 0:
            return {'success': False, 'error': 'Room ID is required'}
        
        if not player_name or len(player_name.strip()) == 0:
            return {'success': False, 'error': 'Player name is required'}
        
        if len(player_name) > 20:
            return {'success': False, 'error': 'Player name too long (max 20 characters)'}
        
        # Clean room ID
        room_id = room_id.strip()
        
        if game_manager.join_room(room_id, sid, player_name):
            await sio.enter_room(sid, room_id)
            room = game_manager.get_room(room_id)
            
            if not room:
                return {'success': False, 'error': 'Room not found after joining'}
            
            print(f"👥 {player_name} joined room: {room_id}")
            
            # Get player list for notification
            player_list = [{"name": p_data["name"]} for p_data in room.players.values()]
            print(f"📊 Current players in room {room_id}: {player_list}")
            
            # Notify both players
            await sio.emit('player_joined', {
                'player_name': player_name,
                'players': player_list
            }, room=room_id)
            
            # If room is full, fetch characters
            if room.is_full():
                print(f"🎮 Room {room_id} is full, fetching characters...")
                characters = await fetch_characters_for_room(room_id)
                room.character_pool = characters
                room.game_state = "selecting"
                await sio.emit('game_ready', {
                    'characters': characters
                }, room=room_id)
            
            return {'success': True, 'room_id': room_id}
        else:
            return {'success': False, 'error': 'Room is full or does not exist'}
    except Exception as e:
        print(f"❌ Error joining room: {e}")
        return {'success': False, 'error': str(e)}


@sio.event
async def quick_match(sid, data):
    """Find or create a room for quick match"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        player_name = data.get('player_name', f'Player-{sid[:4]}')
        
        if not player_name or len(player_name.strip()) == 0:
            return {'success': False, 'error': 'Player name is required'}
        
        if len(player_name) > 20:
            return {'success': False, 'error': 'Player name too long (max 20 characters)'}
        
        # Find available room or create new one
        room_id = game_manager.find_available_room()
        if not room_id:
            room_id = game_manager.create_room()
            print(f"🎲 Quick Match: Created new room {room_id}")
        else:
            print(f"🎲 Quick Match: Found existing room {room_id}")
        
        if game_manager.join_room(room_id, sid, player_name):
            await sio.enter_room(sid, room_id)
            room = game_manager.get_room(room_id)
            
            if not room:
                return {'success': False, 'error': 'Room not found after joining'}
            
            print(f"👥 {player_name} joined room: {room_id} via quick match")
            
            # Get player list for notification
            player_list = [{"name": p_data["name"]} for p_data in room.players.values()]
            print(f"📊 Current players in room {room_id}: {player_list}")
            
            # Notify both players
            await sio.emit('player_joined', {
                'player_name': player_name,
                'players': player_list
            }, room=room_id)
            
            # If room is full, fetch characters
            if room.is_full():
                print(f"🎮 Room {room_id} is full, fetching characters...")
                characters = await fetch_characters_for_room(room_id)
                room.character_pool = characters
                room.game_state = "selecting"
                await sio.emit('game_ready', {
                    'characters': characters
                }, room=room_id)
            
            return {'success': True, 'room_id': room_id}
        else:
            return {'success': False, 'error': 'Failed to join room'}
    except Exception as e:
        print(f"❌ Error in quick match: {e}")
        return {'success': False, 'error': str(e)}


@sio.event
async def select_card(sid, data):
    """Handle player card and attribute selection"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        room_id = data.get('room_id')
        character = data.get('character')
        attribute = data.get('attribute')
        
        if not room_id:
            return {'success': False, 'error': 'Room ID is required'}
        
        if not character or not isinstance(character, dict):
            return {'success': False, 'error': 'Invalid character selection'}
        
        if not attribute or attribute not in ['attack', 'defense', 'speed', 'ki_level']:
            return {'success': False, 'error': 'Invalid attribute selection'}
        
        room = game_manager.get_room(room_id)
        if not room:
            return {'success': False, 'error': 'Room not found'}
        
        if sid not in room.players:
            return {'success': False, 'error': 'You are not in this room'}
        
        if room.game_state != "selecting":
            return {'success': False, 'error': 'Game is not in selection phase'}
        
        # Store selection
        room.selections[sid] = {
            'character': character,
            'attribute': attribute
        }
        
        print(f"🎯 Player in room {room_id} selected {character.get('name')} with {attribute}")
        
        # Notify opponent that player has selected
        await sio.emit('opponent_selected', {
            'player_name': room.players[sid]
        }, room=room_id, skip_sid=sid)
        
        # Check if both players selected
        if len(room.selections) == 2:
            print(f"🏆 Both players selected in room {room_id}, calculating winner...")
            winner = room.get_winner()
            room.game_state = "result"
            
            await sio.emit('game_result', winner, room=room_id)
        
        return {'success': True}
    except Exception as e:
        print(f"❌ Error in select_card: {e}")
        return {'success': False, 'error': str(e)}


@sio.event
async def rematch(sid, data):
    """Handle rematch request"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        room_id = data.get('room_id')
        
        if not room_id:
            return {'success': False, 'error': 'Room ID is required'}
        
        room = game_manager.get_room(room_id)
        if not room:
            return {'success': False, 'error': 'Room not found'}
        
        if sid not in room.players:
            return {'success': False, 'error': 'You are not in this room'}
        
        print(f"🔄 Rematch requested in room {room_id}")
        
        # Reset room
        room.selections.clear()
        room.game_state = "selecting"
        
        # Fetch new characters
        characters = await fetch_characters_for_room(room_id)
        room.character_pool = characters
        
        await sio.emit('rematch_started', {
            'characters': characters
        }, room=room_id)
        
        return {'success': True}
    except Exception as e:
        print(f"❌ Error in rematch: {e}")
        return {'success': False, 'error': str(e)}


@sio.event
async def get_room_state(sid, data):
    """Get current room state for a player"""
    try:
        if not data or not isinstance(data, dict):
            return {'success': False, 'error': 'Invalid data format'}
        
        room_id = data.get('room_id')
        
        if not room_id:
            return {'success': False, 'error': 'Room ID is required'}
        
        room = game_manager.get_room(room_id)
        if not room:
            return {'success': False, 'error': 'Room not found'}
        
        if sid not in room.players:
            return {'success': False, 'error': 'You are not in this room'}
        
        # Get player list
        player_list = [{"name": p_data["name"]} for p_data in room.players.values()]
        
        print(f"📊 Sending room state for {room_id}: {len(player_list)} players, state={room.game_state}")
        
        response = {
            'success': True,
            'players': player_list,
            'game_state': room.game_state,
            'characters': room.character_pool if room.character_pool else []
        }
        
        return response
    except Exception as e:
        print(f"❌ Error getting room state: {e}")
        return {'success': False, 'error': str(e)}
        return {'success': False, 'error': str(e)}


async def fetch_characters_for_room(room_id: str):
    """Fetch characters for a room"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{DRAGONBALL_API}?limit=20")
            response.raise_for_status()
            data = response.json()
            
            characters = data.get('items', [])
            
            # Generate stats for each character
            for character in characters:
                character['stats'] = generate_stats(character)
            
            return characters
    except Exception as e:
        print(f"Error fetching characters: {e}")
        return []


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(socket_app, host="0.0.0.0", port=8000)
