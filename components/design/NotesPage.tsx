// 系統設計筆記 (design-src/artboards/Notes.dc.html): diagram card groups, and the
// viewer (DiagramViewer) over them.

import type { Tone } from "@/lib/content";
import DiagramViewer, { type DiagramViewerProps, type ViewerDiagram } from "./DiagramViewer";
import { ArrowUpRightIcon, DiagramLargeIcon } from "./Icons";
import { Copyright, PageFrame, SiteNav, Tag } from "./SiteChrome";

export interface DiagramCard extends ViewerDiagram {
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
  renderDiagram: DiagramViewerProps["renderDiagram"];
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

      {openDiagram && <DiagramViewer diagram={openDiagram} onClose={onClose} renderDiagram={renderDiagram} />}
    </PageFrame>
  );
}
