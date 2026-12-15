"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";

// Motion components are created once, here, never during render.
const TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
};

const defaultVariants: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
  hidden: { y: -20, opacity: 0, filter: "blur(10px)" },
};

export interface TimelineContentProps {
  /** Element to render. */
  as?: keyof typeof TAGS;
  /** Position in the reveal sequence; passed to the variants as `custom`. */
  animationNum: number;
  /** The container whose entry into view starts the reveal. */
  timelineRef: RefObject<HTMLElement | null>;
  customVariants?: Variants;
  /** Reveal only the first time the container scrolls into view. */
  once?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Reveals its content, staggered by `animationNum`, when `timelineRef` scrolls into view. */
export function TimelineContent({
  as = "div",
  animationNum,
  timelineRef,
  customVariants = defaultVariants,
  once = true,
  className,
  children,
}: TimelineContentProps) {
  const self = useRef<HTMLDivElement>(null);
  // Starts once the container is in view AND this element is on screen, so items far down a
  // stacked (mobile) layout reveal when the reader reaches them instead of all at once off-screen.
  const containerInView = useInView(timelineRef, { once, amount: 0.15 });
  const selfInView = useInView(self, { once, amount: 0.2 });
  const inView = containerInView && selfInView;
  const reduced = useReducedMotion();
  const Tag = TAGS[as] as typeof motion.div;

  return (
    <Tag
      ref={self}
      className={className}
      custom={animationNum}
      variants={customVariants}
      initial={reduced ? false : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
    >
      {children}
    </Tag>
  );
}

export default TimelineContent;
