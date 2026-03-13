### Requirement: Strike counter tracks invalid moves
The system SHALL maintain a strike counter that starts at zero at the beginning of each game and increments by one each time the player makes an invalid move (as determined by the existing `validateCell` logic on cell blur).

#### Scenario: Strike counter starts at zero
- **WHEN** a new game is started
- **THEN** the strike counter SHALL be set to zero

#### Scenario: Invalid move increments strike counter
- **WHEN** the player enters a number in a cell and leaves the cell (blur)
- **AND** the number violates Sudoku rules (row, column, or box conflict)
- **THEN** the strike counter SHALL increment by one

#### Scenario: Valid move does not increment strike counter
- **WHEN** the player enters a valid number in a cell and leaves the cell (blur)
- **THEN** the strike counter SHALL NOT change

#### Scenario: Clearing a cell does not increment strike counter
- **WHEN** the player clears a cell (sets it to empty) and leaves the cell
- **THEN** the strike counter SHALL NOT change

### Requirement: Strike counter is displayed to the player
The system SHALL display the current strike count and the maximum allowed strikes (3) to the player at all times during the game.

#### Scenario: Strike counter is visible during gameplay
- **WHEN** the game is in progress
- **THEN** the UI SHALL display the strike count in the format "Strikes: X / 3" where X is the current number of strikes

### Requirement: Game ends after three strikes
The system SHALL end the game when the strike counter reaches three, preventing further input.

#### Scenario: Third invalid move triggers game over
- **WHEN** the player makes an invalid move
- **AND** the strike counter reaches 3
- **THEN** the system SHALL enter a game-over state

#### Scenario: Board is locked on game over
- **WHEN** the game-over state is active
- **THEN** all cells SHALL be read-only and the player SHALL NOT be able to enter or modify any values

#### Scenario: Game-over message is displayed
- **WHEN** the game-over state is active
- **THEN** the system SHALL display a "Game Over" message to the player

### Requirement: New game resets strike state
The system SHALL reset the strike counter and game-over state when the player starts a new game.

#### Scenario: New game clears strikes and game-over
- **WHEN** the player clicks the "New Game" button (in the controls bar or the game-over overlay)
- **THEN** the strike counter SHALL be reset to zero
- **AND** the game-over state SHALL be cleared
- **AND** the game-over overlay SHALL be dismissed
- **AND** the board SHALL be interactive again

### Requirement: Reveal answer is unaffected by game-over state
The "Reveal Answer" button SHALL remain functional regardless of the game-over state.

#### Scenario: Reveal answer works during game over
- **WHEN** the game-over state is active
- **AND** the player clicks "Reveal Answer"
- **THEN** the solution SHALL be displayed on the board
- **AND** the game-over overlay SHALL be dismissed
