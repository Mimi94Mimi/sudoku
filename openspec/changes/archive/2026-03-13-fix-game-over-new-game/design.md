## Context

The `startNewGame` function in `App.tsx` resets the board, solution, and errors but omits resetting the `strikes` and `gameOver` state. This causes the game-over overlay to persist after clicking "New Game". The fix is adding the two missing `setState` calls.

## Goals / Non-Goals

**Goals:**
- Fix the game-over overlay not dismissing on "New Game"
- Bring `startNewGame` in line with the existing strike-tracking spec

**Non-Goals:**
- No refactoring or additional behavior changes

## Decisions

Add `setStrikes(0)` and `setGameOver(false)` to `startNewGame`, co-located with the existing state resets. No alternatives needed — this is the obvious fix matching the existing pattern in `revealAnswer`.

## Risks / Trade-offs

None — this is a straightforward missing-line bug fix.
