import type { SideProjectCard } from "@/components/design/SideProjectsPage";
import { copyright, diagramGroups, sideProjects, sideProjectsIntro } from "@/lib/content";
import { publicAsset } from "@/lib/public-assets";
import SideProjectsViewerContainer from "./SideProjectsViewerContainer";

const notesDiagrams = new Map(
  diagramGroups.flatMap((group) => group.diagrams.map((diagram) => [diagram.file, diagram.title] as const)),
);

// Server side: resolves which screenshots and diagram SVGs exist in public/.
export default function SideProjectsPageContainer() {
  const projects: SideProjectCard[] = sideProjects.map((project) => {
    let diagram: SideProjectCard["diagram"];
    if (project.diagram) {
      // The viewer's title comes from the diagram's entry on /notes, so it must be listed there.
      const title = notesDiagrams.get(project.diagram);
      if (!title) throw new Error(`${project.title}: ${project.diagram} is not in diagramGroups`);
      diagram = {
        id: project.diagram,
        title,
        file: project.diagram,
        src: publicAsset(`diagrams/${project.diagram}`),
      };
    }
    return {
      title: project.title,
      description: project.description,
      demoUrl: project.demoUrl,
      demoHost: new URL(project.demoUrl).host,
      screenshotSrc: publicAsset(`side-projects/${project.screenshot.file}`),
      screenshotAlt: project.screenshot.alt,
      diagram,
    };
  });

  return <SideProjectsViewerContainer intro={sideProjectsIntro} projects={projects} copyright={copyright} />;
}
