export function Footer({ indexActive = 0 }: { indexActive: number }) {
  return (
    <div className="mt-auto flex justify-center border-t border-t-zinc-100 py-5">
      <div className="flex items-center gap-x-6">
        {new Array(4)
          .fill(0)
          .map((_, i) =>
            i === indexActive ? <ActiveDot key={i} /> : <Dot key={i} />
          )}
      </div>
    </div>
  );
}

function Dot() {
  return <div className="size-2 rounded-full bg-zinc-200" />;
}

function ActiveDot() {
  return <div className="h-2 w-6 rounded-full bg-(--primary-color)" />;
}
