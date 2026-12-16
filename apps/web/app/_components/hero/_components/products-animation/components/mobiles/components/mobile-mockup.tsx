import { cn } from "cn";
import s from "../style.module.css";
import { AvatarTexts } from "./avatar-texts";
import { DragHandle } from "./drag-handle";
import { Footer } from "./footer";
import { Header } from "./header";

export function MobileMockup(props: Props) {
  return (
    <Layout {...props}>
      <Header Icon={props.Icon} title={props.title} />
      {props.children}
    </Layout>
  );
}

// 📦
function Layout({
  children,
  primaryColor,
  secondaryColor,
  indexActive,
  className,
}: {
  children: React.ReactNode;
} & Props) {
  return (
    <div
      className={cn(
        "flex aspect-9/19 min-w-60 flex-col rounded-4xl bg-white shadow-xl",
        s.mobile,
        className
      )}
      style={
        {
          "--primary-color": primaryColor,
          "--secondary-color": secondaryColor,
        } as React.CSSProperties
      }
    >
      <DragHandle />
      <PaddedContent>{children}</PaddedContent>
      <Footer indexActive={indexActive} />
    </div>
  );
}

// 📦
function PaddedContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex grow flex-col gap-y-10 px-6 py-4">
      {children}
      <AvatarTexts />
    </div>
  );
}

interface Props {
  children?: React.ReactNode;
  className?: string;
  Icon: React.ReactNode;
  indexActive: number;
  primaryColor: string;
  secondaryColor: string;
  title: string;
}
