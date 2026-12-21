import { Outlet, useLocation } from "react-router-dom";
import AppNavigation from "../components/AppNavigation.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function MainLayout() {
  const { pathname } = useLocation();
  const pageTitle =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname.split("/").filter(Boolean).at(-1) || "Dashboard";

  usePageTitle(pageTitle);

  return (
    <div className="app-shell">
      <AppNavigation />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace / {pageTitle}</div>
          <div className="workspace-label">
            <span className="status-dot" aria-hidden="true" />
            Recovery operations
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
