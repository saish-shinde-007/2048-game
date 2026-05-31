function getTileClasses(value: number): string {
  switch (value) {
    case 0:
      return "bg-[#cdc1b4]";
    case 2:
      return "bg-[#eee4da] text-[#776e65]";
    case 4:
      return "bg-[#ede0c8] text-[#776e65]";
    case 8:
      return "bg-[#f2b179] text-white";
    case 16:
      return "bg-[#f59563] text-white";
    case 32:
      return "bg-[#f67c5f] text-white";
    case 64:
      return "bg-[#f65e3b] text-white";
    case 128:
      return "bg-[#edcf72] text-white shadow-[0_0_18px_rgba(243,215,116,0.6)]";
    case 256:
      return "bg-[#edcc61] text-white shadow-[0_0_22px_rgba(243,215,116,0.7)]";
    case 512:
      return "bg-[#edc850] text-white shadow-[0_0_26px_rgba(243,215,116,0.8)]";
    case 1024:
      return "bg-[#edc53f] text-white shadow-[0_0_30px_rgba(243,215,116,0.9)]";
    case 2048:
      return "bg-[#edc22e] text-white shadow-[0_0_34px_rgba(243,215,116,1)]";
    default:
      return "bg-[#3c3a32] text-white";
  }
}

function getFontSize(value: number): string {
  if (value < 100) return "text-5xl";
  if (value < 1000) return "text-4xl";
  return "text-3xl";
}

export function Cell({ value }: { value: number }) {
  const base =
    "aspect-square w-full flex items-center justify-center rounded-md font-bold tracking-tight transition-colors duration-150 select-none";
  const tile = getTileClasses(value);
  const size = getFontSize(value);
  return (
    <div className={`${base} ${tile} ${size}`}>
      {value > 0 ? value : ""}
    </div>
  );
}
