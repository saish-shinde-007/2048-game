import { Cell } from "./Cell";

export function Board({ board }: { board: number[][] }) {
  return (
    <div className="grid grid-cols-4 gap-3 p-3 bg-[#bbada0] rounded-xl shadow-[0_10px_30px_rgba(143,122,102,0.35)] w-[480px] max-w-full">
      {board.map((row, rowIdx) =>
        row.map((value, colIdx) => (
          <Cell key={`${rowIdx}-${colIdx}`} value={value} />
        ))
      )}
    </div>
  );
}
