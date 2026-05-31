import type { GameState, Action } from './types';
import { createEmptyBoard, move, spawnRandomTile, boardsEqual } from './logic';

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'MOVE': {
      const { board: nextBoard, gained } = move(state.board, action.direction);
      if (boardsEqual(nextBoard, state.board)) return state;
      return { board: spawnRandomTile(nextBoard), score: state.score + gained };
    }
    case 'RESET':
      return initialState();
  }
}

export function initialState(): GameState {
  let board = createEmptyBoard();
  board = spawnRandomTile(board);
  board = spawnRandomTile(board);
  return { board, score: 0 };
}
