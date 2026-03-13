import React, { useState, useEffect } from 'react';
import { generatePuzzle, isValid } from './sudokuUtils';
import type { SudokuBoard } from './sudokuUtils';
import './Sudoku.css';

const SudokuGame: React.FC = () => {
  const [initialBoard, setInitialBoard] = useState<SudokuBoard>([]);
  const [currentBoard, setCurrentBoard] = useState<SudokuBoard>([]);
  const [solution, setSolution] = useState<SudokuBoard>([]);
  const [errors, setErrors] = useState<boolean[][]>(Array(9).fill(0).map(() => Array(9).fill(false)));

  const startNewGame = () => {
    const { puzzle, solution } = generatePuzzle(45); // 45 empty cells
    setInitialBoard(puzzle.map(r => [...r]));
    setCurrentBoard(puzzle.map(r => [...r]));
    setSolution(solution);
    setErrors(Array(9).fill(0).map(() => Array(9).fill(false)));
  };

  useEffect(() => { startNewGame(); }, []);

  const handleInputChange = (row: number, col: number, value: string) => {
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
    const val = currentBoard[row][col];
    if (val === null) return;

    // Temporarily clear to check against others
    const tempBoard = currentBoard.map(r => [...r]);
    tempBoard[row][col] = null;
    
    const isInvalid = !isValid(tempBoard, row, col, val);
    const newErrors = [...errors];
    newErrors[row][col] = isInvalid;
    setErrors(newErrors);
  };

  // Feature 1: Reveal Answer
  const revealAnswer = () => {
    setCurrentBoard(solution.map(r => [...r]));
    setErrors(Array(9).fill(0).map(() => Array(9).fill(false)));
  };

  return (
    <div className="sudoku-container">
      <h1>Sudoku</h1>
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
              readOnly={initialBoard[rIdx][cIdx] !== null}
            />
          ))
        ))}
      </div>
      <div className="controls">
        <button onClick={startNewGame}>New Game</button>
        <button onClick={revealAnswer}>Reveal Answer</button>
      </div>
    </div>
  );
};

export default SudokuGame;