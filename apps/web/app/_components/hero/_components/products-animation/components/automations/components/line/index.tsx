import { cn } from "cn";
import { PALETTES } from "../../../../use-products-animation";
import s from "./style.module.css";
export function Line({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="self-center border border-dashed border-gray-300"
      style={style}
    >
      <div className="relative size-full">
        <OrangeRedBall />
      </div>
    </div>
  );
}

// 🔵
function OrangeRedBall() {
  return (
    <div
      className={cn(
        "absolute top-0 left-0 size-3 -translate-y-1/2 rounded-full",
        s.orangeRedBall
      )}
      style={{
        backgroundColor: PALETTES[2][0],
      }}
    />
  );
}
