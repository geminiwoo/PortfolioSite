import type { Metadata } from "next";
import NotFoundPage from "@/components/design/NotFoundPage";
import { copyright } from "@/lib/content";

export const metadata: Metadata = { title: "找不到頁面｜吳承翰" };

export default function NotFound() {
  return <NotFoundPage copyright={copyright} />;
}
