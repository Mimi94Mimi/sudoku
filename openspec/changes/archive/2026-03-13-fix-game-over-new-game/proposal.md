## Why

The "Game Over" overlay does not close when the player clicks the "New Game" button inside it. The `startNewGame` function was missing the `setStrikes(0)` and `setGameOver(false)` calls, so the overlay persists even after the board resets. This is a regression from the three-strikes-game-over feature.

## What Changes

- Add `setStrikes(0)` and `setGameOver(false)` to the `startNewGame` function in `App.tsx` so that starting a new game properly dismisses the game-over overlay and resets the strike counter

## Capabilities

### New Capabilities

### Modified Capabilities
- `strike-tracking`: The "New game resets strike state" requirement is already specified but not correctly implemented — this fix brings the code in line with the existing spec

## Impact

- **App.tsx**: Two lines added to the `startNewGame` function — no other files affected
