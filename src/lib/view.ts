export type View = "film" | "quick";

export const readView = (): View => (document.documentElement.getAttribute("data-view") === "quick" ? "quick" : "film");

// Quick view is the same home page without the film. The <html> attribute is
// set before first paint by the inline script in index.html; this keeps the
// choice for the visit and the shareable ?view=quick link in step with it.
export function applyView(view: View) {
  document.documentElement.setAttribute("data-view", view);
  try {
    sessionStorage.setItem("view", view);
  } catch {
    /* private mode: the choice just will not persist */
  }
  const url = new URL(window.location.href);
  if (view === "quick") url.searchParams.set("view", "quick");
  else url.searchParams.delete("view");
  window.history.replaceState(window.history.state, "", url);
  window.scrollTo({ top: 0, behavior: "instant" });
}
