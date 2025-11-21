import React from 'react';
import styles from './CharacterCard.module.css';

interface CharacterCardProps {
  character: any;
  hp?: number;
  maxHp?: number;
  isAttacking?: boolean;
  isDamaged?: boolean;
}

export default function CharacterCard({
  character,
  hp,
  maxHp,
  isAttacking = false,
  isDamaged = false,
}: CharacterCardProps) {
  const stats = character.stats;
  const showHealthBar = hp !== undefined && maxHp !== undefined;
  const healthPercent = showHealthBar ? (hp / maxHp) * 100 : 100;

  return (
    <div
      className={`${styles.card} ${isAttacking ? styles.attacking : ''} ${
        isDamaged ? styles.damaged : ''
      } card-hover`}
    >
      <div className={styles.imageContainer}>
        <img
          src={character.image || '/placeholder.png'}
          alt={character.name}
          className={styles.image}
        />
        <div className={styles.auraGlow}></div>
      </div>

      <div className={styles.content}>
        <h2 className={styles.name}>{character.name}</h2>
        
        {character.race && (
          <p className={styles.race}>{character.race}</p>
        )}

        {showHealthBar && (
          <div className={styles.healthBarContainer}>
            <div className={styles.healthBarBg}>
              <div
                className={styles.healthBarFill}
                style={{
                  width: `${healthPercent}%`,
                  backgroundColor:
                    healthPercent > 60
                      ? '#4ade80'
                      : healthPercent > 30
                      ? '#fbbf24'
                      : '#ef4444',
                }}
              ></div>
            </div>
            <p className={styles.healthText}>
              {hp} / {maxHp} HP
            </p>
          </div>
        )}

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>⚔️ Attack</span>
            <span className={styles.statValue}>{stats.attack}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>🛡️ Defense</span>
            <span className={styles.statValue}>{stats.defense}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>⚡ Speed</span>
            <span className={styles.statValue}>{stats.speed}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>💫 Ki Level</span>
            <span className={styles.statValue}>
              {stats.ki_level.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
