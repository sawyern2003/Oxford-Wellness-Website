import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { clampSplit, comparisonEndpoint, splitFromPointer, viewTransform } from "./comparisonMath";
import { ZoomIcon } from "./peelArt";
import "./WatercolourComparison.css";

export type WatercolourComparisonProps = {
  original: string;
  marks?: string;
  overlay: string;
  /** Optional layer shown to the right of the split, used by filler dissolving. */
  startOverlay?: string;
  description: string;
  treatment: string;
  labels?: readonly [string, string];
  disclaimer?: string;
  initial?: number;
  focus?: readonly [number, number];
  handleY?: number;
  closeUpHandleY?: number;
  zoomScale?: number;
  maskClassName?: string;
};

const DEFAULT_DISCLAIMER =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

type DragState = {
  id: number;
  x: number;
  y: number;
  active: boolean;
  offset: number;
};

export function WatercolourComparison({
  original,
  marks,
  overlay,
  startOverlay,
  description,
  treatment,
  labels = ["Blemishes & marks", "More even tone"],
  disclaimer = DEFAULT_DISCLAIMER,
  initial = 15,
  focus = [55, 48.5],
  handleY = 65,
  closeUpHandleY = 90,
  zoomScale = 1.95,
  maskClassName = "",
}: WatercolourComparisonProps) {
  const [split, setSplit] = useState(() => clampSplit(initial));
  const [zoomed, setZoomed] = useState(false);
  const drag = useRef<DragState | null>(null);
  const captionId = useId();
  const handle = zoomed ? closeUpHandleY : handleY;
  const endpoint = comparisonEndpoint(split);

  const setValue = (value: number) => {
    setSplit(Math.round(clampSplit(value) * 100) / 100);
  };

  const applyPointer = (event: PointerEvent<HTMLDivElement>, force = false) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    if (!state.active) {
      const dx = Math.abs(event.clientX - state.x);
      const dy = Math.abs(event.clientY - state.y);
      if (!force && Math.max(dx, dy) < 5) return;
      if (dy > dx && dy >= 5) {
        drag.current = null;
        return;
      }
      state.active = true;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    setValue(splitFromPointer(event.clientX, rect, state.offset));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const grip = stage.querySelector(".wc-grip")?.getBoundingClientRect();
    const onGrip = Boolean(
      grip &&
        Math.abs(event.clientX - grip.left - grip.width / 2) < 22 &&
        Math.abs(event.clientY - rect.top - (rect.height * handle) / 100) < 22,
    );
    const offset = onGrip
      ? event.clientX - rect.left - Math.min(rect.width - 22, Math.max(22, (split * rect.width) / 100))
      : 0;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      active: event.pointerType !== "touch",
      offset,
    };
    stage.setPointerCapture(event.pointerId);
    if (drag.current.active && !onGrip) applyPointer(event);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 10,
      PageDown: -10,
      Home: -100,
      End: 100,
    };
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setValue(event.key === "Home" ? 0 : 100);
      return;
    }
    const delta = step[event.key];
    if (!delta) return;
    event.preventDefault();
    setValue(split + delta);
  };

  const style = {
    "--split": `${split}%`,
    "--hy": `${handle}%`,
    "--view": viewTransform(zoomed, focus, zoomScale),
  } as CSSProperties;

  return (
    <figure
      className={`wc-compare ${maskClassName}`.trim()}
      style={style}
      aria-label={`${treatment} illustrative comparison`}
    >
      <div className="wc-head">
        <span className="wc-hint">
          <svg className="wc-hint-arrows" viewBox="0 0 28 12" aria-hidden="true">
            <path d="M10 2 4 6l6 4M18 2l6 4-6 4" />
          </svg>
          Drag to compare
        </span>
        <button
          type="button"
          className="wc-zoom"
          aria-pressed={zoomed}
          aria-label={zoomed ? "Show the full portrait" : "Show a close-up of the portrait"}
          onClick={() => setZoomed((value) => !value)}
        >
          <ZoomIcon zoomed={zoomed} />
          {zoomed ? "Full portrait" : "Close-up"}
        </button>
      </div>

      <div
        className="wc-stage"
        onPointerDown={onPointerDown}
        onPointerMove={(event) => applyPointer(event)}
        onPointerUp={(event) => {
          applyPointer(event, true);
          if (drag.current?.id === event.pointerId) drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <div className="wc-art">
          <img src={original} alt={description} draggable={false} />
          {marks ? <img className="marks" src={marks} alt="" draggable={false} /> : null}
          {startOverlay ? (
            <div className="wc-start">
              <img src={startOverlay} alt="" draggable={false} />
            </div>
          ) : null}
          <div className="wc-reveal">
            <img src={overlay} alt="" draggable={false} />
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={0.01}
          value={split}
          aria-label={`${treatment} comparison. Move right to reveal ${labels[1]}, left to restore ${labels[0]}.`}
          aria-describedby={captionId}
          aria-valuetext={`${Math.round(split)}% ${labels[1]}, ${100 - Math.round(split)}% ${labels[0]}`}
          onChange={(event) => setValue(Number(event.target.value))}
          onKeyDown={onKeyDown}
        />
        <div className="wc-rule" aria-hidden="true" />
        <span className="wc-grip" aria-hidden="true">
          <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M15.5 14l-5 5 5 5m7-10 5 5-5 5" />
          </svg>
        </span>
      </div>

      <div className="wc-ends" role="group" aria-label="Choose a portrait view">
        <button
          type="button"
          aria-pressed={endpoint === "start"}
          onClick={() => setValue(0)}
        >
          {labels[0]}
        </button>
        <button
          type="button"
          aria-pressed={endpoint === "end"}
          onClick={() => setValue(100)}
        >
          {labels[1]}
        </button>
      </div>
      <p id={captionId} className="wc-note">{disclaimer}</p>
    </figure>
  );
}

export function WatercolourPortrait({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="wc-static">
      <img src={src} alt={alt} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
