import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollManager from "@/components/ScrollManager";
import HomePage from "@/pages/HomePage";

// The landing page loads eagerly; everything else splits into its own chunk.
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));
const ResumePage = lazy(() => import("@/pages/ResumePage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function RouteFallback() {
  return (
    <div className="container-page py-32" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-2 w-24 animate-pulse rounded-full bg-navy-200 dark:bg-navy-800" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="projects/:slug"
            element={
              <Suspense fallback={<RouteFallback />}>
                <ProjectDetailPage />
              </Suspense>
            }
          />
          <Route
            path="resume"
            element={
              <Suspense fallback={<RouteFallback />}>
                <ResumePage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
