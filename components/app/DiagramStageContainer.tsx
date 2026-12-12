"use client";

import { DiagramStage } from "@/components/design/NotesPage";
import { useDiagramPanZoom } from "./useDiagramPanZoom";

// Pan & zoom for the open diagram. Keyed by diagram in NotesViewerContainer, so
// each diagram starts fitted to the screen.
export default function DiagramStageContainer({ src, alt }: { src: string; alt: string }) {
  const { zoomIn, zoomOut, fit, ...stage } = useDiagramPanZoom(src);
  return <DiagramStage src={src} alt={alt} {...stage} onZoomIn={zoomIn} onZoomOut={zoomOut} onFit={fit} />;
}
