import { useCallback, useRef } from "react";

/* Gentle 3D tilt that follows the pointer. Skipped on touch screens and for reduced motion. */
export default function useTilt(max = 6) {
  const ref = useRef(null);
  const enabled = () =>
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    matchMedia("(hover: hover)").matches;

  const onMove = useCallback((e) => {
    const el = ref.current;
    if (!el || !enabled()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", (-py * max).toFixed(2) + "deg");
    el.style.setProperty("--ry", (px * max).toFixed(2) + "deg");
    el.style.setProperty("--mx", (px + 0.5) * 100 + "%");
    el.style.setProperty("--my", (py + 0.5) * 100 + "%");
  }, [max]);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
}
