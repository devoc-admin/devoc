"use client";
import { cn } from "@/lib/utils.ts";
import { BadgePackCommunes } from "./_components/badge-pack-communes";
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
      <Background />
      <ProductsAnimation />
      <ContentContainer>
        <DevOc />
        <Description />

        <BadgePackCommunes />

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
    <div
      className={cn(
        "grid",
        "min-h-svh",
        // ↔️
        "justify-items-center lg:justify-items-start",
        "items-end"
      )}
    >
      {children}
    </div>
  );
}

// 📦
function ContentContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "w-full",
        "max-w-550",
        "mx-auto",
        // ↔️
        "px-10 lg:px-16 xl:px-22 2xl:px-32",
        "py-6 lg:py-10 2xl:py-12"
      )}
    >
      {children}
    </div>
  );
}

// 📦
function BottomContainer({ children }: { children: React.ReactNode }) {
  return (
    <CSSEntryAnimation
      className={cn(
        "flex items-center",
        // ↔️
        "flex-col lg:flex-row",
        "justify-between",
        "mt-12 lg:mt-14 xl:mt-16 2xl:mt-18",
        "xs:gap-y-8 gap-y-10 md:gap-y-12"
      )}
      position={5}
    >
      {children}
    </CSSEntryAnimation>
  );
}

// 📦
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
