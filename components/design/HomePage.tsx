// Home (design-src/artboards/Home.dc.html): hero, 工作經歷, 技能, contact links.

import type { ContactIcon, Job, TagItem } from "@/lib/content";
import { ChevronDownIcon, FileDownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import { Copyright, PageFrame, SiteNav, Tag } from "./SiteChrome";

const CONTACT_ICONS: Record<ContactIcon, () => React.JSX.Element> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: MailIcon,
  file: FileDownloadIcon,
};

export interface HomePageProps {
  name: string;
  nameLatin: string;
  roles: TagItem[];
  intro: string[];
  /** Full autobiography behind 閱讀完整自傳, one entry per heading. */
  bio: { title: string; body: string }[];
  /** Photo URL, or undefined to show the design's placeholder. */
  photoSrc?: string;
  jobs: Job[];
  skills: { title: string; body: string }[];
  contacts: { label: string; href: string; icon: ContactIcon }[];
  copyright: string;
}

export default function HomePage({
  name,
  nameLatin,
  roles,
  intro,
  bio,
  photoSrc,
  jobs,
  skills,
  contacts,
  copyright,
}: HomePageProps) {
  return (
    <PageFrame>
      <SiteNav current="home" />

      <section className="home-hero">
        {photoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="home-hero__photo" src={photoSrc} alt={`${name} ${nameLatin}`} />
        ) : (
          <div className="home-hero__photo home-hero__photo--placeholder">個人照片</div>
        )}

        <div className="home-hero__body">
          {/* The design uses an h2 here and no h1; the page's main heading is an h1. */}
          <h1 className="home-hero__name">
            {name} <span className="home-hero__name-latin">{nameLatin}</span>
          </h1>
          <div className="home-hero__roles">
            {roles.map((role) => (
              <Tag key={role.label} label={role.label} tone={role.tone} />
            ))}
          </div>
          {intro.map((paragraph) => (
            <p key={paragraph} className="home-hero__intro">
              {paragraph}
            </p>
          ))}
          <details className="bio">
            <summary className="bio__toggle">
              <span className="bio__more">閱讀完整自傳</span>
              <span className="bio__less">收合自傳</span>
              <ChevronDownIcon className="bio__chevron" />
            </summary>
            {/* h2, not the design's h3: these sit directly under the page h1. */}
            <div className="bio__sections">
              {bio.map((part) => (
                <div key={part.title}>
                  <h2 className="bio__title">{part.title}</h2>
                  <p className="bio__body">{part.body}</p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      <section className="home-section">
        <h2 className="home-section__title">工作經歷</h2>
        {jobs.map((job) => (
          <div key={job.title} className="job">
            <div className="job__period">{job.period}</div>
            <div className="job__body">
              <h3 className="job__title">{job.title}</h3>
              {job.meta && <p className="job__meta">{job.meta}</p>}
              {job.bullets && (
                <ul className="job__bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {job.summary && <p className="job__summary">{job.summary}</p>}
            </div>
          </div>
        ))}
      </section>

      <section className="home-section">
        <h2 className="home-section__title">技能</h2>
        <div className="skills">
          {skills.map((skill) => (
            <div key={skill.title}>
              <h3 className="skills__title">{skill.title}</h3>
              <p className="skills__body">{skill.body}</p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="聯絡與連結" className="contacts">
        {contacts.map((contact) => {
          const Icon = CONTACT_ICONS[contact.icon];
          return (
            <a key={contact.label} href={contact.href} className="contacts__link">
              <Icon />
              {contact.label}
            </a>
          );
        })}
      </nav>

      <Copyright text={copyright} />
    </PageFrame>
  );
}
