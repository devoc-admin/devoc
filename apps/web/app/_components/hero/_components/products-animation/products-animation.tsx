"use client";

import { cn } from "cn";
import { Automation } from "./components/automations";
import { Indicator } from "./components/indicator";
import { Mobiles } from "./components/mobiles";
import { WebViews } from "./components/webviews";
import { useProductsAnimation } from "./use-products-animation";

export function ProductsAnimation() {
  return (
    <Container>
      <Indicator />
      <ContentContainer>
        <Mobiles />
        <WebViews />
        <Automation />
      </ContentContainer>
    </Container>
  );
}

// 📦 =================================================
function Container({ children }: { children: React.ReactNode }) {
  const { scope } = useProductsAnimation();
  return (
    <div
      className={cn(
        "absolute top-1/2 right-0 w-1/2 translate-y-[-75%]",
        "hidden 2xl:block"
      )}
    >
      <div className={cn("grid place-items-center gap-y-12")} ref={scope}>
        {children}
      </div>
    </div>
  );
}

// 📦 =================================================
function ContentContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-125 w-full justify-center *:[grid-area:1/1]">
      {children}
    </div>
  );
}
