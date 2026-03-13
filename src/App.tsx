import React, { useState, useEffect } from 'react';
import { generatePuzzle, isValid } from './sudokuUtils';
import type { SudokuBoard } from './sudokuUtils';
import './Sudoku.css';

const SudokuGame: React.FC = () => {
  const [initialBoard, setInitialBoard] = useState<SudokuBoard>([]);
  const [currentBoard, setCurrentBoard] = useState<SudokuBoard>([]);
  const [solution, setSolution] = useState<SudokuBoard>([]);
  const [errors, setErrors] = useState<boolean[][]>(Array(9).fill(0).map(() => Array(9).fill(false)));
  const [strikes, setStrikes] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const startNewGame = () => {
    const { puzzle, solution } = generatePuzzle(45); // 45 empty cells
    setInitialBoard(puzzle.map(r => [...r]));
    setCurrentBoard(puzzle.map(r => [...r]));
    setSolution(solution);
    setErrors(Array(9).fill(0).map(() => Array(9).fill(false)));
    setStrikes(0);
    setGameOver(false);
  };

  useEffect(() => { startNewGame(); }, []);

  const handleInputChange = (row: number, col: number, value: string) => {
    if (gameOver) return;
    if (initialBoard[row][col] !== null) return; // Clues are read-only

    const num = value === '' ? null : parseInt(value.slice(-1));
    if (num !== null && (isNaN(num) || num < 1 || num > 9)) return;

    const newBoard = currentBoard.map((r, rowIndex) => 
      r.map((cell, colIndex) => (rowIndex === row && colIndex === col ? num : cell))
    );
    setCurrentBoard(newBoard);
  };

  // Feature 2: Dynamic check on Blur (leaving the textbox)
  const validateCell = (row: number, col: number) => {
    if (gameOver) return;
    const val = currentBoard[row][col];
    if (val === null) return;

    // Temporarily clear to check against others
    const tempBoard = currentBoard.map(r => [...r]);
    tempBoard[row][col] = null;
    
    const isInvalid = !isValid(tempBoard, row, col, val);
    const newErrors = [...errors];
    newErrors[row][col] = isInvalid;
    setErrors(newErrors);

    if (isInvalid) {
      const newStrikes = strikes + 1;
      setStrikes(newStrikes);
      if (newStrikes >= 3) {
        setGameOver(true);
      }
    }
  };

  // Feature 1: Reveal Answer
  const revealAnswer = () => {
    setCurrentBoard(solution.map(r => [...r]));
    setErrors(Array(9).fill(0).map(() => Array(9).fill(false)));
    setStrikes(0);
    setGameOver(false);
  };

  return (
    <div className="sudoku-container">
      <h1>Sudoku</h1>
      <div className="strike-counter">Strikes: {strikes} / 3</div>
      <div className="grid">
        {currentBoard.map((row, rIdx) => (
          row.map((cell, cIdx) => (
            <input
              key={`${rIdx}-${cIdx}`}
              type="text"
              className={`cell 
                ${initialBoard[rIdx][cIdx] !== null ? 'clue' : 'editable'} 
                ${errors[rIdx][cIdx] ? 'error' : ''}`}
              value={cell || ''}
              onChange={(e) => handleInputChange(rIdx, cIdx, e.target.value)}
              onBlur={() => validateCell(rIdx, cIdx)}
              readOnly={initialBoard[rIdx][cIdx] !== null || gameOver}
            />
          ))
        ))}
      </div>
      {gameOver && (
        <div className="game-over-overlay">
          <div className="game-over-content">
            <h2>Game Over</h2>
            <p>You made 3 invalid moves!</p>
            <button onClick={startNewGame}>New Game</button>
          </div>
        </div>
      )}
      <div className="controls">
        <button onClick={startNewGame}>New Game</button>
        <button onClick={revealAnswer}>Reveal Answer</button>
      </div>
    </div>
  );
};

export default SudokuGame;