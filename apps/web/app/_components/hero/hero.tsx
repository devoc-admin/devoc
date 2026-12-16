"use client";
import { cn } from "@/lib/utils.ts";
import { CSSEntryAnimation } from "./_components/css-entry-animation";
import { HeroBackground as Background } from "./_components/hero-background";
import {
  DecouvrirLeCollectifButton,
  DemarrerUnProjetButton,
} from "./_components/hero-buttons";
import { HeroSubtitle as Description } from "./_components/hero-subtitle";
import { DevOc } from "./_components/hero-title";
import { OpenCarcaWinner } from "./_components/open-carca-winner";
import { ProductsAnimation } from "./_components/products-animation/products-animation";

export function Hero() {
  return (
    <GlobalContainer>
      {/* 🟠 */}
      <Background />

      <ContentContainer>
        <ProductsAnimation />

        <DevOc />
        <Description />
        <BottomContainer>
          <ButtonsContainer>
            <DemarrerUnProjetButton />
            <DecouvrirLeCollectifButton />
          </ButtonsContainer>
          <OpenCarcaWinner />
        </BottomContainer>
      </ContentContainer>
    </GlobalContainer>
  );
}

// 📦 =======================
function GlobalContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh max-w-600 flex-col overflow-hidden pb-4">
      {children}
    </div>
  );
}

// 📦 =======================
function ContentContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative grow",
        "flex flex-col justify-end",
        "gap-y-5 px-4",
        "lg:gap-y-0 lg:px-18",
        "xl:px-22",
        "2xl:px-28"
      )}
    >
      {children}
    </div>
  );
}

// 📦 =======================
function BottomContainer({ children }: { children: React.ReactNode }) {
  return (
    <CSSEntryAnimation
      className={cn(
        "flex items-center",
        // ↔️
        "flex-col justify-between gap-y-10",
        "xs:gap-y-8",
        "md:gap-y-12",
        "lg:mt-14 lg:flex-row",
        "xl:mt-16",
        "2xl:mt-18"
      )}
      position={5}
    >
      {children}
    </CSSEntryAnimation>
  );
}

// 📦 =======================
function ButtonsContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex",
        // ↔️
        "flex-col sm:flex-row",
        "gap-3 sm:gap-4 md:gap-5"
      )}
    >
      {children}
    </div>
  );
}
