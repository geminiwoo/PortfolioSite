// Shared page frame: main nav, page container, copyright line, tags.

import type { ReactNode } from "react";
import Link from "next/link";
import type { Tone } from "@/lib/content";
import { BriefcaseIcon, DiagramIcon, HomeIcon, TerminalIcon } from "./Icons";

export type NavKey = "home" | "experience" | "notes" | "side-projects";

const NAV_ITEMS: { key: NavKey; href: string; label: string; icon: ReactNode }[] = [
  { key: "home", href: "/", label: "首頁", icon: <HomeIcon /> },
  { key: "experience", href: "/experience", label: "工作專案與成效", icon: <BriefcaseIcon /> },
  { key: "notes", href: "/notes", label: "系統設計筆記", icon: <DiagramIcon /> },
  { key: "side-projects", href: "/side-projects", label: "Side Projects", icon: <TerminalIcon /> },
];

export function SiteNav({ current }: { current?: NavKey }) {
  return (
    <nav aria-label="主選單" className="site-nav">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className="site-nav__link"
          aria-current={item.key === current ? "page" : undefined}
        >
          {item.icon}
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function PageFrame({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}

export function Copyright({ text }: { text: string }) {
  return <p className="copyright">{text}</p>;
}

export function Tag({ label, tone, size = "md" }: { label: string; tone: Tone; size?: "md" | "sm" }) {
  return <span className={`tag tag--${tone} tag--${size}`}>{label}</span>;
}
