import { cn } from "cn";
import {
  INDICATOR_DOT_IDENTIFIER,
  INDICATOR_LABEL_IDENTIFIER,
} from "../use-products-animation";

const LABELS = ["Mobile", "Web", "IA", "Automatisation"];

export function Indicator() {
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Texts />
      <Dots />
    </div>
  );
}

function Texts() {
  return (
    <div className="grid justify-items-center">
      {LABELS.map((label, index) => (
        <Text active={index === 0} key={index}>
          {label}
        </Text>
      ))}
    </div>
  );
}

function Text({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "text-orange-red text-xs font-bold uppercase duration-500",
        "opacity-0 transition-[opacity,translate]",
        "col-start-1 row-start-1",
        "data-[active=true]:opacity-100"
      )}
      data-active={active}
      data-anim={INDICATOR_LABEL_IDENTIFIER}
    >
      {children}
    </span>
  );
}

function Dots() {
  return (
    <div className="flex gap-x-1.5" data-anim="dots-indicator">
      {LABELS.map((_, i) => (
        <Dot active={i === 0} key={i} />
      ))}
    </div>
  );
}

function Dot({ active = false }: { active?: boolean }) {
  return (
    <div
      className={cn(
        "size-2 origin-center rounded-full bg-zinc-300 transition-[width,background-color] duration-500",
        "data-[active=true]:bg-orange-red data-[active=true]:w-6"
      )}
      data-active={active}
      data-anim={INDICATOR_DOT_IDENTIFIER}
    />
  );
}
