import { useState, useCallback } from 'react';
import type { Player, Board, GameStatus, Winner, WinningLine } from '../types/game';

export const useGomoku = () => {
  const [board, setBoard] = useState<Board>([]);
  const [boardSize, setBoardSize] = useState<number>(20);
  const [currentPlayer, setCurrentPlayer] = useState<Player>('black');
  const [winner, setWinner] = useState<Winner>(null);
  const [gameStatus, setGameStatus] = useState<GameStatus>('setup');
  const [winningLine, setWinningLine] = useState<WinningLine>([]);

  const initializeGame = useCallback((size: number, startPlayer: Player) => {
    const newBoard = Array(size).fill(null).map(() => Array(size).fill(null));
    setBoard(newBoard);
    setBoardSize(size);
    setCurrentPlayer(startPlayer);
    setWinner(null);
    setGameStatus('playing');
    setWinningLine([]);
  }, []);

  const checkWin = useCallback((currentBoard: Board, row: number, col: number, player: Player): { isWin: boolean; line: WinningLine } => {
    const directions = [
      [0, 1],   // Horizontal
      [1, 0],   // Vertical
      [1, 1],   // Diagonal
      [1, -1],  // Anti-diagonal
    ];

    for (const [dx, dy] of directions) {
      let count = 1;
      const line: WinningLine = [[row, col]];

      // Check forward direction
      let r = row + dx;
      let c = col + dy;
      while (r >= 0 && r < currentBoard.length && c >= 0 && c < currentBoard.length && currentBoard[r][c] === player) {
        count++;
        line.push([r, c]);
        r += dx;
        c += dy;
      }

      // Check backward direction
      r = row - dx;
      c = col - dy;
      while (r >= 0 && r < currentBoard.length && c >= 0 && c < currentBoard.length && currentBoard[r][c] === player) {
        count++;
        line.push([r, c]);
        r -= dx;
        c -= dy;
      }

      if (count >= 5) {
        return { isWin: true, line };
      }
    }

    return { isWin: false, line: [] };
  }, []);

  const placeStone = useCallback((row: number, col: number) => {
    if (gameStatus !== 'playing' || board[row][col] !== null) {
      return;
    }

    const newBoard = board.map((r) => [...r]);
    newBoard[row][col] = currentPlayer;
    setBoard(newBoard);

    const { isWin, line } = checkWin(newBoard, row, col, currentPlayer);

    if (isWin) {
      setWinner(currentPlayer);
      setGameStatus('finished');
      setWinningLine(line);
    } else {
      // Check for draw
      const isDraw = newBoard.every((r) => r.every((cell) => cell !== null));
      if (isDraw) {
        setWinner('draw');
        setGameStatus('finished');
      } else {
        setCurrentPlayer((prev) => (prev === 'black' ? 'white' : 'black'));
      }
    }
  }, [board, currentPlayer, gameStatus, checkWin]);

  const resetGame = useCallback(() => {
    setGameStatus('setup');
    setBoard([]);
    setWinner(null);
    setWinningLine([]);
  }, []);

  return {
    board,
    boardSize,
    currentPlayer,
    winner,
    gameStatus,
    winningLine,
    initializeGame,
    placeStone,
    resetGame,
  };
};
