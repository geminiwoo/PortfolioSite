import type { Metadata } from "next";
import NotesPageContainer from "@/components/app/NotesPageContainer";

export const metadata: Metadata = { title: "系統設計筆記｜吳承翰" };

export default function Page() {
  return <NotesPageContainer />;
}
