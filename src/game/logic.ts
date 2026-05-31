import type { Board, Direction } from './types';

export function createEmptyBoard(): Board {
  return [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
}

export function slideRowLeft(row: number[]): { row: number[]; gained: number } {
  const compact = row.filter((v) => v !== 0);
  const result: number[] = [];
  let gained = 0;
  let i = 0;
  while (i < compact.length) {
    if (i + 1 < compact.length && compact[i] === compact[i + 1]) {
      const merged = compact[i] * 2;
      result.push(merged);
      gained += merged;
      i += 2;
    } else {
      result.push(compact[i]);
      i += 1;
    }
  }
  while (result.length < 4) {
    result.push(0);
  }
  return { row: result, gained };
}

export function transpose(board: Board): Board {
  const size = board.length;
  const result: Board = [];
  for (let r = 0; r < size; r++) {
    const newRow: number[] = [];
    for (let c = 0; c < size; c++) {
      newRow.push(board[c][r]);
    }
    result.push(newRow);
  }
  return result;
}

export function reverseRows(board: Board): Board {
  return board.map((row) => [...row].reverse());
}

export function move(board: Board, dir: Direction): { board: Board; gained: number } {
  let working: Board;
  let totalGained = 0;

  if (dir === 'left') {
    working = board.map((row) => {
      const { row: newRow, gained } = slideRowLeft(row);
      totalGained += gained;
      return newRow;
    });
    return { board: working, gained: totalGained };
  }

  if (dir === 'right') {
    const reversed = reverseRows(board);
    const slid = reversed.map((row) => {
      const { row: newRow, gained } = slideRowLeft(row);
      totalGained += gained;
      return newRow;
    });
    working = reverseRows(slid);
    return { board: working, gained: totalGained };
  }

  if (dir === 'up') {
    const transposed = transpose(board);
    const slid = transposed.map((row) => {
      const { row: newRow, gained } = slideRowLeft(row);
      totalGained += gained;
      return newRow;
    });
    working = transpose(slid);
    return { board: working, gained: totalGained };
  }

  const transposed = transpose(board);
  const reversed = reverseRows(transposed);
  const slid = reversed.map((row) => {
    const { row: newRow, gained } = slideRowLeft(row);
    totalGained += gained;
    return newRow;
  });
  const unreversed = reverseRows(slid);
  working = transpose(unreversed);
  return { board: working, gained: totalGained };
}

export function boardsEqual(a: Board, b: Board): boolean {
  if (a.length !== b.length) return false;
  for (let r = 0; r < a.length; r++) {
    if (a[r].length !== b[r].length) return false;
    for (let c = 0; c < a[r].length; c++) {
      if (a[r][c] !== b[r][c]) return false;
    }
  }
  return true;
}

export function emptyCells(board: Board): Array<[number, number]> {
  const cells: Array<[number, number]> = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === 0) {
        cells.push([r, c]);
      }
    }
  }
  return cells;
}

export function hasWon(board: Board, target: number = 2048): boolean {
  return board.some((row) => row.some((v) => v >= target));
}

export function canMove(board: Board): boolean {
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === 0) return true;
      const v = board[r][c];
      if (c + 1 < board[r].length && board[r][c + 1] === v) return true;
      if (r + 1 < board.length && board[r + 1][c] === v) return true;
    }
  }
  return false;
}

export function spawnRandomTile(board: Board): Board {
  const cells = emptyCells(board);
  if (cells.length === 0) return board;
  const [r, c] = cells[Math.floor(Math.random() * cells.length)];
  const value = Math.random() < 0.9 ? 2 : 4;
  return board.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? value : v)));
}
