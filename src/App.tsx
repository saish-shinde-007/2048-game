import { useReducer, useEffect, useMemo } from 'react';
import { gameReducer, initialState } from './game/reducer';
import { hasWon, canMove } from './game/logic';
import type { Direction } from './game/types';
import { Board } from './components/Board';
import { Score } from './components/Score';

const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
};

function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, initialState);

  const status = useMemo(() => {
    if (hasWon(state.board)) return 'won';
    if (!canMove(state.board)) return 'lost';
    return 'playing';
  }, [state.board]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const direction = KEY_TO_DIRECTION[e.key];
      if (!direction) return;
      e.preventDefault();
      if (status !== 'playing') return;
      dispatch({ type: 'MOVE', direction });
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [status]);

  const reset = () => dispatch({ type: 'RESET' });

  return (
    <main className="min-h-screen bg-[#faf8ef] flex flex-col items-center py-10 px-4 font-sans">
      <div className="w-[480px] max-w-full">
        <header className="flex items-end justify-between mb-6">
          <h1 className="text-7xl font-extrabold text-[#776e65] tracking-tight leading-none">
            2048
          </h1>
          <div className="flex items-stretch gap-3">
            <Score score={state.score} />
            <button
              onClick={reset}
              className="bg-[#8f7a66] hover:bg-[#9f8b77] active:bg-[#7d6a58] text-white font-bold rounded-md px-4 text-sm uppercase tracking-wide shadow-md transition-colors"
            >
              New Game
            </button>
          </div>
        </header>
        <p className="text-[#776e65]/80 text-sm mb-4">
          Join the tiles, get to <span className="font-bold">2048</span>! Use your arrow keys.
        </p>
        <div className="relative">
          <Board board={state.board} />
          {status !== 'playing' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-[#eee4da]/70 backdrop-blur-sm">
              <h2
                className={`text-6xl font-extrabold mb-4 tracking-tight ${
                  status === 'won' ? 'text-[#edc22e]' : 'text-[#776e65]'
                }`}
              >
                {status === 'won' ? 'You win!' : 'Game over!'}
              </h2>
              <button
                onClick={reset}
                className="bg-[#8f7a66] hover:bg-[#9f8b77] text-white font-bold rounded-md px-6 py-3 uppercase tracking-wide shadow-lg transition-colors"
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
