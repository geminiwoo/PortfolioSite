// A diagram's address in a page's viewer: #<file name without .svg> opens it
// (/notes#CourseMatch, /side-projects#CourseMatch).

export function diagramSlug(file: string): string {
  return file.replace(/\.svg$/, "");
}
