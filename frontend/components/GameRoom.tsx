'use client';

import React, { useState, useEffect } from 'react';
import { getSocket } from '@/lib/socket';
import styles from './GameRoom.module.css';

interface GameRoomProps {
  roomId: string;
  playerName: string;
  onLeave: () => void;
}

const ATTRIBUTES = [
  { key: 'attack', label: '⚔️ Attack', color: '#ef4444' },
  { key: 'defense', label: '🛡️ Defense', color: '#3b82f6' },
  { key: 'speed', label: '⚡ Speed', color: '#f59e0b' },
  { key: 'ki_level', label: '💫 Ki Level', color: '#8b5cf6' },
];

export default function GameRoom({ roomId, playerName, onLeave }: GameRoomProps) {
  const [socket, setSocket] = useState<any>(null);
  const [characters, setCharacters] = useState<any[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<any>(null);
  const [selectedAttribute, setSelectedAttribute] = useState<string>('');
  const [opponentSelected, setOpponentSelected] = useState(false);
  const [gameResult, setGameResult] = useState<any>(null);
  const [gameState, setGameState] = useState<'waiting' | 'selecting' | 'result'>('waiting');
  const [players, setPlayers] = useState<any[]>([]);

  useEffect(() => {
    const sock = getSocket();
    setSocket(sock);

    // Request current room state when component mounts
    console.log('🔍 GameRoom mounted, requesting room state for:', roomId);
    sock.emit('get_room_state', { room_id: roomId }, (response: any) => {
      console.log('📥 Room state response:', response);
      if (response && response.success) {
        if (response.players) {
          setPlayers(response.players);
          console.log('📊 Initial players:', response.players);
        }
        if (response.game_state === 'selecting' && response.characters) {
          setCharacters(response.characters);
          setGameState('selecting');
        }
      }
    });

    sock.on('game_ready', (data: any) => {
      console.log('🎮 Game ready:', data);
      setCharacters(data.characters);
      setGameState('selecting');
    });

    sock.on('opponent_selected', (data: any) => {
      console.log('👁️ Opponent selected');
      setOpponentSelected(true);
    });

    sock.on('game_result', (data: any) => {
      console.log('🏆 Game result:', data);
      setGameResult(data);
      setGameState('result');
    });

    sock.on('player_joined', (data: any) => {
      console.log('👥 Player joined:', data);
      if (data && data.players) {
        setPlayers(data.players);
        console.log('📊 Updated players:', data.players);
      }
    });

    sock.on('rematch_started', (data: any) => {
      console.log('🔄 Rematch started');
      setCharacters(data.characters);
      setSelectedCharacter(null);
      setSelectedAttribute('');
      setOpponentSelected(false);
      setGameResult(null);
      setGameState('selecting');
    });

    return () => {
      sock.off('game_ready');
      sock.off('opponent_selected');
      sock.off('game_result');
      sock.off('player_joined');
      sock.off('rematch_started');
    };
  }, [roomId]);

  const handleSelectCharacter = (character: any) => {
    if (gameState !== 'selecting' || selectedAttribute) return;
    setSelectedCharacter(character);
  };

  const handleSelectAttribute = (attribute: string) => {
    if (!selectedCharacter || gameState !== 'selecting') return;
    
    setSelectedAttribute(attribute);
    
    console.log('📤 Selecting card:', selectedCharacter.name, 'with attribute:', attribute);
    socket.emit('select_card', {
      room_id: roomId,
      character: selectedCharacter,
      attribute: attribute,
    }, (response: any) => {
      console.log('📥 Select card response:', response);
      if (!response || !response.success) {
        const errorMsg = response?.error || 'Unknown error';
        alert('Failed to select: ' + errorMsg);
        setSelectedAttribute('');
      }
    });
  };

  const handleRematch = () => {
    console.log('📤 Requesting rematch for room:', roomId);
    socket.emit('rematch', { room_id: roomId }, (response: any) => {
      console.log('📥 Rematch response:', response);
      if (!response || !response.success) {
        const errorMsg = response?.error || 'Unknown error';
        alert('Failed to start rematch: ' + errorMsg);
      }
    });
  };

  const handleLeave = () => {
    socket.emit('disconnect');
    onLeave();
  };

  const getAttributeColor = (attrKey: string) => {
    return ATTRIBUTES.find(a => a.key === attrKey)?.color || '#ffd700';
  };

  return (
    <div className={styles.room}>
      <div className={styles.roomHeader}>
        <div className={styles.roomInfo}>
          <h2>Room: <span className={styles.roomId}>{roomId}</span></h2>
          <p className={styles.playerName}>Playing as: {playerName}</p>
          <p className={styles.playerCount}>Players: ({players.length}/2) joined</p>
        </div>
        <button className={styles.leaveButton} onClick={handleLeave}>
          ← Leave Room
        </button>
      </div>

      {gameState === 'waiting' && (
        <div className={styles.waiting}>
          <div className={styles.spinner}></div>
          <h3>Waiting for opponent...</h3>
          <p>Share this room ID with your friend: <strong>{roomId}</strong></p>
          <div className={styles.playersList}>
            <p>Players in room: {players.length}/2</p>
          </div>
        </div>
      )}

      {gameState === 'selecting' && (
        <div className={styles.gameArea}>
          <div className={styles.instructions}>
            {!selectedCharacter ? (
              <h3>🎴 Choose Your Character</h3>
            ) : !selectedAttribute ? (
              <h3>📊 Choose Your Attribute</h3>
            ) : (
              <h3>⏳ Waiting for opponent...</h3>
            )}
            {opponentSelected && <p className={styles.opponentReady}>Opponent has selected!</p>}
          </div>

          {!selectedCharacter ? (
            <div className={styles.characterGrid}>
              {characters.map((char, idx) => (
                <div
                  key={idx}
                  className={styles.characterCard}
                  onClick={() => handleSelectCharacter(char)}
                >
                  <img src={char.image} alt={char.name} className={styles.charImage} />
                  <h4>{char.name}</h4>
                  <div className={styles.miniStats}>
                    <span>⚔️ {char.stats.attack}</span>
                    <span>🛡️ {char.stats.defense}</span>
                    <span>⚡ {char.stats.speed}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.selectionArea}>
              <div className={styles.selectedCharCard}>
                <img src={selectedCharacter.image} alt={selectedCharacter.name} />
                <h3>{selectedCharacter.name}</h3>
                {selectedCharacter.race && <p className={styles.race}>{selectedCharacter.race}</p>}
              </div>

              {!selectedAttribute && (
                <div className={styles.attributeSelection}>
                  <h4>Select an attribute to compete with:</h4>
                  <div className={styles.attributeButtons}>
                    {ATTRIBUTES.map((attr) => (
                      <button
                        key={attr.key}
                        className={styles.attributeButton}
                        style={{ borderColor: attr.color }}
                        onClick={() => handleSelectAttribute(attr.key)}
                      >
                        <span className={styles.attrLabel}>{attr.label}</span>
                        <span className={styles.attrValue} style={{ color: attr.color }}>
                          {attr.key === 'ki_level' 
                            ? selectedCharacter.stats[attr.key].toLocaleString()
                            : selectedCharacter.stats[attr.key]
                          }
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedAttribute && (
                <div className={styles.locked}>
                  <div className={styles.lockedInfo}>
                    <h4>Your Selection:</h4>
                    <p className={styles.lockedAttr} style={{ color: getAttributeColor(selectedAttribute) }}>
                      {ATTRIBUTES.find(a => a.key === selectedAttribute)?.label}
                    </p>
                    <p className={styles.lockedValue}>
                      Value: {selectedAttribute === 'ki_level'
                        ? selectedCharacter.stats[selectedAttribute].toLocaleString()
                        : selectedCharacter.stats[selectedAttribute]
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {gameState === 'result' && gameResult && (
        <div className={styles.result}>
          <div className={styles.resultCard}>
            <h2 className={styles.resultTitle}>
              {gameResult.winner === 'draw' ? '🤝 Draw!' : '🏆 Winner!'}
            </h2>
            
            <div className={styles.resultPlayers}>
              <div className={styles.resultPlayer}>
                <h3>{gameResult.player1.name}</h3>
                <img 
                  src={characters.find(c => c.name === gameResult.player1.character)?.image} 
                  alt={gameResult.player1.character}
                  className={styles.resultImage}
                />
                <p className={styles.resultChar}>{gameResult.player1.character}</p>
                <p className={styles.resultAttr} style={{ color: getAttributeColor(gameResult.player1.attribute) }}>
                  {ATTRIBUTES.find(a => a.key === gameResult.player1.attribute)?.label}
                </p>
                <p className={styles.resultValue}>{gameResult.player1.value.toLocaleString()}</p>
                {gameResult.winner === gameResult.player1.sid && (
                  <div className={styles.winnerBadge}>WINNER!</div>
                )}
              </div>

              <div className={styles.vsResult}>VS</div>

              <div className={styles.resultPlayer}>
                <h3>{gameResult.player2.name}</h3>
                <img 
                  src={characters.find(c => c.name === gameResult.player2.character)?.image} 
                  alt={gameResult.player2.character}
                  className={styles.resultImage}
                />
                <p className={styles.resultChar}>{gameResult.player2.character}</p>
                <p className={styles.resultAttr} style={{ color: getAttributeColor(gameResult.player2.attribute) }}>
                  {ATTRIBUTES.find(a => a.key === gameResult.player2.attribute)?.label}
                </p>
                <p className={styles.resultValue}>{gameResult.player2.value.toLocaleString()}</p>
                {gameResult.winner === gameResult.player2.sid && (
                  <div className={styles.winnerBadge}>WINNER!</div>
                )}
              </div>
            </div>

            <div className={styles.resultActions}>
              <button className={styles.rematchButton} onClick={handleRematch}>
                🔄 Rematch
              </button>
              <button className={styles.leaveButton} onClick={handleLeave}>
                ← Leave Room
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
