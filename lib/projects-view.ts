export const PROJECTS_VIEW_STORAGE_KEY = "jb-projects-view-v1";

export type ProjectsView = "grid" | "list";

export const PROJECTS_VIEW_INIT_SCRIPT = `(function(){try{var v=localStorage.getItem("jb-projects-view-v1");document.documentElement.dataset.projectsView=v==="list"?"list":"grid";}catch(e){document.documentElement.dataset.projectsView="grid";}})();`;

export function readProjectsView(): ProjectsView {
  if (typeof document === "undefined") return "grid";
  return document.documentElement.dataset.projectsView === "list"
    ? "list"
    : "grid";
}

export function setProjectsView(view: ProjectsView) {
  document.documentElement.dataset.projectsView = view;
  try {
    localStorage.setItem(PROJECTS_VIEW_STORAGE_KEY, view);
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
}
