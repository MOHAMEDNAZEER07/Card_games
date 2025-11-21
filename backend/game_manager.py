import uuid
from typing import Dict, Optional
from datetime import datetime

class GameRoom:
    def __init__(self, room_id: str):
        self.room_id = room_id
        self.players: Dict[str, dict] = {}  # sid -> player_data
        self.game_state = "waiting"  # waiting, selecting, revealing, finished
        self.created_at = datetime.now()
        self.character_pool = []
        self.selections = {}  # player_id -> {character, attribute}
        
    def add_player(self, sid: str, player_name: str) -> bool:
        if len(self.players) >= 2:
            return False
        self.players[sid] = {
            "name": player_name,
            "ready": False,
            "selection": None
        }
        return True
    
    def remove_player(self, sid: str):
        if sid in self.players:
            del self.players[sid]
    
    def is_full(self) -> bool:
        return len(self.players) >= 2
    
    def is_empty(self) -> bool:
        return len(self.players) == 0
    
    def all_players_ready(self) -> bool:
        return len(self.players) == 2 and all(p["ready"] for p in self.players.values())
    
    def set_player_ready(self, sid: str, ready: bool = True):
        if sid in self.players:
            self.players[sid]["ready"] = ready
    
    def set_player_selection(self, sid: str, character: dict, attribute: str):
        if sid in self.players:
            self.selections[sid] = {
                "character": character,
                "attribute": attribute
            }
            self.players[sid]["selection"] = True
    
    def all_selected(self) -> bool:
        return len(self.selections) == 2
    
    def get_winner(self) -> dict:
        """Determine winner based on selected attribute values"""
        if len(self.selections) != 2:
            return None
        
        players_list = list(self.selections.items())
        player1_sid, player1_data = players_list[0]
        player2_sid, player2_data = players_list[1]
        
        # Get attribute values
        attr1 = player1_data["attribute"]
        attr2 = player2_data["attribute"]
        
        char1 = player1_data["character"]
        char2 = player2_data["character"]
        
        # Get the stat values
        value1 = char1["stats"].get(attr1, 0)
        value2 = char2["stats"].get(attr2, 0)
        
        result = {
            "player1": {
                "sid": player1_sid,
                "name": self.players[player1_sid]["name"],
                "character": char1["name"],
                "attribute": attr1,
                "value": value1
            },
            "player2": {
                "sid": player2_sid,
                "name": self.players[player2_sid]["name"],
                "character": char2["name"],
                "attribute": attr2,
                "value": value2
            }
        }
        
        if value1 > value2:
            result["winner"] = player1_sid
            result["winner_name"] = self.players[player1_sid]["name"]
        elif value2 > value1:
            result["winner"] = player2_sid
            result["winner_name"] = self.players[player2_sid]["name"]
        else:
            result["winner"] = "draw"
            result["winner_name"] = "Draw"
        
        return result


class GameManager:
    def __init__(self):
        self.rooms: Dict[str, GameRoom] = {}
        self.player_to_room: Dict[str, str] = {}  # sid -> room_id
    
    def create_room(self) -> str:
        room_id = str(uuid.uuid4())[:8].lower()  # Always lowercase
        self.rooms[room_id] = GameRoom(room_id)
        return room_id
    
    def join_room(self, room_id: str, sid: str, player_name: str) -> bool:
        # Make room_id case-insensitive by converting to lowercase
        room_id = room_id.lower()
        
        if room_id not in self.rooms:
            return False
        
        room = self.rooms[room_id]
        if room.add_player(sid, player_name):
            self.player_to_room[sid] = room_id
            return True
        return False
    
    def leave_room(self, sid: str):
        if sid in self.player_to_room:
            room_id = self.player_to_room[sid]
            if room_id in self.rooms:
                self.rooms[room_id].remove_player(sid)
                if self.rooms[room_id].is_empty():
                    del self.rooms[room_id]
            del self.player_to_room[sid]
    
    def get_room(self, room_id: str) -> Optional[GameRoom]:
        # Make room_id case-insensitive
        return self.rooms.get(room_id.lower())
    
    def get_player_room(self, sid: str) -> Optional[GameRoom]:
        room_id = self.player_to_room.get(sid)
        if room_id:
            return self.rooms.get(room_id)
        return None
    
    def find_available_room(self) -> Optional[str]:
        """Find a room that is not full"""
        for room_id, room in self.rooms.items():
            if not room.is_full():
                return room_id
        return None

game_manager = GameManager()
