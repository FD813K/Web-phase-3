import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { LogoutButton } from "./AuthProvider.jsx";

const customerFormLinks = [
  { path: "add-order", label: "Add order" },
  { path: "update-order", label: "Update order" },
  { path: "review-orders", label: "Review orders" },
  { path: "file-complaint", label: "File complaint" },
  { path: "delete-order", label: "Delete order" },
];

export function CustomerFormsIndex() {
  return <Navigate to="add-order" replace />;
}

export default function CustomerForms() {
  const { pathname } = useLocation();

  return (
    <>
      <link rel="stylesheet" href="/stakeholders.css" />

      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>
      <LogoutButton />

      <main className="form-panel-page customer-form-page">
        <h1>Customer</h1>

        <nav className="form-panel-nav" aria-label="Customer forms">
          {customerFormLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={`/customer/${path}`}
              aria-current={
                pathname === `/customer/${path}` ? "page" : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>

        <Outlet />
      </main>
    </>
  );
}
