import { cn } from "cn";

export function StepCard({
  primaryColor,
  secondaryColor,
  name,
  description,
  icon,
  className,
}: Props) {
  return (
    <Container className={className}>
      <CircleLeft />
      <Header>
        <Icon
          icon={icon}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />
        <Name>{name}</Name>
      </Header>
      <Description>{description}</Description>
      <CircleRight />
    </Container>
  );
}

// 📦 =========================
function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative z-1",
        "pb-10!",
        "shadow-md",
        "flex flex-col gap-y-3 rounded-md border border-zinc-300 bg-white p-3",
        // ↔️
        "min-w-40",
        className
      )}
    >
      {children}
    </div>
  );
}

const circleStyle = "size-3.5 rounded-full border border-zinc-300 bg-white";
function CircleLeft() {
  return (
    <div
      className={cn(
        "absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
        circleStyle
      )}
    />
  );
}
function CircleRight() {
  return (
    <div
      className={cn(
        "absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
        circleStyle
      )}
    />
  );
}

// 🖼️🆎 =========================
export function Header({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-x-3">{children}</div>;
}

// 🖼️ =========================
function Icon({
  icon,
  primaryColor,
  secondaryColor,
}: {
  icon: React.ReactNode;
  primaryColor: string;
  secondaryColor: string;
}) {
  return (
    <div
      className="grid place-items-center rounded-md p-2"
      style={{ backgroundColor: secondaryColor, color: primaryColor }}
    >
      {icon}
    </div>
  );
}

// 🆎 =========================
function Name({ children }: { children: React.ReactNode }) {
  return <div className="font-semibold text-black">{children}</div>;
}

// 🔠 =========================
function Description({ children }: { children: React.ReactNode }) {
  return <div className="text-xs text-gray-400 uppercase">{children}</div>;
}

interface Props {
  className?: string;
  description: string;
  icon: React.ReactNode;
  name: string;
  primaryColor: string;
  secondaryColor: string;
}
