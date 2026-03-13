export type SudokuBoard = (number | null)[][];

export const isValid = (board: SudokuBoard, row: number, col: number, num: number): boolean => {
  for (let i = 0; i < 9; i++) {
    // Check row, column, and 3x3 box
    if (board[row][i] === num) return false;
    if (board[i][col] === num) return false;
    const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
    const boxCol = 3 * Math.floor(col / 3) + (i % 3);
    if (board[boxRow][boxCol] === num) return false;
  }
  return true;
};

export const solveSudoku = (board: SudokuBoard): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
};

export const generatePuzzle = (difficulty: number = 40): { puzzle: SudokuBoard; solution: SudokuBoard } => {
  const board: SudokuBoard = Array.from({ length: 9 }, () => Array(9).fill(null));
  
  // Fill diagonal boxes first to speed up generation
  const fillBox = (row: number, col: number) => {
    let num;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        do { num = Math.floor(Math.random() * 9) + 1; } 
        while (!isValid(board, row + i, col + j, num));
        board[row + i][col + j] = num;
      }
    }
  };
  fillBox(0, 0); fillBox(3, 3); fillBox(6, 6);
  
  solveSudoku(board); // Generate full solution
  const solution = board.map(row => [...row]);
  
  // Remove numbers
  const puzzle = board.map(row => [...row]);
  let count = difficulty;
  while (count > 0) {
    const r = Math.floor(Math.random() * 9);
    const c = Math.floor(Math.random() * 9);
    if (puzzle[r][c] !== null) {
      puzzle[r][c] = null;
      count--;
    }
  }
  return { puzzle, solution };
};