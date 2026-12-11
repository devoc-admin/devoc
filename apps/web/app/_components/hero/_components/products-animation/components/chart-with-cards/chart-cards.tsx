import { cn } from "@/lib/utils";

export function ChartCards() {
  return (
    <div className="flex gap-x-3">
      <ChartCard />
      <ChartCard />
    </div>
  );
}

function ChartCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex grow flex-col gap-y-2 rounded-2xl bg-slate-50 p-3",
        className
      )}
    >
      <div className="h-2 w-1/2 rounded-full bg-(--primary-color)" />
      <div className="h-2 w-3/4 rounded-full bg-zinc-200" />
    </div>
  );
}
