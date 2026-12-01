import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { EASE } from "@/lib/motion";

interface CountUpProps {
  value: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

/** Counts from 0 to `value` once scrolled into view. */
export function CountUp({
  value,
  className,
  prefix = "",
  suffix = "",
  duration = 1.2,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const text = useTransform(
    motionValue,
    (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`,
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, { duration, ease: EASE });
    return () => controls.stop();
  }, [inView, value, reduce, duration, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
