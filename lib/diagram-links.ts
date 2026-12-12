// A diagram's address on /notes: /notes#<file name without .svg> opens it in the viewer.

export function diagramSlug(file: string): string {
  return file.replace(/\.svg$/, "");
}

export function diagramHref(file: string): string {
  return `/notes#${encodeURIComponent(diagramSlug(file))}`;
}
