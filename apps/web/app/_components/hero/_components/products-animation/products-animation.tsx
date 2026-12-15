"use client";

import { cn } from "cn";
import { Indicator } from "./components/indicator";
import { Mobiles } from "./components/mobiles";
import { WebViews } from "./components/webviews";
import { useProductsAnimation } from "./use-products-animation";

export function ProductsAnimation() {
  return (
    <Container>
      <Indicator />
      {/* Stack phase contents on the same cell so exit & entry overlap */}
      <div className="grid *:[grid-area:1/1]">
        <Mobiles />
        <WebViews />
        <WebViews />
      </div>
    </Container>
  );
}

// 📦
function Container({ children }: { children: React.ReactNode }) {
  const { scope } = useProductsAnimation();
  return (
    <div
      className={cn(
        "absolute top-0 right-0 h-1/2 w-1/2",
        "p-8",
        "grid place-items-center gap-y-48"
      )}
      ref={scope}
    >
      {children}
    </div>
  );
}

// 📱 =================================================
