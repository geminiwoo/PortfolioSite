// Side Projects (design-src/artboards/SideProjects.dc.html): project cards with a
// screenshot and Demo / GitHub / 架構圖 buttons.

import Link from "next/link";
import { ArrowUpRightIcon, DiagramIcon, GithubIcon, TerminalLargeIcon } from "./Icons";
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
  /** The GitHub button only renders when set. */
  githubUrl?: string;
  /** Where 架構圖 goes (the diagram in the /notes viewer); no button when unset. */
  diagramHref?: string;
}

export interface SideProjectsPageProps {
  intro: string;
  projects: SideProjectCard[];
  copyright: string;
}

export default function SideProjectsPage({ intro, projects, copyright }: SideProjectsPageProps) {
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
          {projects.map((project) => (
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
                  {project.githubUrl && (
                    <a className="sp-card__button" href={project.githubUrl} target="_blank" rel="noopener">
                      <GithubIcon />
                      GitHub
                    </a>
                  )}
                  {project.diagramHref && (
                    <Link className="sp-card__button" href={project.diagramHref}>
                      <DiagramIcon size={16} />
                      架構圖
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Copyright text={copyright} />
    </PageFrame>
  );
}
