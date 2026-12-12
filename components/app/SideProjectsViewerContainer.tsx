"use client";

import SideProjectsPage, { type SideProjectCard } from "@/components/design/SideProjectsPage";
import type { ViewerDiagram } from "@/components/design/DiagramViewer";
import DiagramStageContainer from "./DiagramStageContainer";
import { useOpenDiagram } from "./useOpenDiagram";

// Client side: the diagram open in the viewer (see useOpenDiagram).
export default function SideProjectsViewerContainer({
  intro,
  projects,
  copyright,
}: {
  intro: string;
  projects: SideProjectCard[];
  copyright: string;
}) {
  const diagrams = projects.flatMap((project): ViewerDiagram[] => (project.diagram ? [project.diagram] : []));
  const { openDiagram, open, close } = useOpenDiagram(diagrams);

  return (
    <SideProjectsPage
      intro={intro}
      projects={projects}
      copyright={copyright}
      openDiagram={openDiagram}
      onOpenDiagram={open}
      onCloseDiagram={close}
      renderDiagram={(diagram) => (
        <DiagramStageContainer key={diagram.id} src={diagram.src} alt={diagram.title} />
      )}
    />
  );
}
