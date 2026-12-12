// Full-screen diagram viewer, shared by 系統設計筆記 and Side Projects
// (design-src/artboards/NotesViewer.dc.html, SideProjectsViewer*.dc.html):
// title bar with 關閉, grey stage, zoom toolbar bottom-left.

import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface ViewerDiagram {
  id: string;
  title: string;
  file: string;
  /** Full SVG for the viewer, or undefined while it has not been added to public/diagrams. */
  src?: string;
}

export interface DiagramStageProps {
  src: string;
  alt: string;
  stageRef: Ref<HTMLDivElement>;
  imageRef: Ref<HTMLImageElement>;
  /** CSS transform placing the image; undefined until it has been fitted. */
  transform?: string;
  pointerHandlers: Pick<
    HTMLAttributes<HTMLDivElement>,
    "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel"
  >;
  onImageLoad: () => void;
  zoomPercent: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
}

// Pan & zoom surface plus the zoom toolbar (− / percent = fit / +), bottom-left.
// Drag, wheel and pinch are code-only; state and gestures live in useDiagramPanZoom.
export function DiagramStage({
  src,
  alt,
  stageRef,
  imageRef,
  transform,
  pointerHandlers,
  onImageLoad,
  zoomPercent,
  onZoomIn,
  onZoomOut,
  onFit,
}: DiagramStageProps) {
  return (
    <>
      <div ref={stageRef} className="diagram-panzoom" {...pointerHandlers}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          className="diagram-panzoom__image"
          src={src}
          alt={alt}
          draggable={false}
          onLoad={onImageLoad}
          style={transform ? { transform } : { visibility: "hidden" }}
        />
      </div>
      <div className="zoom-controls" role="toolbar" aria-label="縮放">
        <button type="button" className="zoom-controls__button" onClick={onZoomOut} aria-label="縮小">
          −
        </button>
        <button
          type="button"
          className="zoom-controls__button zoom-controls__value"
          onClick={onFit}
          title="符合畫面（0）"
        >
          {zoomPercent}%
        </button>
        <button type="button" className="zoom-controls__button" onClick={onZoomIn} aria-label="放大">
          +
        </button>
      </div>
    </>
  );
}

export interface DiagramViewerProps {
  diagram: ViewerDiagram;
  onClose: () => void;
  /** Draws the diagram (pan & zoom lives in the app layer). */
  renderDiagram: (diagram: ViewerDiagram & { src: string }) => ReactNode;
}

// The image alt stays the diagram title (the Notes artboard's 「Kafka 架構筆記」
// uses the old page name).
export default function DiagramViewer({ diagram, onClose, renderDiagram }: DiagramViewerProps) {
  return (
    <div className="diagram-viewer" role="dialog" aria-modal="true" aria-label={diagram.title}>
      <div className="diagram-viewer__bar">
        <h2 className="diagram-viewer__title">{diagram.title}</h2>
        <button type="button" className="diagram-viewer__close" onClick={onClose} autoFocus>
          關閉
        </button>
      </div>
      <div className="diagram-viewer__stage">
        {diagram.src ? (
          renderDiagram({ ...diagram, src: diagram.src })
        ) : (
          <p className="diagram-viewer__empty">圖檔尚未上傳：{diagram.file}</p>
        )}
      </div>
    </div>
  );
}
