import { cn } from "cn";
import s from "../style.module.css";

export function Webview(props: Props) {
  return <Layout {...props}>{props.children}</Layout>;
}

// 📦
function Layout({
  children,
  className,
  primaryColor,
  secondaryColor,
}: {
  children: React.ReactNode;
} & Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-y-4 rounded-2xl bg-white/80 p-6 shadow-xl backdrop-blur-sm",
        "aspect-video",
        "w-90",
        "sm:w-120",
        s.webview,
        className
      )}
      style={
        {
          "--primary-color": primaryColor,
          "--secondary-color": secondaryColor,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}

interface Props {
  children: React.ReactNode;
  className?: string;
  primaryColor: string;
  secondaryColor: string;
}
