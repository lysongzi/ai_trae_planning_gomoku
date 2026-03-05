import React from 'react';
import type { Player, Winner, GameStatus } from '../types/game';
import classNames from 'classnames';
import '../styles/GameInfo.css';

interface GameInfoProps {
  currentPlayer: Player;
  winner: Winner;
  gameStatus: GameStatus;
  onReset: () => void;
}

const GameInfo: React.FC<GameInfoProps> = ({ currentPlayer, winner, gameStatus, onReset }) => {
  if (gameStatus === 'setup') return null;

  return (
    <div className="game-info">
      {gameStatus === 'playing' ? (
        <div className="turn-indicator">
          <span className="label">TURN:</span>
          <span className={classNames('player-name', currentPlayer)}>
            {currentPlayer.toUpperCase()}
          </span>
        </div>
      ) : (
        <div className="game-over">
          <h2 className="winner-announce">
            {winner === 'draw' ? 'DRAW GAME' : `${winner?.toUpperCase()} WINS`}
          </h2>
          <button className="cyber-btn reset-btn" onClick={onReset}>
            SYSTEM REBOOT
          </button>
        </div>
      )}
    </div>
  );
};

export default GameInfo;
