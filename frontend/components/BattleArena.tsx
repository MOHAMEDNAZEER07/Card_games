'use client';

import React, { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';
import styles from './BattleArena.module.css';

interface BattleArenaProps {
  fighter1: any;
  fighter2: any;
  onBattleEnd: () => void;
}

export default function BattleArena({
  fighter1,
  fighter2,
  onBattleEnd,
}: BattleArenaProps) {
  const [battleData, setBattleData] = useState<any>(null);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [f1Hp, setF1Hp] = useState(fighter1.stats.hp);
  const [f2Hp, setF2Hp] = useState(fighter2.stats.hp);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [isAttacking, setIsAttacking] = useState({ f1: false, f2: false });
  const [isDamaged, setIsDamaged] = useState({ f1: false, f2: false });
  const [battleEnded, setBattleEnded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    startBattle();
  }, []);

  const startBattle = async () => {
    try {
      const response = await fetch('/api/battle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fighter1,
          fighter2,
        }),
      });

      const data = await response.json();
      setBattleData(data);
      setF1Hp(data.fighter1.initial_hp);
      setF2Hp(data.fighter2.initial_hp);
      setLoading(false);

      // Play charging sound
      playSound('charge');

      // Start playing events after a delay
      setTimeout(() => {
        playEvents(data.battle.events);
      }, 2000);
    } catch (error) {
      console.error('Error starting battle:', error);
      alert('Failed to start battle. Make sure the backend is running.');
      setLoading(false);
    }
  };

  const playSound = (type: 'charge' | 'impact') => {
    // Simple sound simulation - in production, use Howler.js
    if (typeof Audio !== 'undefined') {
      try {
        if (type === 'charge') {
          // Create a simple charging sound effect
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.value = 200;
          oscillator.type = 'sine';
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
          
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 1);
        }
      } catch (e) {
        console.log('Audio not supported');
      }
    }
  };

  const playEvents = (events: any[]) => {
    let index = 0;

    const interval = setInterval(() => {
      if (index >= events.length) {
        clearInterval(interval);
        setTimeout(() => {
          setBattleEnded(true);
          playSound('impact');
        }, 1000);
        return;
      }

      const event = events[index];
      
      // Update HP
      if (event.defender === fighter1.name) {
        setF1Hp(event.defender_hp);
        setIsAttacking({ f1: false, f2: true });
        setIsDamaged({ f1: true, f2: false });
      } else {
        setF2Hp(event.defender_hp);
        setIsAttacking({ f1: true, f2: false });
        setIsDamaged({ f1: false, f2: true });
      }

      // Add to battle log
      const logMessage = `Turn ${event.turn}: ${event.attacker} deals ${event.damage} damage${
        event.is_crit ? ' (CRITICAL!)' : ''
      } to ${event.defender}`;
      setBattleLog((prev) => [logMessage, ...prev].slice(0, 10));

      // Reset animations
      setTimeout(() => {
        setIsAttacking({ f1: false, f2: false });
        setIsDamaged({ f1: false, f2: false });
      }, 600);

      index++;
      setCurrentEventIndex(index);
    }, 800);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Initializing Battle...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.arena}>
        <CharacterCard
          character={fighter1}
          hp={f1Hp}
          maxHp={fighter1.stats.hp}
          isAttacking={isAttacking.f1}
          isDamaged={isDamaged.f1}
        />

        <div className={styles.vsContainer}>
          <div className={styles.vs}>VS</div>
          {battleEnded && battleData && (
            <div className={styles.winner}>
              <h2>🏆 Winner: {battleData.battle.winner}! 🏆</h2>
            </div>
          )}
        </div>

        <CharacterCard
          character={fighter2}
          hp={f2Hp}
          maxHp={fighter2.stats.hp}
          isAttacking={isAttacking.f2}
          isDamaged={isDamaged.f2}
        />
      </div>

      <div className={styles.battleLog}>
        <h3 className={styles.logTitle}>⚔️ Battle Log</h3>
        <div className={styles.logContent}>
          {battleLog.length === 0 ? (
            <p className={styles.logEmpty}>Waiting for battle to start...</p>
          ) : (
            battleLog.map((log, index) => (
              <div key={index} className={styles.logEntry}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>

      {battleEnded && (
        <div className={styles.actions}>
          <button className={styles.button} onClick={onBattleEnd}>
            🔄 New Battle
          </button>
        </div>
      )}
    </div>
  );
}
