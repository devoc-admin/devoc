import { cn } from "cn";

export function Chart() {
  return (
    <div className="flex size-full items-end gap-x-3 rounded-md bg-slate-50/20 px-3 pt-[20%]">
      <Bar className="h-[60%] bg-(--secondary-color)" />
      <Bar className="h-[80%] bg-(--secondary-color)" />
      <Bar className="h-[50%] bg-(--secondary-color)" />
      <Bar className="h-full bg-(--primary-color)" />
      <Bar className="h-[65%] bg-(--secondary-color)" />
      <Bar className="h-[90%] bg-(--secondary-color)" />
      <Bar className="h-[70%] bg-(--secondary-color)" />
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <div className={cn("grow rounded-tl-sm rounded-tr-sm", className)} />;
}
