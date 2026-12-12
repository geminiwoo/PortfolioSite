// 工作專案與成效 (design-src/artboards/Experience.dc.html): one grid of project
// cards, each with 專案內容, a 成效 box and tech tags.

import type { Project } from "@/lib/content";
import { BriefcaseFilledIcon } from "./Icons";
import { Copyright, PageFrame, SiteNav, Tag } from "./SiteChrome";

export interface ExperiencePageProps {
  projects: Project[];
  copyright: string;
}

export default function ExperiencePage({ projects, copyright }: ExperiencePageProps) {
  return (
    <PageFrame>
      <SiteNav current="experience" />

      <header className="exp-header">
        <div className="exp-header__icon">
          <BriefcaseFilledIcon />
        </div>
        <h1 className="page-title">工作專案與成效</h1>
      </header>

      <section className="exp-section">
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card__head">
                <p className="project-card__company">{project.company}</p>
                <h2 className="project-card__title">{project.title}</h2>
              </div>
              <div className="project-card__content">
                <h3 className="project-card__label">專案內容</h3>
                <p className="project-card__desc">{project.description}</p>
              </div>
              <div className="project-card__outcome">
                <h3 className="project-card__label">成效</h3>
                <p className="project-card__headline">{project.outcome.headline}</p>
                <p className="project-card__outcome-body">{project.outcome.body}</p>
              </div>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <Tag key={tag.label} label={tag.label} tone={tag.tone} size="sm" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Copyright text={copyright} />
    </PageFrame>
  );
}
