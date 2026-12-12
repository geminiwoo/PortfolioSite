"use client";

import NotesPage, { type NotesGroup } from "@/components/design/NotesPage";
import DiagramStageContainer from "./DiagramStageContainer";
import { useOpenDiagram } from "./useOpenDiagram";

// Client side: the diagram open in the viewer (see useOpenDiagram).
export default function NotesViewerContainer({
  intro,
  groups,
  copyright,
}: {
  intro: string;
  groups: NotesGroup[];
  copyright: string;
}) {
  const { openDiagram, open, close } = useOpenDiagram(groups.flatMap((group) => group.diagrams));

  return (
    <NotesPage
      intro={intro}
      groups={groups}
      copyright={copyright}
      openDiagram={openDiagram}
      onOpen={open}
      onClose={close}
      renderDiagram={(diagram) => (
        <DiagramStageContainer key={diagram.id} src={diagram.src} alt={diagram.title} />
      )}
    />
  );
}
