export function Score({ score }: { score: number }) {
  return (
    <div className="bg-[#bbada0] text-white rounded-md px-5 py-2 min-w-[110px] text-center shadow-md">
      <div className="text-[11px] uppercase tracking-widest text-[#eee4da]/80 font-semibold">
        Score
      </div>
      <div className="text-2xl font-bold leading-tight">{score}</div>
    </div>
  );
}
