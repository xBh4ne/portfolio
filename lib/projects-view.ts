export const PROJECTS_VIEW_STORAGE_KEY = "jb-projects-view-v1";
export const PROJECTS_MOBILE_QUERY = "(max-width: 760px)";

export type ProjectsView = "grid" | "list";

export const PROJECTS_VIEW_INIT_SCRIPT = `(function(){try{var m=window.matchMedia&&window.matchMedia("${PROJECTS_MOBILE_QUERY}").matches;var v=m?"grid":localStorage.getItem("${PROJECTS_VIEW_STORAGE_KEY}");document.documentElement.dataset.projectsView=v==="list"?"list":"grid";}catch(e){document.documentElement.dataset.projectsView="grid";}})();`;

export function isMobileProjectsViewport(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(PROJECTS_MOBILE_QUERY).matches;
}

export function readStoredProjectsView(): ProjectsView {
  if (typeof window === "undefined") return "grid";
  try {
    return localStorage.getItem(PROJECTS_VIEW_STORAGE_KEY) === "list"
      ? "list"
      : "grid";
  } catch {
    return "grid";
  }
}

export function readProjectsView(): ProjectsView {
  if (typeof document === "undefined") return "grid";
  if (isMobileProjectsViewport()) return "grid";
  return document.documentElement.dataset.projectsView === "list"
    ? "list"
    : "grid";
}

export function setProjectsView(view: ProjectsView) {
  if (isMobileProjectsViewport()) {
    document.documentElement.dataset.projectsView = "grid";
    return;
  }
  document.documentElement.dataset.projectsView = view;
  try {
    localStorage.setItem(PROJECTS_VIEW_STORAGE_KEY, view);
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
}
