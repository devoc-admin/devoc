import { cn } from "cn";

export function Chat() {
  return (
    <div className="flex flex-col gap-y-6">
      <Bubble />
      <Bubble invert />
      <Bubble />
    </div>
  );
}

function Bubble({ invert = false }: { invert?: boolean }) {
  return (
    <div
      className={cn(
        "flex w-3/5 grow flex-col gap-y-2 rounded-full bg-slate-100 px-6 py-4",
        invert && "self-end bg-(--secondary-color)"
      )}
    >
      <Line1 invert={invert} />
      <Line2 invert={invert} />
    </div>
  );
}

function Line1({ invert = false }: { invert?: boolean }) {
  return (
    <div
      className={cn(
        "h-1.5 w-full rounded-sm bg-slate-300",
        invert && "w-3/5 self-end bg-(--primary-color)"
      )}
    />
  );
}

function Line2({ invert = false }: { invert?: boolean }) {
  return (
    <div
      className={cn(
        "h-1.5 w-3/5 rounded-sm bg-slate-200",
        invert && "w-full self-end bg-(--primary-color) opacity-25"
      )}
    />
  );
}
