export type Board = number[][];
export type GameState = { board: Board; score: number };
export type Direction = 'left' | 'right' | 'up' | 'down';
export type Action =
  | { type: 'MOVE'; direction: Direction }
  | { type: 'RESET' };
