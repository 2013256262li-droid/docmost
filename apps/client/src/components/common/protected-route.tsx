import React from "react";
import { Navigate } from "react-router-dom";
import useUserRole from "@/hooks/use-user-role.tsx";

type ProtectedRouteProps = {
  children: React.ReactNode;
  requiredRole?: "admin" | "owner";
};

export function ProtectedRoute({
  children,
  requiredRole = "admin",
}: ProtectedRouteProps) {
  const { isAdmin, isOwner } = useUserRole();

  if (requiredRole === "owner") {
    if (!isOwner) {
      return <Navigate to="/home" replace />;
    }
  } else {
    if (!isAdmin) {
      return <Navigate to="/home" replace />;
    }
  }

  return <>{children}</>;
}

export default ProtectedRoute;
