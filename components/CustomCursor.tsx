"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "project" | "drag";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerMq = window.matchMedia("(pointer: fine)");
    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const evaluate = () => {
      const shouldEnable = finePointerMq.matches && !reducedMotionMq.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle(
        "custom-cursor-active",
        shouldEnable,
      );
    };

    evaluate();
    finePointerMq.addEventListener("change", evaluate);
    reducedMotionMq.addEventListener("change", evaluate);

    return () => {
      finePointerMq.removeEventListener("change", evaluate);
      reducedMotionMq.removeEventListener("change", evaluate);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let rafId = 0;

    const resolveMode = (el: Element | null): CursorMode => {
      if (!el) return "default";
      if (el.closest('[data-cursor="drag"]')) return "drag";
      if (el.closest('[data-cursor="project"]')) return "project";
      if (
        el.closest(
          'a, button, input, textarea, select, [role="button"], label',
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const nextMode = resolveMode(e.target as Element | null);
      setMode((prev) => (prev === nextMode ? prev : nextMode));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    const tick = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize =
    mode === "project"
      ? "w-14 h-14"
      : mode === "drag"
        ? "w-12 h-12"
        : mode === "interactive"
          ? "w-10 h-10"
          : "w-7 h-7";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[10000] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border border-white/80 mix-blend-difference transition-[width,height,background-color,transform] duration-200 ease-out flex items-center justify-center ${ringSize} ${
          pressed ? "scale-75" : "scale-100"
        } ${mode === "interactive" ? "bg-white/15" : "bg-transparent"}`}
      >
        {mode === "project" && (
          <span className="text-[9px] font-clash-grotesk-semibold uppercase tracking-widest text-white">
            View
          </span>
        )}
        {mode === "drag" && (
          <span className="text-[9px] font-clash-grotesk-semibold uppercase tracking-widest text-white">
            Drag
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white mix-blend-difference transition-opacity duration-150 ${
          mode === "project" || mode === "drag" ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
