## Context

The Sudoku game is a React + TypeScript SPA built with Vite. The game state lives in `App.tsx` using React `useState` hooks: `initialBoard`, `currentBoard`, `solution`, and `errors`. When a player leaves an editable cell (`onBlur`), `validateCell` checks the entry against Sudoku rules using `isValid` from `sudokuUtils.ts` and marks the cell in the `errors` state. Currently there is no consequence for invalid moves — the cell turns red but the player can continue indefinitely.

## Goals / Non-Goals

**Goals:**
- Track the cumulative number of invalid moves per game session
- Display a visible strike counter so the player always knows their remaining attempts
- End the game (lock the board, show game-over state) after the third invalid move
- Reset strikes when starting a new game

**Non-Goals:**
- Difficulty-based strike limits (e.g., more strikes on easy mode) — out of scope
- Undo/retry mechanics for invalid moves
- Persisting strike count or game state across browser sessions
- Animations or sound effects for strikes/game over
- Leaderboard or scoring system

## Decisions

**1. Strike counter as React state (`strikes: number`, `gameOver: boolean`)**
- Rationale: Aligns with the existing pattern of `useState` hooks in `App.tsx`. No need for a state management library for two simple values.
- Alternative: Using a reducer — unnecessary complexity for a straightforward counter.

**2. Increment strikes inside `validateCell` when an invalid move is detected**
- Rationale: `validateCell` already runs on blur and determines validity. Adding the strike increment here keeps the logic co-located and avoids duplicate validation.
- Alternative: Checking against the `solution` board directly — this would be simpler but changes the validation semantic (currently rule-based, not answer-based). Keeping rule-based validation is consistent with the existing design.

**3. Game-over overlay rendered conditionally in JSX**
- Rationale: A simple overlay `<div>` with "Game Over" text and a "New Game" button, shown when `gameOver === true`. Inputs get a `disabled` or `readOnly` attribute. Lightweight and no new dependencies.
- Alternative: A modal library — overkill for a single overlay.

**4. Strike display as a text element above the grid**
- Rationale: Simple `<div>` showing "Strikes: X / 3" positioned between the heading and the grid. Clear, always visible, no layout changes needed.

## Risks / Trade-offs

- [Risk] A player may accidentally blur a cell with a wrong number and lose a strike unexpectedly → Mitigation: The existing behavior already marks errors on blur, so this is a known interaction pattern. The visible strike counter gives advance warning.
- [Risk] "Reveal Answer" bypasses the game-over mechanic → Accepted trade-off: Reveal is an explicit opt-out of the challenge. It already existed before this change and should remain functional.
- [Trade-off] Using rule-based validation (not solution-based) means a number could be "valid" by Sudoku rules but not match the intended solution → Accepted: This is consistent with existing behavior and standard Sudoku apps. Changing to solution-based validation is a separate concern.
