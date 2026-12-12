"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

// Excalidraw-style pan & zoom state for one diagram image (markup: DiagramStage in NotesPage).
// - Trackpad two-finger scroll / mouse wheel: pan
// - Ctrl/⌘ + wheel, trackpad pinch (Chrome/Firefox send it as ctrl+wheel, Safari as
//   gesture events): zoom around the pointer
// - Drag (mouse or one finger): pan; two-finger pinch on touch screens: zoom
// - Keys: + / - zoom, 0 fit to screen (left alone when ⌘/Ctrl/Alt is held: browser zoom)

// Zoom-out floor; a diagram too large to fit at this scale may go down to its fit scale.
const MIN_SCALE = 0.05;
const MAX_SCALE = 8;
const FIT_PADDING = 24;
// One mouse-wheel notch is ~100px of deltaY; cap each event so a notch is one step.
const MAX_WHEEL_STEP = 1.2;

interface View {
  x: number;
  y: number;
  scale: number;
}

// Safari's non-standard trackpad pinch event.
interface GestureEvent extends UIEvent {
  scale: number;
  clientX: number;
  clientY: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function useDiagramPanZoom(src: string) {
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [view, setView] = useState<View | null>(null);
  // Once the reader has panned or zoomed, a resize (e.g. the mobile URL bar
  // collapsing) keeps their view instead of snapping back to fit.
  const adjusted = useRef(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ distance: number } | null>(null);
  // Scale at which the whole diagram fits the stage, set by fit().
  const fitScale = useRef(1);

  const pan = useCallback((dx: number, dy: number) => {
    adjusted.current = true;
    setView((current) => (current ? { ...current, x: current.x + dx, y: current.y + dy } : current));
  }, []);

  // Scale by `factor`, keeping the stage point (px, py) still.
  const zoomAt = useCallback((factor: number, px: number, py: number) => {
    adjusted.current = true;
    setView((current) => {
      if (!current) return current;
      const scale = clamp(current.scale * factor, Math.min(MIN_SCALE, fitScale.current), MAX_SCALE);
      const ratio = scale / current.scale;
      return { scale, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio };
    });
  }, []);

  const zoomAtCenter = useCallback(
    (factor: number) => {
      const stage = stageRef.current;
      if (stage) zoomAt(factor, stage.clientWidth / 2, stage.clientHeight / 2);
    },
    [zoomAt],
  );

  const fit = useCallback(() => {
    const stage = stageRef.current;
    const image = imageRef.current;
    if (!stage || !image || !image.naturalWidth) return;
    adjusted.current = false;
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    // Not clamped to MIN_SCALE: a wide diagram on a phone (AISystemDesign is
    // 12151px) needs about 3% to fit, and anything larger crops it on open.
    const scale = Math.min(
      (stage.clientWidth - FIT_PADDING * 2) / width,
      (stage.clientHeight - FIT_PADDING * 2) / height,
      1,
    );
    fitScale.current = scale;
    setView({ scale, x: (stage.clientWidth - width * scale) / 2, y: (stage.clientHeight - height * scale) / 2 });
  }, []);

  // Wheel and gesture listeners must be non-passive to stop the browser's own page zoom.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const local = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      return [clientX - rect.left, clientY - rect.top] as const;
    };
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1;
      if (event.ctrlKey || event.metaKey) {
        const factor = clamp(Math.exp(-event.deltaY * unit * 0.01), 1 / MAX_WHEEL_STEP, MAX_WHEEL_STEP);
        zoomAt(factor, ...local(event.clientX, event.clientY));
      } else {
        pan(-event.deltaX * unit, -event.deltaY * unit);
      }
    };
    let gestureScale = 1;
    const onGestureStart = (event: Event) => {
      event.preventDefault();
      gestureScale = 1;
    };
    const onGestureChange = (event: Event) => {
      event.preventDefault();
      const gesture = event as GestureEvent;
      zoomAt(gesture.scale / gestureScale, ...local(gesture.clientX, gesture.clientY));
      gestureScale = gesture.scale;
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("gesturestart", onGestureStart, { passive: false });
    stage.addEventListener("gesturechange", onGestureChange, { passive: false });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("gesturestart", onGestureStart);
      stage.removeEventListener("gesturechange", onGestureChange);
    };
  }, [zoomAt, pan]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "+" || event.key === "=") zoomAtCenter(1.25);
      else if (event.key === "-") zoomAtCenter(0.8);
      else if (event.key === "0") fit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomAtCenter, fit]);

  // A cached image can finish loading before onLoad is attached.
  useEffect(() => {
    if (imageRef.current?.complete) fit();
  }, [src, fit]);

  useEffect(() => {
    const onResize = () => {
      if (!adjusted.current) fit();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [fit]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    pinch.current = null;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, next);

    if (pointers.current.size === 1) {
      pan(next.x - previous.x, next.y - previous.y);
      return;
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const rect = event.currentTarget.getBoundingClientRect();
      if (pinch.current && pinch.current.distance > 0) {
        zoomAt(distance / pinch.current.distance, (a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top);
      }
      pinch.current = { distance };
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    pinch.current = null;
  };

  return {
    stageRef,
    imageRef,
    transform: view ? `translate(${view.x}px, ${view.y}px) scale(${view.scale})` : undefined,
    zoomPercent: Math.round((view?.scale ?? 1) * 100),
    onImageLoad: fit,
    pointerHandlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    zoomIn: () => zoomAtCenter(1.25),
    zoomOut: () => zoomAtCenter(0.8),
    fit,
  };
}
