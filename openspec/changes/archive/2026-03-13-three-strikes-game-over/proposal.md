## Why

Players can currently make unlimited invalid moves with no consequence, reducing the challenge and engagement of the game. Adding a "three strikes" rule creates real stakes for mistakes — after three invalid moves, the game ends. This encourages more careful play and brings the experience closer to competitive Sudoku formats.

## What Changes

- Track the number of invalid moves the player has made during a game
- Display a strike counter showing remaining attempts (e.g., "Strikes: 2/3")
- When a cell is validated on blur and found invalid, increment the strike counter
- After the third invalid move, end the game: lock the board and show a "Game Over" overlay
- The "New Game" button resets the strike counter along with the board
- The "Reveal Answer" button still works regardless of strike count

## Capabilities

### New Capabilities
- `strike-tracking`: Track and display the number of invalid moves, ending the game after three strikes

### Modified Capabilities

## Impact

- **App.tsx**: New state for strike count and game-over flag; updated `validateCell` to increment strikes; conditional rendering for game-over overlay; board inputs disabled when game is over
- **Sudoku.css**: New styles for the strike counter display and game-over overlay
- No changes to `sudokuUtils.ts` — validation logic remains the same
- No external dependencies affected
