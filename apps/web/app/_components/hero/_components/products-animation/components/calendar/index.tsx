import { cn } from "cn";

export function Calendar() {
  return (
    <div className="grid grid-cols-5 justify-items-center gap-1.5">
      {["L", "M", "M", "J", "V"].map((letter) => (
        <Letter key={letter}>{letter}</Letter>
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <Square key={i} />
      ))}
    </div>
  );
}

function Square() {
  const isActive = Math.random() < 0.85;
  return (
    <div
      className={cn(
        "size-8.5 rounded-sm",
        isActive ? "bg-slate-100" : "bg-(--primary-color)"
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
