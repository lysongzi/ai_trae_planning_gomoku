import React from 'react';
import SetupScreen from './components/SetupScreen';
import Board from './components/Board';
import GameInfo from './components/GameInfo';
import { useGomoku } from './hooks/useGomoku';
import './styles/App.css';

const App: React.FC = () => {
  const {
    board,
    boardSize,
    currentPlayer,
    winner,
    gameStatus,
    winningLine,
    initializeGame,
    placeStone,
    resetGame,
  } = useGomoku();

  return (
    <>
      <div className="background-grid" />
      {gameStatus === 'setup' ? (
        <SetupScreen onStartGame={initializeGame} />
      ) : (
        <>
          <GameInfo
            currentPlayer={currentPlayer}
            winner={winner}
            gameStatus={gameStatus}
            onReset={resetGame}
          />
          <Board
            board={board}
            boardSize={boardSize}
            onCellClick={placeStone}
            winningLine={winningLine}
          />
        </>
      )}
    </>
  );
};

export default App;
