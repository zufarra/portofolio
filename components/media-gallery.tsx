"use client";
/* eslint-disable @next/next/no-img-element -- Native lazy images keep local documentation simple. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PortfolioMedia } from "@/lib/editorial-content";
import { mediaSource } from "@/lib/media";
import { Button } from "./button";
import { Icon } from "./icons";

type Layout = "grid" | "collage" | "single" | "phones" | "slides" | "screens";

const FULL = "(max-width: 1100px) 92vw, 1012px";
// Wider than the frame itself: 4:3 frames crop wide photos, which are then drawn larger.
const HALF = "(max-width: 640px) 130vw, (max-width: 1100px) 65vw, 700px";
const PHONE = "(max-width: 900px) 46vw, 320px";

/** Display width of a frame, matching the .gallery grids in globals.css. */
function frameSizes(layout: Layout, count: number, index: number) {
  if (layout === "phones") return PHONE;
  if (layout === "slides") return HALF;
  if (layout === "screens") return "(max-width: 860px) 88vw, 760px";
  if (layout === "single" || count === 1) return FULL;
  const leads = index === 0 && ((layout === "collage" && count === 3) || (layout === "grid" && count === 7));
  return leads || (layout === "collage" && count > 3) ? FULL : HALF;
}

function Frame({
  item,
  failed,
  onFail,
  onOpen,
  index,
  sizes,
}: {
  item: PortfolioMedia;
  failed: boolean;
  onFail: () => void;
  onOpen: (el: HTMLButtonElement) => void;
  index: number;
  sizes: string;
}) {
  const kind = item.frame === "browser" ? "browser" : item.frame === "phone" ? "phone" : "photo";
  const browser = kind === "browser";
  return (
    <figure className="frame" data-kind={kind} data-tilt={kind === "phone" ? undefined : index % 3}>
      {failed ? (
        <div className="media-unavailable" role="status">
          Image unavailable
        </div>
      ) : (
        <button
          type="button"
          className="media-trigger"
          aria-label={`Enlarge: ${item.alt}`}
          onClick={(event) => onOpen(event.currentTarget)}
        >
          {browser && (
            <span className="browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
          <img
            {...mediaSource(item, sizes)}
            alt={item.alt}
            decoding="async"
            style={item.position ? { objectPosition: item.position } : undefined}
            onError={onFail}
          />
        </button>
      )}
      {item.title && <figcaption>{item.title}</figcaption>}
    </figure>
  );
}

export function MediaGallery({
  items,
  label = "Documentation",
  thumbnailLimit,
  layout = "grid",
}: {
  items: PortfolioMedia[];
  label?: string;
  thumbnailLimit?: number;
  layout?: Layout;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const isOpen = selected !== null;

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    element?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus();
    };
  }, [isOpen]);

  if (!items.length) return null;
  const close = () => setSelected(null);
  const active = selected === null ? undefined : items[selected];
  const shown = items.slice(0, thumbnailLimit ?? items.length);
  const frames = shown.map((item, index) => (
    <Frame
      key={item.src}
      item={item}
      index={index}
      sizes={frameSizes(layout, shown.length, index)}
      failed={failed.includes(item.src)}
      onFail={() => setFailed((current) => [...current, item.src])}
      onOpen={(el) => {
        trigger.current = el;
        setSelected(index);
      }}
    />
  ));
  const sliding = layout === "slides" || layout === "screens";
  const phones = shown.every((item) => item.frame === "phone");
  // Small screenshots stay small, so they are never drawn larger than they are.
  const slideWidth = phones ? 250 : Math.min(760, ...shown.map((item) => Math.round((item.width ?? 760) / 1.25) + 32));
  const step = (element: HTMLElement) => {
    const [first, second] = element.children as unknown as HTMLElement[];
    return second ? second.offsetLeft - first.offsetLeft : element.clientWidth;
  };
  const move = (direction: 1 | -1) => {
    const element = track.current;
    if (!element) return;
    const at = element.scrollLeft / step(element);
    const index = direction > 0 ? Math.floor(at + 0.05) + 1 : Math.ceil(at - 0.05) - 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: index * step(element), behavior: still ? "instant" : "smooth" });
  };

  return (
    <div className="gallery" data-layout={layout} data-count={shown.length}>
      {sliding ? (
        <>
          <div
            ref={track}
            className="slides"
            style={layout === "screens" ? ({ "--slide": `${slideWidth}px` } as CSSProperties) : undefined}
            onScroll={(event) => {
              const element = event.currentTarget;
              const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
              setSlide(end ? shown.length - 1 : Math.round(element.scrollLeft / step(element)));
            }}
          >
            {frames}
          </div>
          {shown.length > 1 && (
            <div className="slides-nav" role="group" aria-label={`${label} slides`}>
              <button type="button" aria-label="Previous photo" disabled={slide === 0} onClick={() => move(-1)}>
                <Icon name="arrow" size={18} style={{ transform: "rotate(180deg)" }} />
              </button>
              {!(phones && layout === "screens") && (
                <span className="small" aria-live="polite">
                  {slide + 1} / {shown.length}
                </span>
              )}
              <button
                type="button"
                aria-label="Next photo"
                disabled={slide === shown.length - 1}
                onClick={() => move(1)}
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>
          )}
        </>
      ) : (
        frames
      )}

      <dialog
        ref={dialog}
        className="media-dialog"
        aria-label={label}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (items.length < 2 || selected === null) return;
          if (event.key === "ArrowRight") setSelected((selected + 1) % items.length);
          if (event.key === "ArrowLeft")
            setSelected((selected - 1 + items.length) % items.length);
        }}
      >
        <div className="viewer-toolbar">
          <span>
            {active?.title ?? label}
            {items.length > 1 && selected !== null
              ? ` · ${selected + 1} / ${items.length}`
              : ""}
          </span>
          <Button variant="secondary" autoFocus onClick={close} aria-label="Close image viewer">
            Close
          </Button>
        </div>
        {active &&
          (failed.includes(active.src) ? (
            <p>Image unavailable</p>
          ) : (
            <img
              src={active.src}
              alt={active.alt}
              onError={() => setFailed((current) => [...current, active.src])}
            />
          ))}
        {items.length > 1 && selected !== null && (
          <div className="viewer-controls">
            <Button
              variant="secondary"
              onClick={() => setSelected((selected - 1 + items.length) % items.length)}
            >
              Previous image
            </Button>
            <Button variant="secondary" onClick={() => setSelected((selected + 1) % items.length)}>
              Next image
            </Button>
          </div>
        )}
      </dialog>
    </div>
  );
}
