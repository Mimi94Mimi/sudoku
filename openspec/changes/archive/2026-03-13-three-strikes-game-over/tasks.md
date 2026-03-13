## 1. Add Strike State

- [x] 1.1 Add `strikes` (number) and `gameOver` (boolean) state hooks to `App.tsx`
- [x] 1.2 Reset `strikes` to 0 and `gameOver` to false in `startNewGame`

## 2. Strike Logic

- [x] 2.1 Update `validateCell` to increment `strikes` when an invalid move is detected
- [x] 2.2 Set `gameOver` to true when `strikes` reaches 3
- [x] 2.3 Guard `handleInputChange` and `validateCell` to no-op when `gameOver` is true

## 3. UI — Strike Counter

- [x] 3.1 Render a "Strikes: X / 3" display between the heading and the grid in `App.tsx`
- [x] 3.2 Add CSS styles for the strike counter in `Sudoku.css`

## 4. UI — Game Over State

- [x] 4.1 Render a game-over overlay with "Game Over" message and a "New Game" button when `gameOver` is true
- [x] 4.2 Set all cell inputs to `readOnly` when `gameOver` is true
- [x] 4.3 Add CSS styles for the game-over overlay in `Sudoku.css`

## 5. Reveal Answer Integration

- [x] 5.1 Update `revealAnswer` to also clear `gameOver` and reset `strikes` so it works during game-over state
