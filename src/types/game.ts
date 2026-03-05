export type Player = 'black' | 'white';
export type CellState = Player | null;
export type Board = CellState[][];
export type GameStatus = 'setup' | 'playing' | 'finished';
export type Winner = Player | 'draw' | null;
export type WinningLine = [number, number][];

export interface GameState {
  board: Board;
  boardSize: number;
  currentPlayer: Player;
  winner: Winner;
  gameStatus: GameStatus;
  winningLine: WinningLine;
}
