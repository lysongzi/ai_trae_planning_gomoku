import React, { useState } from 'react';
import type { Player } from '../types/game';
import classNames from 'classnames';
import '../styles/SetupScreen.css';

interface SetupScreenProps {
  onStartGame: (size: number, startPlayer: Player) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStartGame }) => {
  const [boardSize, setBoardSize] = useState<number>(20);
  const [startPlayer, setStartPlayer] = useState<Player>('black');

  const handleStart = () => {
    onStartGame(boardSize, startPlayer);
  };

  return (
    <div className="setup-screen">
      <h1 className="title">CYBER GOMOKU</h1>
      
      <div className="setup-group">
        <label className="label">Board Size: {boardSize}x{boardSize}</label>
        <input
          type="range"
          min="20"
          max="50"
          value={boardSize}
          onChange={(e) => setBoardSize(Number(e.target.value))}
          className="cyber-range"
        />
      </div>

      <div className="setup-group">
        <label className="label">Start As</label>
        <div className="player-select">
          <button
            className={classNames('cyber-btn', { active: startPlayer === 'black' })}
            onClick={() => setStartPlayer('black')}
          >
            Black (First)
          </button>
          <button
            className={classNames('cyber-btn', { active: startPlayer === 'white' })}
            onClick={() => setStartPlayer('white')}
          >
            White
          </button>
        </div>
      </div>

      <button className="cyber-btn start-btn" onClick={handleStart}>
        INITIALIZE SYSTEM
      </button>
    </div>
  );
};

export default SetupScreen;
