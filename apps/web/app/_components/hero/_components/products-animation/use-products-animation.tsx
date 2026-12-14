/** biome-ignore-all lint/complexity/noForEach: <explanation> */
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
      const tl = gsap.timeline();

      const activate = (index: number) =>
        [dots, labels].forEach((group) => {
          group.forEach((el, i) => {
            el.setAttribute("data-active", String(i === index));
          });
        });

      tl.call(activate, [0])
        .call(activate, [1], `+=${PHASE_DURATION_IN_SECONDS}`)
        .call(activate, [2], `+=${PHASE_DURATION_IN_SECONDS}`)
        .call(activate, [3], `+=${PHASE_DURATION_IN_SECONDS}`);

      // ==========================================================

      const labels = gsap.utils.toArray<HTMLDivElement>(
        `[data-anim='${INDICATOR_LABEL_IDENTIFIER}']`,
        scope.current
      );

      const dots = gsap.utils.toArray<HTMLDivElement>(
        `[data-anim='${INDICATOR_DOT_IDENTIFIER}']`,
        scope.current
      );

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

export const INDICATOR_LABEL_IDENTIFIER = "indicator-label";
export const INDICATOR_DOT_IDENTIFIER = "indicator-dot";
