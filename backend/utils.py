import re
import random

def parse_ki(ki_str: str) -> int:
    """
    Parse KI values from various formats:
    - "60.000.000" → 60000000
    - "3 Billion" → 3000000000
    - "90 Septillion" → 90000000000000000000000000
    """
    if not ki_str:
        return 0
    
    ki_str = ki_str.strip().lower()
    
    # Handle numeric formats with dots
    if re.match(r'^[\d.]+$', ki_str):
        return int(ki_str.replace('.', ''))
    
    # Handle word formats
    multipliers = {
        'thousand': 1_000,
        'million': 1_000_000,
        'billion': 1_000_000_000,
        'trillion': 1_000_000_000_000,
        'quadrillion': 1_000_000_000_000_000,
        'quintillion': 1_000_000_000_000_000_000,
        'sextillion': 1_000_000_000_000_000_000_000,
        'septillion': 1_000_000_000_000_000_000_000_000,
    }
    
    for name, value in multipliers.items():
        if name in ki_str:
            number = re.findall(r'\d+\.?\d*', ki_str)
            if number:
                return int(float(number[0]) * value)
    
    # Try to extract just numbers
    numbers = re.findall(r'\d+', ki_str)
    if numbers:
        return int(numbers[0])
    
    return 0


def generate_stats(character: dict) -> dict:
    """
    Generate battle stats from character data
    """
    max_ki = 0
    
    # Get max KI from transformations
    if character.get('transformations'):
        for transform in character['transformations']:
            ki_value = parse_ki(transform.get('ki', '0'))
            max_ki = max(max_ki, ki_value)
    
    # Base stats calculation
    ki_level = max_ki if max_ki > 0 else random.randint(50000, 500000)
    
    # Normalize KI to reasonable stat range
    ki_factor = min(ki_level / 1_000_000_000, 100)
    
    base_attack = random.randint(50, 150) + ki_factor
    base_defense = random.randint(40, 120) + ki_factor * 0.8
    base_speed = random.randint(60, 140) + ki_factor * 0.6
    
    # Saiyan buff
    race = character.get('race', '').lower()
    if 'saiyan' in race:
        base_attack *= 1.3
        base_speed *= 1.2
    
    return {
        'attack': round(base_attack),
        'defense': round(base_defense),
        'speed': round(base_speed),
        'ki_level': ki_level,
        'hp': round((base_attack + base_defense + base_speed) * 2)
    }


def simulate_battle(fighter1: dict, fighter2: dict) -> dict:
    """
    Simulate a turn-based battle between two fighters
    Returns battle events and winner
    """
    f1_stats = fighter1['stats']
    f2_stats = fighter2['stats']
    
    f1_hp = f1_stats['hp']
    f2_hp = f2_stats['hp']
    
    events = []
    max_turns = 200
    turn = 0
    
    # Determine first attacker by speed
    if f1_stats['speed'] >= f2_stats['speed']:
        attacker, defender = (fighter1, fighter2), (fighter2, fighter1)
        attacker_hp, defender_hp = [f1_hp], [f2_hp]
    else:
        attacker, defender = (fighter2, fighter1), (fighter1, fighter2)
        attacker_hp, defender_hp = [f2_hp], [f1_hp]
    
    while turn < max_turns:
        turn += 1
        
        # Attacker's turn
        current_attacker = attacker[0] if turn % 2 == 1 else defender[0]
        current_defender = defender[0] if turn % 2 == 1 else attacker[0]
        current_attacker_hp = attacker_hp if turn % 2 == 1 else defender_hp
        current_defender_hp = defender_hp if turn % 2 == 1 else attacker_hp
        
        # Calculate damage
        attack = current_attacker['stats']['attack']
        defense = current_defender['stats']['defense']
        speed = current_attacker['stats']['speed']
        
        base_damage = attack * random.uniform(0.8, 1.4) - defense * random.uniform(0.3, 0.8)
        base_damage = max(base_damage, 5)
        
        # Critical hit chance
        crit_chance = min(speed / 300, 0.5)
        is_crit = random.random() < crit_chance
        
        if is_crit:
            base_damage *= 1.5
        
        damage = round(base_damage)
        current_defender_hp[0] = max(0, current_defender_hp[0] - damage)
        
        # Log event
        events.append({
            'turn': turn,
            'attacker': current_attacker['name'],
            'defender': current_defender['name'],
            'damage': damage,
            'is_crit': is_crit,
            'defender_hp': current_defender_hp[0]
        })
        
        # Check for winner
        if current_defender_hp[0] <= 0:
            winner = current_attacker['name']
            break
    else:
        # Max turns reached
        if attacker_hp[0] > defender_hp[0]:
            winner = attacker[0]['name']
        elif defender_hp[0] > attacker_hp[0]:
            winner = defender[0]['name']
        else:
            winner = "Draw"
    
    return {
        'events': events,
        'winner': winner,
        'final_hp': {
            fighter1['name']: f1_hp if fighter1 == attacker[0] else f2_hp if fighter1 == defender[0] else attacker_hp[0] if turn % 2 == 1 else defender_hp[0],
            fighter2['name']: f2_hp if fighter2 == attacker[0] else f1_hp if fighter2 == defender[0] else defender_hp[0] if turn % 2 == 1 else attacker_hp[0]
        }
    }
