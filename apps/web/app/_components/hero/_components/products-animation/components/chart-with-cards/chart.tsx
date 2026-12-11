import { cn } from "cn";

export function Chart() {
  return (
    <div className="flex w-full items-end gap-x-2">
      <Bar className="h-8 bg-(--secondary-color)" />
      <Bar className="h-10 bg-(--secondary-color)" />
      <Bar className="h-16 bg-(--primary-color)" />
      <Bar className="h-6 bg-(--secondary-color)" />
      <Bar className="h-12 bg-(--secondary-color)" />
      <Bar className="h-14 bg-(--secondary-color)" />
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <div className={cn("grow rounded-tl-md rounded-tr-md", className)} />;
}
