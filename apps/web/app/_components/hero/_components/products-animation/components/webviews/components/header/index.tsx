export function Header({ alternate }: { alternate?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      {/* ⬅️ */}
      <LeftPart />
      {/* ➡️ */}
      {alternate ? <AlternateRightPart /> : <RightPart />}
    </div>
  );
}

// ⬅️
function LeftPart() {
  return (
    <div className="w-[30%]">
      <BlackBar />
    </div>
  );
}

//➡️
function RightPart() {
  return (
    <div className="flex items-center gap-x-2.5">
      <div className="size-2.5 rounded-full bg-(--primary-color)" />
      <div className="h-2 w-9 rounded-full bg-slate-200" />
      <div className="size-2.5 rounded-full bg-zinc-300" />
      <div className="h-2 w-9 rounded-full bg-slate-200" />
    </div>
  );
}

function AlternateRightPart() {
  return (
    <div className="flex items-center gap-x-2">
      <div className="h-2 w-8 rounded-full bg-(--primary-color)" />
      <div className="h-2 w-8 rounded-full bg-slate-200" />
    </div>
  );
}

// ⚫
function BlackBar() {
  return <div className="h-3 w-full rounded-full bg-black" />;
}
