'use client';

import { useState } from 'react';
import MultiplayerLobby from '@/components/MultiplayerLobby';
import styles from './page.module.css';

export default function Home() {
  const [gameMode, setGameMode] = useState<'menu' | 'multiplayer'>('menu');

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>⚡ DragonBall Battle Card Game ⚡</h1>
        <p className={styles.subtitle}>Online Multiplayer - Choose Your Attribute!</p>
      </div>

      {gameMode === 'menu' ? (
        <div className={styles.menu}>
          <div className={styles.menuCard}>
            <h2>🎮 Game Modes</h2>
            <p>Challenge other players online in attribute battles!</p>
            
            <div className={styles.modeButtons}>
              <button
                className={`${styles.button} ${styles.primaryButton}`}
                onClick={() => setGameMode('multiplayer')}
              >
                🌐 Play Online
              </button>
            </div>

            <div className={styles.howToPlay}>
              <h3>📖 How to Play</h3>
              <ol>
                <li>Create or join a room with another player</li>
                <li>Choose your DragonBall character</li>
                <li>Select an attribute (Attack, Defense, Speed, or Ki)</li>
                <li>The player with the higher value wins!</li>
              </ol>
            </div>
          </div>
        </div>
      ) : (
        <MultiplayerLobby onBack={() => setGameMode('menu')} />
      )}
    </main>
  );
}
