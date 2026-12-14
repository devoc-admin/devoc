import { cn } from "cn";

export function Calendar() {
  return (
    <div className="grid grid-cols-5 justify-items-center gap-1.5">
      {["L", "M", "M", "J", "V"].map((letter, i) => (
        <Letter key={`${letter}-${i}`}>{letter}</Letter>
      ))}
      {SQUARES.map((v, i) => (
        <Square active={v === 1} key={i} />
      ))}
    </div>
  );
}

const SQUARES = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1];

function Square({ active }: { active: boolean }) {
  return (
    <div
      className={cn(
        "size-8.5 rounded-sm",
        active
          ? "bg-(--primary-color)"
          : "bg-slate-100 transition-colors hover:bg-(--secondary-color)"
      )}
    />
  );
}

function Letter({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-center text-[0.5rem] font-semibold text-zinc-400 uppercase">
      {children}
    </span>
  );
}
