import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { FloatingActionButtons, QuickNavigation } from "@/components/FloatingActions";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MainApp from "./pages/App";
import ProviderDashboard from "./pages/ProviderDashboard";

const queryClient = new QueryClient();

function AppContent() {
  useKeyboardShortcuts(); // Enable keyboard shortcuts globally
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected App Routes */}
        <Route
          path="/app/*"
          element={
            <ProtectedRoute>
              <MainApp />
            </ProtectedRoute>
          }
        />

        {/* Provider Dashboard Routes */}
        <Route
          path="/provider/*"
          element={
            <ProtectedRoute requiredRole="provider">
              <ProviderDashboard />
            </ProtectedRoute>
          }
        />

        {/* Legacy redirects for backward compatibility */}
        <Route path="/find" element={<Navigate to="/app/find" replace />} />
        <Route path="/book" element={<Navigate to="/app/book" replace />} />
        <Route path="/chat" element={<Navigate to="/app/chat" replace />} />
        <Route
          path="/video"
          element={<Navigate to="/app/video" replace />}
        />

        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Navigation Components */}
      <FloatingActionButtons />
      <QuickNavigation />
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected App Routes */}
            <Route
              path="/app/*"
              element={
                <ProtectedRoute>
                  <MainApp />
                </ProtectedRoute>
              }
            />

            {/* Provider Dashboard Routes */}
            <Route
              path="/provider/*"
              element={
                <ProtectedRoute requiredRole="provider">
                  <ProviderDashboard />
                </ProtectedRoute>
              }
            />

            {/* Legacy redirects for backward compatibility */}
            <Route path="/find" element={<Navigate to="/app/find" replace />} />
            <Route path="/book" element={<Navigate to="/app/book" replace />} />
            <Route path="/chat" element={<Navigate to="/app/chat" replace />} />
            <Route
              path="/video"
              element={<Navigate to="/app/video" replace />}
            />

            {/* Catch all - redirect to landing */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Global Navigation Components */}
          <FloatingActionButtons />
          <QuickNavigation />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
