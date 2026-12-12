// 系統設計筆記 (design-src/artboards/Notes.dc.html): diagram card groups, and the
// viewer (design-src/artboards/NotesViewer.dc.html).

import type { HTMLAttributes, ReactNode, Ref } from "react";
import type { Tone } from "@/lib/content";
import { ArrowUpRightIcon, DiagramLargeIcon } from "./Icons";
import { Copyright, PageFrame, SiteNav, Tag } from "./SiteChrome";

export interface DiagramCard {
  id: string;
  title: string;
  file: string;
  /** Full SVG for the viewer, or undefined while it has not been added to public/diagrams. */
  src?: string;
  /** Small WebP for the card; falls back to the full SVG when missing. */
  thumbSrc?: string;
}

export interface NotesGroup {
  title: string;
  description: string;
  count: number;
  tone: Tone;
  diagrams: DiagramCard[];
}

export interface NotesPageProps {
  intro: string;
  groups: NotesGroup[];
  copyright: string;
  /** The diagram open in the viewer, if any. */
  openDiagram?: DiagramCard;
  onOpen: (id: string) => void;
  onClose: () => void;
  /** Draws the open diagram (pan & zoom lives in the app layer). */
  renderDiagram: (diagram: DiagramCard & { src: string }) => ReactNode;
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

export default function NotesPage({
  intro,
  groups,
  copyright,
  openDiagram,
  onOpen,
  onClose,
  renderDiagram,
}: NotesPageProps) {
  return (
    <PageFrame>
      <SiteNav current="notes" />

      <header className="notes-header">
        <div className="notes-header__icon">
          <DiagramLargeIcon />
        </div>
        <h1 className="page-title">系統設計筆記</h1>
      </header>
      <p className="notes-header__intro">{intro}</p>

      {groups.map((group) => (
        <section key={group.title} className="notes-group">
          <div className="notes-group__head">
            <h2 className="notes-group__title">{group.title}</h2>
            <p className="notes-group__desc">
              {group.description} · {group.count} 張
            </p>
          </div>
          <div className="diagram-grid">
            {group.diagrams.map((diagram) => (
              <article key={diagram.id} className="diagram-card">
                {diagram.thumbSrc ?? diagram.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="diagram-card__thumb"
                    src={diagram.thumbSrc ?? diagram.src}
                    alt={diagram.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="diagram-card__thumb diagram-card__thumb--placeholder">{diagram.file}</div>
                )}
                <div className="diagram-card__body">
                  <h3 className="diagram-card__title">{diagram.title}</h3>
                  <div className="diagram-card__foot">
                    <Tag label={group.title} tone={group.tone} size="sm" />
                    <button type="button" className="diagram-card__open" onClick={() => onOpen(diagram.id)}>
                      放大檢視
                      <ArrowUpRightIcon />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <Copyright text={copyright} />

      {openDiagram && (
        // Full-screen viewer. The image alt stays the diagram title (the design's
        // 「Kafka 架構筆記」 uses the old page name).
        <div className="diagram-viewer" role="dialog" aria-modal="true" aria-label={openDiagram.title}>
          <div className="diagram-viewer__bar">
            <h2 className="diagram-viewer__title">{openDiagram.title}</h2>
            <button type="button" className="diagram-viewer__close" onClick={onClose} autoFocus>
              關閉
            </button>
          </div>
          <div className="diagram-viewer__stage">
            {openDiagram.src ? (
              renderDiagram({ ...openDiagram, src: openDiagram.src })
            ) : (
              <p className="diagram-viewer__empty">圖檔尚未上傳：{openDiagram.file}</p>
            )}
          </div>
        </div>
      )}
    </PageFrame>
  );
}
