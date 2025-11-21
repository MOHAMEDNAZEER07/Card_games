'use client';

import React, { useState, useEffect } from 'react';
import { getSocket } from '@/lib/socket';
import GameRoom from './GameRoom';
import styles from './MultiplayerLobby.module.css';

interface MultiplayerLobbyProps {
  onBack: () => void;
}

export default function MultiplayerLobby({ onBack }: MultiplayerLobbyProps) {
  const [playerName, setPlayerName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [inRoom, setInRoom] = useState(false);
  const [currentRoomId, setCurrentRoomId] = useState('');
  const [lobbyState, setLobbyState] = useState<'menu' | 'create' | 'join'>('menu');
  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    const sock = getSocket();
    setSocket(sock);

    sock.on('connection_success', (data: any) => {
      console.log('✅ Connection successful:', data);
    });

    sock.on('connect_error', (error: any) => {
      console.error('❌ Connection error:', error);
      alert('Failed to connect to game server. Please check if the server is running.');
    });

    sock.on('room_created', (data: any) => {
      console.log('📝 Room created:', data);
      if (data && data.room_id) {
        setCurrentRoomId(data.room_id);
        setInRoom(true);
      } else {
        console.error('Invalid room_created response:', data);
        alert('Failed to create room: Invalid server response');
      }
    });

    sock.on('player_joined', (data: any) => {
      console.log('👥 Player joined:', data);
      if (!data || !data.players) {
        console.error('Invalid player_joined response:', data);
        return;
      }
    });

    sock.on('error', (error: any) => {
      console.error('❌ Socket error:', error);
      if (error && error.message) {
        alert(`Game error: ${error.message}`);
      }
    });

    sock.on('disconnect', (reason: string) => {
      console.warn('⚠️ Disconnected from server:', reason);
      if (reason === 'io server disconnect') {
        sock.connect();
      }
    });

    return () => {
      sock.off('connection_success');
      sock.off('connect_error');
      sock.off('room_created');
      sock.off('player_joined');
      sock.off('error');
      sock.off('disconnect');
    };
  }, []);

  const handleCreateRoom = () => {
    if (!playerName.trim()) {
      alert('Please enter your name');
      return;
    }

    if (!socket || !socket.connected) {
      alert('Not connected to server. Please wait and try again.');
      return;
    }

    console.log('📤 Creating room for:', playerName);
    socket.emit('create_room', { player_name: playerName }, (response: any) => {
      console.log('📥 Create room response:', response);
      if (response && response.success) {
        setCurrentRoomId(response.room_id);
        setInRoom(true);
      } else {
        const errorMsg = response?.error || 'Unknown error';
        alert('Failed to create room: ' + errorMsg);
        console.error('Create room error:', response);
      }
    });
  };

  const handleJoinRoom = () => {
    if (!playerName.trim()) {
      alert('Please enter your name');
      return;
    }
    if (!roomId.trim()) {
      alert('Please enter room ID');
      return;
    }

    if (!socket || !socket.connected) {
      alert('Not connected to server. Please wait and try again.');
      return;
    }

    console.log('📤 Joining room:', roomId, 'as', playerName);
    socket.emit('join_room', { 
      room_id: roomId.trim(), 
      player_name: playerName 
    }, (response: any) => {
      console.log('📥 Join room response:', response);
      if (response && response.success) {
        setCurrentRoomId(response.room_id);
        setInRoom(true);
      } else {
        const errorMsg = response?.error || 'Unknown error';
        alert('Failed to join room: ' + errorMsg);
        console.error('Join room error:', response);
      }
    });
  };

  const handleQuickMatch = () => {
    if (!playerName.trim()) {
      alert('Please enter your name');
      return;
    }

    if (!socket || !socket.connected) {
      alert('Not connected to server. Please wait and try again.');
      return;
    }

    console.log('📤 Finding quick match for:', playerName);
    socket.emit('quick_match', { player_name: playerName }, (response: any) => {
      console.log('📥 Quick match response:', response);
      if (response && response.success) {
        setCurrentRoomId(response.room_id);
        setInRoom(true);
      } else {
        const errorMsg = response?.error || 'Unknown error';
        alert('Failed to find match: ' + errorMsg);
        console.error('Quick match error:', response);
      }
    });
  };

  if (inRoom) {
    return (
      <GameRoom 
        roomId={currentRoomId} 
        playerName={playerName}
        onLeave={() => {
          setInRoom(false);
          setCurrentRoomId('');
          setLobbyState('menu');
        }}
      />
    );
  }

  return (
    <div className={styles.lobby}>
      {lobbyState === 'menu' && (
        <div className={styles.lobbyCard}>
          <h2>🌐 Multiplayer Lobby</h2>
          
          <div className={styles.nameInput}>
            <label>Your Name:</label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name"
              maxLength={20}
            />
          </div>

          <div className={styles.lobbyButtons}>
            <button
              className={`${styles.button} ${styles.quickMatchButton}`}
              onClick={handleQuickMatch}
              disabled={!playerName.trim()}
            >
              ⚡ Quick Match
            </button>

            <button
              className={styles.button}
              onClick={() => setLobbyState('create')}
              disabled={!playerName.trim()}
            >
              🏠 Create Room
            </button>

            <button
              className={styles.button}
              onClick={() => setLobbyState('join')}
              disabled={!playerName.trim()}
            >
              🚪 Join Room
            </button>
          </div>

          <button className={styles.backButton} onClick={onBack}>
            ← Back to Menu
          </button>
        </div>
      )}

      {lobbyState === 'create' && (
        <div className={styles.lobbyCard}>
          <h2>🏠 Create Room</h2>
          <p>Share the room code with your friend!</p>

          <button
            className={`${styles.button} ${styles.createButton}`}
            onClick={handleCreateRoom}
          >
            Create Room
          </button>

          <button className={styles.backButton} onClick={() => setLobbyState('menu')}>
            ← Back
          </button>
        </div>
      )}

      {lobbyState === 'join' && (
        <div className={styles.lobbyCard}>
          <h2>🚪 Join Room</h2>
          
          <div className={styles.nameInput}>
            <label>Room ID:</label>
            <input
              type="text"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="Enter room code"
              maxLength={8}
            />
          </div>

          <button
            className={`${styles.button} ${styles.joinButton}`}
            onClick={handleJoinRoom}
            disabled={!roomId.trim()}
          >
            Join Room
          </button>

          <button className={styles.backButton} onClick={() => setLobbyState('menu')}>
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
