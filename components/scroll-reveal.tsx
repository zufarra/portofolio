"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Organic sprouting scroll reveal using Web Animations API + IntersectionObserver.
 * Content remains 100% visible without JS and respects prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || !("animate" in el)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let played = false;
    let animation: Animation | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || played) return;
        played = true;
        observer.disconnect();
        if (motion.matches) return;
        animation = el.animate(
          [
            { opacity: 0.12, transform: "translateY(22px) scale(0.985)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ],
          {
            duration: 520,
            delay: Math.min(delay, 320),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
        void animation.finished.then(() => animation?.cancel()).catch(() => {});
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
