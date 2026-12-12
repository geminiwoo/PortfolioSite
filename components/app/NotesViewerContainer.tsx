"use client";

import { useEffect, useState } from "react";
import NotesPage, { type NotesGroup } from "@/components/design/NotesPage";
import { diagramSlug } from "@/lib/diagram-links";
import DiagramStageContainer from "./DiagramStageContainer";

// Client side: which diagram is open in the viewer, Escape to close, page scroll lock.
// The open diagram is mirrored in the URL hash (/notes#CourseMatch), so a link can
// open the page with a diagram already in the viewer.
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
  const diagrams = groups.flatMap((group) => group.diagrams);
  const openDiagram = diagrams.find((diagram) => diagram.id === openId);

  // Open the diagram the hash names, on arrival and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const match = slug ? diagrams.find((diagram) => diagramSlug(diagram.file) === slug) : undefined;
      setOpenId(match ? match.id : null);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // diagrams is derived from props that do not change on this static page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setOpen = (id: string | null) => {
    setOpenId(id);
    const diagram = id ? diagrams.find((d) => d.id === id) : undefined;
    const hash = diagram ? `#${encodeURIComponent(diagramSlug(diagram.file))}` : "";
    // replaceState: opening a diagram should not add a Back step.
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + hash);
  };

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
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
      onOpen={setOpen}
      onClose={() => setOpen(null)}
      renderDiagram={(diagram) => (
        <DiagramStageContainer key={diagram.id} src={diagram.src} alt={diagram.title} />
      )}
    />
  );
}
