import { cn } from "cn";

export function AvatarTexts() {
  return (
    <div className="mt-auto flex flex-col gap-y-2">
      <AvatarText className="bg-(--secondary-color)" />
      <AvatarText className="bg-slate-100" />
    </div>
  );
}

function AvatarText({ className }: { className?: string }) {
  return (
    <div className="flex items-center gap-x-3">
      <Square className={className} />
      <div className="flex grow flex-col gap-y-1.5">
        <Line1 />
        <Line2 />
      </div>
    </div>
  );
}

function Line1() {
  return <div className="h-1.5 w-4/5 rounded-sm bg-gray-200" />;
}

function Line2() {
  return <div className="h-1.5 w-2/5 rounded-sm bg-zinc-100" />;
}

function Square({ className }: { className?: string }) {
  return <div className={cn("size-8 rounded-lg", className)} />;
}
