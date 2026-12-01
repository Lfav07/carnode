import { useCallback } from "react";
import type { PointerEvent } from "react";

/**
 * Tracks the pointer inside an element and exposes it as the per-element CSS
 * variables `--mouse-x` / `--mouse-y`, consumed by `.hover-glow::before`.
 */
export function useSpotlight() {
  const onPointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  return { onPointerMove };
}
