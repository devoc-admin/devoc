import { cn } from "cn";

export function ArticleCard({ active = false }: { active?: boolean }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-300/40">
      <div
        className={cn(
          "flex-1/3 grow bg-slate-200/60",
          active && "bg-(--primary-color)"
        )}
      />
      <Lines />
    </div>
  );
}

function Lines() {
  return (
    <div className="flex grow flex-col gap-y-2 bg-white p-3">
      <div className="h-1.5 w-[80%] rounded-full bg-gray-300" />
      <div className="h-1.5 w-[35%] rounded-full bg-gray-200" />
      <div className="h-2 w-[30%] rounded-full bg-(--primary-color)" />
    </div>
  );
}
