import { copyright, diagramGroups, notesIntro } from "@/lib/content";
import { publicAsset } from "@/lib/public-assets";
import type { NotesGroup } from "@/components/design/NotesPage";
import NotesViewerContainer from "./NotesViewerContainer";

// Server side: resolves which diagram SVGs exist in public/diagrams.
export default function NotesPageContainer() {
  const groups: NotesGroup[] = diagramGroups.map((group) => ({
    title: group.title,
    description: group.description,
    count: group.diagrams.length,
    tone: group.tone,
    diagrams: group.diagrams.map((diagram) => ({
      id: diagram.file,
      title: diagram.title,
      file: diagram.file,
      src: publicAsset(`diagrams/${diagram.file}`),
    })),
  }));

  return <NotesViewerContainer intro={notesIntro} groups={groups} copyright={copyright} />;
}
