import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout route for the blogs section.
 *
 * IMPORTANT: This parent route must render an <Outlet /> so its child routes
 * (blogs.index -> the listing page, and blogs.$slug -> the individual travel
 * guide detail page) can display. Without the Outlet, navigating to
 * /blogs/$slug would re-render the listing instead of the selected guide.
 */
export const Route = createFileRoute("/blogs")({
  component: () => <Outlet />,
});
