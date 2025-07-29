import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Heart, Shield } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "patient" | "provider" | "admin";
}

export function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Heart className="w-8 h-8 text-white" fill="currentColor" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                <span className="text-lg font-medium text-health-text">
                  Loading HealthConnect+
                </span>
              </div>
              <p className="text-muted-foreground">
                Verifying your credentials...
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Secure authentication in progress</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role-based access
  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-health-text">
                Access Restricted
              </h2>
              <p className="text-muted-foreground">
                You don't have permission to access this area. This section is
                restricted to {requiredRole}s only.
              </p>
              <p className="text-sm text-muted-foreground">
                Your current role:{" "}
                <span className="font-medium text-primary capitalize">
                  {user?.role}
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Render the protected content
  return <>{children}</>;
}
