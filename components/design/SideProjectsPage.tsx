// Side Projects (design-src/artboards/SideProjects.dc.html): project cards with a
// screenshot and Demo / 架構圖 buttons; 架構圖 opens the diagram viewer over the
// page (SideProjectsViewer*.dc.html).

import { ArrowUpRightIcon, DiagramIcon, TerminalLargeIcon } from "./Icons";
import DiagramViewer, { type DiagramViewerProps, type ViewerDiagram } from "./DiagramViewer";
import { Copyright, PageFrame, SiteNav } from "./SiteChrome";

export interface SideProjectCard {
  title: string;
  description: string;
  demoUrl: string;
  /** Host shown under the description, e.g. course-demo.shunikit.com. */
  demoHost: string;
  /** Screenshot URL, or undefined while it has not been added to public/. */
  screenshotSrc?: string;
  screenshotAlt: string;
  /** The architecture diagram 架構圖 opens; no button when unset. */
  diagram?: ViewerDiagram;
}

export interface SideProjectsPageProps {
  intro: string;
  projects: SideProjectCard[];
  copyright: string;
  /** The diagram open in the viewer, if any. */
  openDiagram?: ViewerDiagram;
  onOpenDiagram: (id: string) => void;
  onCloseDiagram: () => void;
  renderDiagram: DiagramViewerProps["renderDiagram"];
}

export default function SideProjectsPage({
  intro,
  projects,
  copyright,
  openDiagram,
  onOpenDiagram,
  onCloseDiagram,
  renderDiagram,
}: SideProjectsPageProps) {
  return (
    <PageFrame>
      <SiteNav current="side-projects" />

      <header className="sp-header">
        <div className="sp-header__icon">
          <TerminalLargeIcon />
        </div>
        <h1 className="page-title">Side Projects</h1>
      </header>
      <p className="sp-header__intro">{intro}</p>

      <section className="sp-section">
        <div className="sp-grid">
          {projects.map((project) => {
            const diagram = project.diagram;
            return (
              <article key={project.title} className="sp-card">
                <a className="sp-card__shot-link" href={project.demoUrl} target="_blank" rel="noopener">
                  {project.screenshotSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="sp-card__shot"
                      src={project.screenshotSrc}
                      alt={project.screenshotAlt}
                      loading="lazy"
                    />
                  ) : (
                    <div className="sp-card__shot" role="img" aria-label={project.screenshotAlt} />
                  )}
                </a>
                <div className="sp-card__body">
                  <h2 className="sp-card__title">{project.title}</h2>
                  <p className="sp-card__desc">{project.description}</p>
                  <p className="sp-card__host">{project.demoHost}</p>
                  <div className="sp-card__actions">
                    <a className="sp-card__button" href={project.demoUrl} target="_blank" rel="noopener">
                      <ArrowUpRightIcon size={16} width={1.8} />
                      Demo
                    </a>
                    {diagram && (
                      <button
                        type="button"
                        className="sp-card__button"
                        aria-label={`架構圖：${diagram.title}`}
                        onClick={() => onOpenDiagram(diagram.id)}
                      >
                        <DiagramIcon size={16} />
                        架構圖
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Copyright text={copyright} />

      {openDiagram && (
        <DiagramViewer diagram={openDiagram} onClose={onCloseDiagram} renderDiagram={renderDiagram} />
      )}
    </PageFrame>
  );
}
