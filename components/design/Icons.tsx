// Line icons transcribed from design-src/artboards. Stroke icons inherit currentColor.

import type { ReactNode } from "react";

function Stroke({
  size,
  width = 1.8,
  className,
  children,
}: {
  size: number;
  width?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = () => (
  <Stroke size={18}>
    <path d="M3 11 12 4l9 7" />
    <path d="M5 10v10h14V10" />
    <path d="M10 20v-6h4v6" />
  </Stroke>
);

export const BriefcaseIcon = () => (
  <Stroke size={18}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </Stroke>
);

export const DiagramIcon = ({ size = 18 }: { size?: number }) => (
  <Stroke size={size}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <path d="M10 6.5h4a3 3 0 0 1 3 3V14" />
  </Stroke>
);

export const TerminalIcon = () => (
  <Stroke size={18}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3" />
    <path d="M13 15h4" />
  </Stroke>
);

export const GithubIcon = () => (
  <Stroke size={16}>
    <path d="m8 6-6 6 6 6" />
    <path d="m16 6 6 6-6 6" />
  </Stroke>
);

export const LinkedinIcon = () => (
  <Stroke size={16}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 11v6" />
    <path d="M8 7.5v.01" />
    <path d="M12 17v-6" />
    <path d="M16 17v-3.5a2.5 2.5 0 0 0-4 0" />
  </Stroke>
);

export const MailIcon = () => (
  <Stroke size={16}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Stroke>
);

export const FileDownloadIcon = () => (
  <Stroke size={16}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M12 12v6" />
    <path d="m9 15 3 3 3-3" />
  </Stroke>
);

export const ChevronDownIcon = ({ className }: { className?: string }) => (
  <Stroke size={16} className={className}>
    <path d="m6 9 6 6 6-6" />
  </Stroke>
);

export const ArrowUpRightIcon = ({ size = 14, width = 2 }: { size?: number; width?: number }) => (
  <Stroke size={size} width={width}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Stroke>
);

export const CloudIcon = () => (
  <Stroke size={22}>
    <path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" />
  </Stroke>
);

export const CubeIcon = () => (
  <Stroke size={22}>
    <path d="m12 2 9 5v10l-9 5-9-5V7z" />
    <path d="m12 12 9-5" />
    <path d="M12 12v10" />
    <path d="M12 12 3 7" />
  </Stroke>
);

export const BranchIcon = () => (
  <Stroke size={22}>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="6" cy="18" r="2.5" />
    <circle cx="18" cy="12" r="2.5" />
    <path d="M6 8.5v7" />
    <path d="M8.5 6h3a4 4 0 0 1 4 4v-.5" />
  </Stroke>
);

export const PulseIcon = () => (
  <Stroke size={22}>
    <path d="M3 12h4l3-8 4 16 3-8h4" />
  </Stroke>
);

// Experience page header: a filled briefcase.
export const BriefcaseFilledIcon = () => (
  <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 8a2 2 0 0 1 2-2h4V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6h4a2 2 0 0 1 2 2v3H3z" />
    <path d="M3 13h7v1.5h4V13h7v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

// Notes page header: three linked boxes.
export const DiagramLargeIcon = () => (
  <Stroke size={56}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <path d="M10 6.5h4" />
    <path d="M17.5 10v4" />
  </Stroke>
);

// Side Projects page header: the nav's terminal window, large.
export const TerminalLargeIcon = () => (
  <Stroke size={56}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3" />
    <path d="M13 15h4" />
  </Stroke>
);
