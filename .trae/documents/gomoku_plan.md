# Gomoku Web App Implementation Plan

## 1. Project Initialization

* [x] Initialize a new React project using Vite with TypeScript (`npm create vite@latest . -- --template react-ts`).

* [x] Install necessary dependencies (e.g., `classnames` for easier styling logic).

* [x] Set up project structure (`src/components`, `src/hooks`, `src/styles`, `src/types`).

## 2. Game Logic Implementation

* [x] Define TypeScript interfaces in `src/types/game.ts`:

  * `Player`: 'black' | 'white'

  * `CellState`: Player | null

  * `Board`: CellState[][]

  * `GameStatus`: 'setup' | 'playing' | 'finished'

  * `Winner`: Player | 'draw' | null

* [x] Develop `useGomoku` hook to manage game state.

  * [x] **State**:

    * `board`: `Board`

    * `boardSize`: number (20-50)

    * `currentPlayer`: `Player`

    * `winner`: `Winner`

    * `gameStatus`: `GameStatus`

    * `winningLine`: `[number, number][]` (coordinates of winning stones)

  * [x] **Actions**:

    * `initializeGame(size: number, startPlayer: Player)`: Resets board and starts game.

    * `placeStone(row: number, col: number)`: Validates move, updates board, checks win, toggles player.

    * `resetGame()`: Returns to setup.

  * [x] **Win Detection Algorithm**:

    * Check horizontal, vertical, diagonal, and anti-diagonal directions for 5 consecutive stones of the same color.

## 3. UI Components Development

* [x] **App Component**: Main container managing the view switching (Setup vs Game).

* [x] **SetupScreen Component**:

  * [x] Form to select Board Size (Input type number/range, min 20, max 50).

  * [x] Radio buttons/Toggle for "Play as Black (First)" or "Play as White".

  * [x] "Start Game" button with hover effects.

* [x] **Board Component**:

  * [x] Dynamic grid rendering based on `boardSize`.

  * [x] CSS Grid implementation.

  * [x] Click handlers for intersections.

* [x] **Stone Component**:

  * [x] Visual representation of Black and White pieces.

* [x] **GameInfo Component**:

  * [x] Display current player turn.

  * [x] Game Over modal or overlay with "Play Again" and "Back to Menu" options.

## 4. Cyberpunk Styling (Theming)

* [x] **Design System**:

  * **Colors**: Dark background (Deep Blue/Black), Neon Cyan (Grid/Player 1), Neon Pink/Magenta (Player 2/Highlights).

  * **Typography**: Tech/Futuristic font (import 'Orbitron' from Google Fonts).

* [x] **Visual Effects**:

  * **Grid**: Glowing lines.

  * **Stones**: Neon glow, possibly pulsing animation for the active turn.

  * **UI**: Glassmorphism with neon borders, glitch text effects on titles.

## 5. Testing & Refinement

* [x] Test win conditions on boundaries of the board.

* [x] Verify board size constraints (20-50).

* [x] Ensure performance with large boards.

* [x] Polish animations and responsiveness.
