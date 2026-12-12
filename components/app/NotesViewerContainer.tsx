"use client";

import { useEffect, useState } from "react";
import NotesPage, { type NotesGroup } from "@/components/design/NotesPage";
import DiagramStageContainer from "./DiagramStageContainer";

// Client side: which diagram is open in the viewer, Escape to close, page scroll lock.
export default function NotesViewerContainer({
  intro,
  groups,
  copyright,
}: {
  intro: string;
  groups: NotesGroup[];
  copyright: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const openDiagram = groups.flatMap((group) => group.diagrams).find((diagram) => diagram.id === openId);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenId(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openId]);

  return (
    <NotesPage
      intro={intro}
      groups={groups}
      copyright={copyright}
      openDiagram={openDiagram}
      onOpen={setOpenId}
      onClose={() => setOpenId(null)}
      renderDiagram={(diagram) => (
        <DiagramStageContainer key={diagram.id} src={diagram.src} alt={diagram.title} />
      )}
    />
  );
}
