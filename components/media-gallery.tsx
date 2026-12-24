"use client";
/* eslint-disable @next/next/no-img-element -- Native lazy images keep local documentation simple. */
import { useEffect, useRef, useState } from "react";
import type { PortfolioMedia } from "@/lib/editorial-content";
import { mediaSource } from "@/lib/media";
import { Icon } from "./icons";

type Layout = "grid" | "collage" | "single" | "phones";

const FULL = "(max-width: 1100px) 92vw, 1012px";
// Wider than the frame itself: 4:3 frames crop wide photos, which are then drawn larger.
const HALF = "(max-width: 640px) 130vw, (max-width: 1100px) 65vw, 700px";
const PHONE = "(max-width: 900px) 46vw, 320px";

/** Display width of a frame, matching the .gallery grids in globals.css. */
function frameSizes(layout: Layout, count: number, index: number) {
  if (layout === "phones") return PHONE;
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

  return (
    <div className="gallery" data-layout={layout} data-count={shown.length}>
      {shown.map((item, index) => (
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
      ))}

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
            {label}
            {items.length > 1 && selected !== null
              ? ` · ${selected + 1} / ${items.length}`
              : ""}
          </span>
          <button autoFocus onClick={close} aria-label="Close image viewer">
            <Icon name="close" />
          </button>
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
            <button
              onClick={() =>
                setSelected((selected - 1 + items.length) % items.length)
              }
            >
              Previous image
            </button>
            <button onClick={() => setSelected((selected + 1) % items.length)}>
              Next image
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
