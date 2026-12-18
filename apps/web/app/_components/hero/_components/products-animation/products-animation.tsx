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
        "[@media(max-height:500px)]:hidden",
        "flex grow flex-col",
        "lg:absolute lg:top-1/2 lg:right-0 lg:size-[50%] lg:-translate-y-1/2 lg:gap-y-24"
      )}
      ref={scope}
    >
      {children}
    </div>
  );
}

// 📦 =================================================
function ContentContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "grid grow grid-cols-1 justify-items-center *:[grid-area:1/1]",
        // ↔️
        "mb-16 origin-bottom scale-50",
        "xs:mb-16 xs:scale-60 xs:origin-bottom",
        "lg:mb-0 lg:origin-top lg:scale-70",
        "xl:scale-90",
        "2xl:scale-90"
      )}
    >
      {children}
    </div>
  );
}
