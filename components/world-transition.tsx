"use client";
/* eslint-disable @next/next/no-img-element -- Shared pixel landscape used for seamless camera-zoom page transitions. */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionPhase = "idle" | "entering" | "leaving";
type CameraDir = "in" | "out" | "clouds";

type CameraTarget = {
  origin: string;
  dir: CameraDir;
};

type WorldTransitionContextValue = {
  navigate: (href: string) => void;
};

const WorldTransitionContext = createContext<WorldTransitionContextValue | null>(null);

function resolveCamera(href: string): CameraTarget {
  const clean = href.split("#")[0].split("?")[0] || "/";
  if (clean === "/") {
    // Pull back out from the village/clouds to the full valley panorama
    return { origin: "50% 48%", dir: "out" };
  }
  if (clean.startsWith("/experience")) {
    // Fly smoothly into the wooden village hut on the left rice terrace
    return { origin: "24% 74%", dir: "in" };
  }
  if (clean.startsWith("/projects")) {
    // Rise smoothly toward the sunlit highland clouds & right terrace workshop
    return { origin: "65% 52%", dir: "clouds" };
  }
  return { origin: "50% 50%", dir: "in" };
}

export function WorldTransitionProvider({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [camera, setCamera] = useState<CameraTarget>(() => resolveCamera("/"));

  const timers = useRef<number[]>([]);
  const pendingPath = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }, []);

  const finishLeaving = useCallback(() => {
    setPhase("leaving");
    const t = window.setTimeout(() => {
      setPhase("idle");
      pendingPath.current = null;
    }, 420);
    timers.current.push(t);
  }, []);

  useEffect(() => {
    if (phase === "entering" && pendingPath.current !== null) {
      const targetClean = pendingPath.current.split("#")[0].split("?")[0] || "/";
      if (pathname === targetClean) {
        clearTimers();
        const t = window.setTimeout(() => {
          finishLeaving();
        }, 50);
        timers.current.push(t);
      }
    }
  }, [pathname, phase, clearTimers, finishLeaving]);

  useEffect(() => clearTimers, [clearTimers]);

  const navigate = useCallback(
    (href: string) => {
      const targetClean = href.split("#")[0].split("?")[0] || "/";
      if (targetClean === pathname && !href.includes("#")) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(href);
        return;
      }

      clearTimers();
      pendingPath.current = href;
      setCamera(resolveCamera(href));
      setPhase("entering");

      // Swap route smoothly at the peak of the camera zoom / cloud glide
      const pushTimer = window.setTimeout(() => {
        router.push(href);
      }, 290);
      timers.current.push(pushTimer);

      // Safety fallback if navigation takes longer
      const safetyTimer = window.setTimeout(() => {
        finishLeaving();
      }, 820);
      timers.current.push(safetyTimer);
    },
    [pathname, router, clearTimers, finishLeaving],
  );

  return (
    <WorldTransitionContext.Provider value={{ navigate }}>
      {header}
      <div className="world-stage" data-phase={phase} data-dir={camera.dir}>
        {children}
      </div>

      {/* Pure visual camera-zoom & cloud-glide veil — zero boxes, zero text */}
      <div
        className="world-transition"
        data-phase={phase}
        data-dir={camera.dir}
        aria-hidden="true"
        role="presentation"
      >
        <div
          className="wt-camera"
          style={{ transformOrigin: camera.origin }}
        >
          <img src="/scene/landscape.webp" alt="" className="wt-scene" />
        </div>
        <div className="wt-clouds">
          <span className="wt-cloud-bank wt-cloud-left" />
          <span className="wt-cloud-bank wt-cloud-right" />
        </div>
        <div className="wt-sunwash" />
      </div>
    </WorldTransitionContext.Provider>
  );
}

export function useWorldTransition() {
  return useContext(WorldTransitionContext);
}
