## MODIFIED Requirements

### Requirement: New game resets strike state
The system SHALL reset the strike counter and game-over state when the player starts a new game.

#### Scenario: New game clears strikes and game-over
- **WHEN** the player clicks the "New Game" button (in the controls bar or the game-over overlay)
- **THEN** the strike counter SHALL be reset to zero
- **AND** the game-over state SHALL be cleared
- **AND** the game-over overlay SHALL be dismissed
- **AND** the board SHALL be interactive again
