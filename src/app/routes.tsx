import { createBrowserRouter, Navigate } from "react-router";
import { Login } from "./pages/Login";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminInventory } from "./pages/admin/AdminInventory";
import { AdminScheduling } from "./pages/admin/AdminScheduling";
import { AdminReports } from "./pages/admin/AdminReports";
import { AdminUsers } from "./pages/admin/AdminUsers";
import { InspectorDashboard } from "./pages/inspector/InspectorDashboard";
import { InspectionForm } from "./pages/inspector/InspectionForm";
import { CustomerDashboard } from "./pages/customer/CustomerDashboard";
import { CustomerReports } from "./pages/customer/CustomerReports";
import { CustomerBooking } from "./pages/customer/CustomerBooking";
import { RootLayout } from "./components/RootLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />,
      },
      // Admin routes
      {
        path: "admin",
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
          { index: true, Component: AdminDashboard },
          { path: "inventory", Component: AdminInventory },
          { path: "scheduling", Component: AdminScheduling },
          { path: "reports", Component: AdminReports },
          { path: "users", Component: AdminUsers },
        ],
      },
      // Inspector routes
      {
        path: "inspector",
        element: <ProtectedRoute allowedRoles={["inspector"]} />,
        children: [
          { index: true, Component: InspectorDashboard },
          { path: "inspection/:id", Component: InspectionForm },
        ],
      },
      // Customer routes
      {
        path: "customer",
        element: <ProtectedRoute allowedRoles={["customer"]} />,
        children: [
          { index: true, Component: CustomerDashboard },
          { path: "reports", Component: CustomerReports },
          { path: "booking", Component: CustomerBooking },
        ],
      },
    ],
  },
]);
