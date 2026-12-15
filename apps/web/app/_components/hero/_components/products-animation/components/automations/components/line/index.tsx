import { cn } from "cn";
import s from "./style.module.css";

export function Line({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="self-center border border-dashed border-gray-300"
      style={style}
    >
      <div className="relative size-full">
        <BlueBall />
      </div>
    </div>
  );
}

// 🔵
function BlueBall() {
  return (
    <div
      className={cn(
        "absolute top-0 left-0 size-3 -translate-y-1/2 rounded-full bg-blue-700",
        s.blueBall
      )}
    />
  );
}
