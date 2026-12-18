"use client";

import { ArrowRight } from "lucide-react";
import type { TargetAndTransition, Variants } from "motion/react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import type { ButtonHTMLAttributes, RefObject } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motionTokens } from "../lib/motion-tokens";
import styles from "./action-button.module.css";

export interface ActionButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "onClick" | "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart"
  > {
  label: string;
  onAction: () => void | Promise<void>;
  onActionError?: (error: unknown) => void;
  pendingLabel?: string;
  resetAfterMs?: number;
  successLabel?: string;
}

const pressVariants: Variants = {
  pressed: (button: RefObject<HTMLButtonElement | null>) => ({
    scale: (button.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97,
    transition: {
      duration: motionTokens.duration.instant,
      ease: [...motionTokens.ease.standard],
    },
  }),
};
const rest: TargetAndTransition = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
};
const labelIn = {
  duration: motionTokens.duration.fast,
  ease: [...motionTokens.ease.enter],
} as const;
const labelOut: TargetAndTransition = {
  opacity: 0,
  transition: {
    duration: motionTokens.duration.instant,
    ease: [...motionTokens.ease.standard],
  },
};
const iconIn: TargetAndTransition = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${motionTokens.blur.subtle}px)`,
};
const iconOut: TargetAndTransition = {
  ...iconIn,
  transition: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.standard],
  },
};
/** The arrow leaves in the direction of the action and returns from behind once the button resets. */
const arrowIn: TargetAndTransition = {
  opacity: 0,
  x: -6,
  filter: `blur(${motionTokens.blur.subtle}px)`,
};
const arrowOut: TargetAndTransition = {
  opacity: 0,
  x: 8,
  filter: `blur(${motionTokens.blur.subtle}px)`,
  transition: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.standard],
  },
};
const iconRest: TargetAndTransition = { ...rest, x: 0 };
const fadeIn: TargetAndTransition = { ...rest, opacity: 0 };
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};
/** Scale rides the spring; opacity and blur tween so blur never overshoots below zero. */
const iconEnter = {
  ...motionTokens.spring.snappy,
  opacity: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.enter],
  },
  filter: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.enter],
  },
} as const;

type ActionState = "idle" | "pending" | "success";

/** The arrow has its own enter/exit path; the spinner and check share the icon one. */
const iconMotion = {
  reduced: { initial: fadeIn, exit: fadeOut },
  arrow: { initial: arrowIn, exit: arrowOut },
  icon: { initial: iconIn, exit: iconOut },
};

function getIconMotion(reduced: boolean, arrow: boolean) {
  if (reduced) return iconMotion.reduced;
  return arrow ? iconMotion.arrow : iconMotion.icon;
}

function StateIcon({
  state,
  reduced,
}: {
  state: ActionState;
  reduced: boolean;
}) {
  if (state === "pending") return <span className={styles.spinner} />;
  if (state === "success") return <DrawnCheck reduced={reduced} />;
  return <ArrowRight className={styles.arrow} height={17} width={17} />;
}

/** Springs the wrapper to the natural width of its content when the text changes, so new text never snaps the layout.
 *  Other resizes (a late web font, a parent reflow) jump straight to the new width, so nothing wobbles on first paint. */
function useMorphWidth(
  content: RefObject<HTMLElement | null>,
  key: string,
  reduced: boolean
) {
  const width = useMotionValue<number | "auto">("auto");
  const lastKey = useRef(key),
    armedUntil = useRef(0);
  useLayoutEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    armedUntil.current = performance.now() + 700;
  }, [key]);
  useEffect(() => {
    const node = content.current,
      slot = node?.parentElement;
    if (!(node && slot) || typeof ResizeObserver === "undefined") return;
    let measured = false;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const next = entry.contentRect.width;
      if (
        !(next && measured) ||
        reduced ||
        performance.now() > armedUntil.current
      ) {
        measured = next > 0;
        width.jump(next || "auto");
        delete slot.dataset.morphing;
        return;
      }
      slot.dataset.morphing = "";
      animate(width, next, {
        ...motionTokens.spring.morph,
        onComplete: () => {
          delete slot.dataset.morphing;
        },
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [content, reduced, width]);
  return width;
}

/** The success tick draws itself from its short stroke, the way a hand would write it. */
function DrawnCheck({ reduced }: { reduced: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.statusIcon}
      fill="none"
      height={17}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={17}
    >
      <motion.path
        animate={{ pathLength: 1, opacity: 1 }}
        d="M4 12l5 5L20 6"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        transition={{
          pathLength: {
            duration: motionTokens.duration.standard,
            ease: [...motionTokens.ease.enter],
            delay: 0.05,
          },
          opacity: { duration: 0.05, delay: 0.05 },
        }}
      />
    </svg>
  );
}

/** Swaps one label for the next with a single crossfade: the old text fades out fast, the new one fades in, and the width follows without overshoot. */
function SwapText({ text, reduced }: { text: string; reduced: boolean }) {
  const sizerRef = useRef<HTMLSpanElement>(null);
  const width = useMorphWidth(sizerRef, text, reduced);
  return (
    <motion.span aria-hidden="true" className={styles.morph} style={{ width }}>
      <span className={styles.sizer} ref={sizerRef}>
        {text}
      </span>
      <AnimatePresence initial={false}>
        <motion.span
          animate={{ opacity: 1, y: 0 }}
          className={styles.label}
          exit={
            reduced ? { opacity: 0, transition: { duration: 0 } } : labelOut
          }
          initial={reduced ? false : { opacity: 0, y: 2 }}
          key={text}
          transition={labelIn}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

export function ActionButton({
  label,
  successLabel = "Saved",
  pendingLabel = "Saving",
  onAction,
  resetAfterMs = 2400,
  onActionError,
  className,
  disabled,
  ...props
}: ActionButtonProps) {
  const [state, setState] = useState<ActionState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const labels: Record<ActionState, string> = {
    idle: label,
    pending: pendingLabel,
    success: successLabel,
  };
  const text = labels[state];
  // The live region only announces changes, so it stays empty at rest.
  const announcement = state === "idle" ? "" : text;

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  async function run() {
    if (state === "pending") return;
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setState("pending");
    try {
      await onAction();
      setState("success");
      if (resetAfterMs > 0)
        resetTimer.current = setTimeout(() => setState("idle"), resetAfterMs);
    } catch (error) {
      setState("idle");
      onActionError?.(error);
    }
  }

  const pending = state === "pending";
  const { initial: iconInitial, exit: iconExit } = getIconMotion(
    reduceMotion,
    state === "idle"
  );

  // Pending stays focusable (aria-disabled instead of disabled), so a keyboard user keeps focus through the whole save.
  return (
    <motion.button
      {...props}
      aria-busy={pending}
      aria-disabled={pending ? true : props["aria-disabled"]}
      className={[styles.button, className].filter(Boolean).join(" ")}
      custom={buttonRef}
      data-state={state}
      disabled={disabled}
      onClick={run}
      ref={buttonRef}
      tabIndex={props.tabIndex ?? 0}
      transition={motionTokens.spring.snappy}
      type={props.type ?? "button"}
      variants={pressVariants}
      whileTap={reduceMotion || disabled || pending ? undefined : "pressed"}
    >
      <span aria-hidden="true" className={styles.content}>
        <SwapText reduced={reduceMotion} text={text} />
        <span className={styles.iconSlot}>
          <AnimatePresence initial={false}>
            <motion.span
              animate={iconRest}
              className={styles.phase}
              exit={iconExit}
              initial={iconInitial}
              key={state}
              transition={
                reduceMotion
                  ? { duration: motionTokens.duration.instant }
                  : iconEnter
              }
            >
              <StateIcon reduced={reduceMotion} state={state} />
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
      <span className={styles.visuallyHidden}>{label}</span>
      <span className={styles.visuallyHidden} role="status">
        {announcement}
      </span>
    </motion.button>
  );
}
