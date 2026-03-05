import React from 'react';
import type { Board as BoardType, WinningLine } from '../types/game';
import classNames from 'classnames';
import '../styles/Board.css';

interface BoardProps {
  board: BoardType;
  boardSize: number;
  onCellClick: (row: number, col: number) => void;
  winningLine: WinningLine;
}

const Board: React.FC<BoardProps> = ({ board, boardSize, onCellClick, winningLine }) => {
  return (
    <div
      className="gomoku-board"
      style={{
        gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
        gridTemplateRows: `repeat(${boardSize}, 1fr)`,
      }}
    >
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          const isWinning = winningLine.some(([r, c]) => r === rowIndex && c === colIndex);
          return (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={classNames('board-cell', {
                'has-stone': cell !== null,
                'black-stone': cell === 'black',
                'white-stone': cell === 'white',
                'winning-stone': isWinning,
              })}
              onClick={() => onCellClick(rowIndex, colIndex)}
            >
              <div className="grid-line horizontal" />
              <div className="grid-line vertical" />
              {cell && <div className="stone" />}
            </div>
          );
        })
      )}
    </div>
  );
};

export default Board;
