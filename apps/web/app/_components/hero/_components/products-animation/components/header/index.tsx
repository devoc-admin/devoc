export function Header({
  title,
  Icon,
}: {
  title: string;
  Icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-x-4">
      <CustomIcon Icon={Icon} />
      <div className="space-y-0.5">
        <Title title={title} />
        <Subtitle />
      </div>
    </div>
  );
}

function Title({ title }: { title: string }) {
  return <h3 className="text-[0.95rem] font-semibold">{title}</h3>;
}

function Subtitle() {
  return <div className="h-1.5 w-full rounded-full bg-slate-100" />;
}

function CustomIcon({ Icon }: { Icon: React.ReactNode }) {
  return (
    <div className="grid w-fit place-items-center rounded-xl bg-(--secondary-color) p-2">
      {Icon}
    </div>
  );
}
