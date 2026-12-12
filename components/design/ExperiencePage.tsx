// 工作專案與成效 (design-src/artboards/Experience.dc.html): 精選專案, What I Do, Impact.

import type { Project, ServiceIcon } from "@/lib/content";
import { BranchIcon, BriefcaseFilledIcon, CloudIcon, CubeIcon, PulseIcon } from "./Icons";
import { Copyright, PageFrame, SiteNav, Tag } from "./SiteChrome";

const SERVICE_ICONS: Record<ServiceIcon, () => React.JSX.Element> = {
  cloud: CloudIcon,
  cube: CubeIcon,
  branch: BranchIcon,
  pulse: PulseIcon,
};

export interface ExperiencePageProps {
  projects: Project[];
  services: { icon: ServiceIcon; title: string; body: string }[];
  impacts: { value: string; unit?: string; body: string }[];
  copyright: string;
}

export default function ExperiencePage({ projects, services, impacts, copyright }: ExperiencePageProps) {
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
        <h2 className="exp-section__title">精選專案</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className={`project-card__banner project-card__banner--${project.banner}`}>{project.title}</div>
              <div className="project-card__body">
                <p className="project-card__desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <Tag key={tag.label} label={tag.label} tone={tag.tone} size="sm" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="exp-section">
        <h2 className="exp-section__title">What I Do</h2>
        <div className="exp-columns">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <div key={service.title} className="service">
                <div className="service__icon">
                  <Icon />
                </div>
                <h3 className="service__title">{service.title}</h3>
                <p className="service__body">{service.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="exp-section">
        <h2 className="exp-section__title">Impact</h2>
        <div className="exp-columns">
          {impacts.map((impact) => (
            <div key={impact.value} className="impact">
              <p className="impact__value">
                {impact.value}
                {impact.unit && <span className="impact__unit">{impact.unit}</span>}
              </p>
              <p className="impact__body">{impact.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Copyright text={copyright} />
    </PageFrame>
  );
}
