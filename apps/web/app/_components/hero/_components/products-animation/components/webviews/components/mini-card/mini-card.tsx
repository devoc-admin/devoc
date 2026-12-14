import { cn } from "cn";

export function MiniCard({ active = false }: { active?: boolean }) {
  return (
    <div className="flex grow flex-col gap-y-2 rounded-[20px] bg-slate-100 px-3 py-4">
      <div
        className={cn(
          "h-2 w-1/3 rounded-full bg-gray-400",
          active && "w-[40%] bg-(--primary-color)"
        )}
      />
      <div className={cn("h-1.75 w-[60%] rounded-full bg-slate-200")} />
    </div>
  );
}
