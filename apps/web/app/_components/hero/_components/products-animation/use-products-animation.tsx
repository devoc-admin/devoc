/** biome-ignore-all lint/complexity/noForEach: exception */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, GSDevTools);

const PHASE_DURATION_IN_SECONDS = 5;

export function useProductsAnimation() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const query = (identifier: string) =>
        gsap.utils.toArray<HTMLDivElement>(
          `[data-anim='${identifier}']`,
          scope.current
        );

      const labels = query(INDICATOR_LABEL_IDENTIFIER);
      const dots = query(INDICATOR_DOT_IDENTIFIER);
      const contents = [
        MOBILES_IDENTIFIER,
        WEB_VIEWS_IDENTIFIER,
        AUTOMATION_IDENTIFIER,
      ].flatMap(query);

      const activate = (index: number) =>
        [dots, labels, contents].forEach((group) => {
          group.forEach((el, i) => {
            el.setAttribute("data-active", String(i === index));
          });
        });

      const tl = gsap.timeline();

      tl.fromTo(
        `[data-anim='${INDICATOR_IDENTIFIER}']`,
        { opacity: 0 },
        { opacity: 1, duration: 2.5 }
      )
        // Absolute positions: phase i starts at i * PHASE_DURATION,
        // in parallel with the indicator fade-in
        .call(activate, [0], 0)
        .call(activate, [1], PHASE_DURATION_IN_SECONDS)
        .call(activate, [2], PHASE_DURATION_IN_SECONDS * 2);

      // 🛠️ DEV TOOLS
      // Killed automatically by useGSAP's context on unmount
      if (process.env.NODE_ENV === "development") {
        GSDevTools.create({ animation: tl });
      }
    },
    { scope }
  );

  return { scope };
}

export const INDICATOR_IDENTIFIER = "indicator";
export const INDICATOR_LABEL_IDENTIFIER = "indicator-label";
export const INDICATOR_DOT_IDENTIFIER = "indicator-dot";
export const INDICATOR_LABELS = ["Mobile", "Web", "Automatisation"];

// CONTENTS
export const MOBILES_IDENTIFIER = "mobiles";
export const WEB_VIEWS_IDENTIFIER = "web-views";
export const AUTOMATION_IDENTIFIER = "automation";

export const PHASE_CONTENT_CLASSES = [
  "hidden data-[active=true]:block",
  "scale-95 opacity-0",
  "data-[active=true]:scale-100 data-[active=true]:opacity-100",
  "transition-[display,opacity,scale] transition-discrete duration-500 ease-out",
];

// 🎨 =============================
const ORANGE_YELLOW =
  "color-mix(in oklch, var(--primary), var(--primary-lighter) 50%)";
const ORANGE_RED = "var(--orange-red)";
const ORANGE = `color-mix(in oklch, ${ORANGE_YELLOW}, ${ORANGE_RED})`;

const tint = (color: string) => `color-mix(in oklch, ${color} 12%, white)`;

export const PALETTES = [
  [ORANGE_YELLOW, tint(ORANGE_YELLOW)],
  [ORANGE, tint(ORANGE)],
  [ORANGE_RED, tint(ORANGE_RED)],
];
