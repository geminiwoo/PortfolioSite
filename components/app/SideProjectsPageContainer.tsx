import SideProjectsPage, { type SideProjectCard } from "@/components/design/SideProjectsPage";
import { copyright, diagramGroups, sideProjects, sideProjectsIntro } from "@/lib/content";
import { diagramHref } from "@/lib/diagram-links";
import { publicAsset } from "@/lib/public-assets";

const notesDiagrams = new Set(diagramGroups.flatMap((group) => group.diagrams.map((diagram) => diagram.file)));

// Server side: resolves which screenshots exist in public/side-projects.
export default function SideProjectsPageContainer() {
  for (const project of sideProjects) {
    // 架構圖 opens the diagram in the /notes viewer, so it must be listed there.
    if (project.diagram && !notesDiagrams.has(project.diagram)) {
      throw new Error(`${project.title}: ${project.diagram} is not in diagramGroups`);
    }
  }
  const projects: SideProjectCard[] = sideProjects.map((project) => ({
    title: project.title,
    description: project.description,
    demoUrl: project.demoUrl,
    demoHost: new URL(project.demoUrl).host,
    screenshotSrc: publicAsset(`side-projects/${project.screenshot.file}`),
    screenshotAlt: project.screenshot.alt,
    githubUrl: project.githubUrl,
    diagramHref: project.diagram ? diagramHref(project.diagram) : undefined,
  }));

  return <SideProjectsPage intro={sideProjectsIntro} projects={projects} copyright={copyright} />;
}
