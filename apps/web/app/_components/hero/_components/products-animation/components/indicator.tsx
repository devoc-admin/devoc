import { cn } from "cn";
import {
  INDICATOR_DOT_IDENTIFIER,
  INDICATOR_IDENTIFIER,
  INDICATOR_LABEL_IDENTIFIER,
  INDICATOR_LABELS,
  PALETTES,
} from "../use-products-animation";

export function Indicator() {
  return (
    <Container>
      <Texts />
      <Dots />
    </Container>
  );
}

// 📦 =======================================
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn("hidden", "lg:flex lg:flex-col lg:items-center lg:gap-y-2")}
      data-anim={INDICATOR_IDENTIFIER}
    >
      {children}
    </div>
  );
}

function Texts() {
  return (
    <div className="grid justify-items-center">
      {INDICATOR_LABELS.map((label, index) => (
        <Text active={index === 0} index={index} key={index}>
          {label}
        </Text>
      ))}
    </div>
  );
}

function Text({
  children,
  active = false,
  index = 0,
}: {
  children: React.ReactNode;
  active?: boolean;
  index?: number;
}) {
  const [startColor, stopColor] = getStartAndStopColors(index);
  return (
    <span
      className={cn(
        "text-xs font-extrabold uppercase duration-500",
        "opacity-0 transition-[opacity,translate]",
        "col-start-1 row-start-1",
        "data-[active=true]:opacity-100"
      )}
      data-active={active}
      data-anim={INDICATOR_LABEL_IDENTIFIER}
      style={
        {
          background: `linear-gradient(90deg, ${startColor}, ${stopColor})`,
          color: "transparent",
          backgroundClip: "text",
        } as React.CSSProperties
      }
    >
      {children}
    </span>
  );
}

function Dots() {
  return (
    <div className="flex gap-x-1.5" data-anim="dots-indicator">
      {INDICATOR_LABELS.map((_, i) => (
        <Dot active={i === 0} index={i} key={i} />
      ))}
    </div>
  );
}

function Dot({
  active = false,
  index = 0,
}: {
  active?: boolean;
  index?: number;
}) {
  const [startColor, stopColor] = getStartAndStopColors(index);

  return (
    <div
      className={cn(
        "size-2 origin-center",
        "rounded-full bg-zinc-300",
        "transition-[width,background-color] duration-500",
        "data-[active=true]:w-6 data-[active=true]:bg-(image:--dot-gradient)"
      )}
      data-active={active}
      data-anim={INDICATOR_DOT_IDENTIFIER}
      style={
        {
          "--dot-gradient": `linear-gradient(90deg, ${startColor}, ${stopColor})`,
        } as React.CSSProperties
      }
    />
  );
}

// 🔧
function getStartAndStopColors(index: number): [string, string] {
  const indexStartColor = index;
  let indexStopColor = index + 1;
  if (indexStopColor >= PALETTES.length) indexStopColor = 0;
  return [PALETTES[indexStartColor][0], PALETTES[indexStopColor][0]];
}
