import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Plus,
  ArrowUp,
  MessageSquare,
  Phone,
  Calendar,
  Search,
  MapPin,
  Stethoscope,
  Menu,
  X,
  Home,
  User,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface FloatingAction {
  icon: React.ElementType;
  label: string;
  action: () => void;
  color?: string;
  show?: boolean;
}

export function FloatingActionButtons() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Show scroll to top button when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickActions: FloatingAction[] = [
    {
      icon: Home,
      label: "Dashboard",
      action: () => navigate(user?.role === "provider" ? "/provider" : "/app"),
      show:
        user &&
        !location.pathname.includes("/app") &&
        !location.pathname.includes("/provider"),
    },
    {
      icon: Search,
      label: "Find Healthcare",
      action: () => navigate("/find-healthcare"),
      show:
        user?.role === "patient" &&
        !location.pathname.includes("/find-healthcare"),
    },
    {
      icon: Calendar,
      label:
        user?.role === "provider" ? "Manage Appointments" : "Book Appointment",
      action: () =>
        navigate(
          user?.role === "provider"
            ? "/provider/appointments"
            : "/find-healthcare",
        ),
      color: "bg-green-500 hover:bg-green-600",
      show: user && !location.pathname.includes("/appointments"),
    },
    {
      icon: MessageSquare,
      label: "AI Assistant",
      action: () => navigate("/ai-chat"),
      color: "bg-purple-500 hover:bg-purple-600",
      show: user && !location.pathname.includes("/ai-chat"),
    },
    {
      icon: Phone,
      label: "Emergency",
      action: () => {
        if (navigator.vibrate) {
          navigator.vibrate(200); // Haptic feedback for emergency
        }
        navigate("/emergency");
      },
      color: "bg-red-500 hover:bg-red-600 animate-pulse",
      show: user && !location.pathname.includes("/emergency"),
    },
    {
      icon: User,
      label: user?.role === "provider" ? "Patient Records" : "My Profile",
      action: () =>
        navigate(user?.role === "provider" ? "/provider/patients" : "/profile"),
      color: "bg-blue-500 hover:bg-blue-600",
      show:
        user &&
        !location.pathname.includes("/profile") &&
        !location.pathname.includes("/patients"),
    },
  ].filter((action) => action.show !== false);

  return (
    <>
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-20 left-4 z-40 w-12 h-12 rounded-full bg-gray-600 hover:bg-gray-700 shadow-lg"
          size="sm"
        >
          <ArrowUp className="w-5 h-5 text-white" />
        </Button>
      )}

      {/* Main Floating Action Button */}
      {quickActions.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50">
          {/* Quick Action Buttons */}
          {isExpanded && (
            <div className="absolute bottom-16 right-0 space-y-3 animate-fade-in">
              {quickActions.map((action, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {action.label}
                  </span>
                  <Button
                    onClick={() => {
                      action.action();
                      setIsExpanded(false);
                    }}
                    className={`w-12 h-12 rounded-full shadow-lg ${
                      action.color || "bg-primary hover:bg-primary/90"
                    }`}
                    size="sm"
                  >
                    <action.icon className="w-5 h-5 text-white" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Main Toggle Button */}
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`w-14 h-14 rounded-full shadow-xl transition-all duration-300 ${
              isExpanded
                ? "bg-red-500 hover:bg-red-600 rotate-45"
                : "bg-primary hover:bg-primary/90"
            }`}
            size="sm"
          >
            {isExpanded ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Plus className="w-6 h-6 text-white" />
            )}
          </Button>
        </div>
      )}
    </>
  );
}

interface QuickNavigationProps {
  variant?: "bottom" | "side";
  className?: string;
}

export function QuickNavigation({
  variant = "bottom",
  className = "",
}: QuickNavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  if (!user) return null;

  const navItems = [
    {
      icon: Home,
      label: "Home",
      path: user.role === "provider" ? "/provider" : "/app",
      active: location.pathname === "/app" || location.pathname === "/provider",
    },
    {
      icon: Search,
      label: "Find",
      path: "/find-healthcare",
      active: location.pathname.includes("/find-healthcare"),
    },
    {
      icon: Calendar,
      label: "Appointments",
      path:
        user.role === "provider"
          ? "/provider/appointments"
          : "/my-appointments",
      active: location.pathname.includes("/appointments"),
    },
    {
      icon: MessageSquare,
      label: "AI Chat",
      path: "/ai-chat",
      active: location.pathname.includes("/ai-chat"),
    },
    {
      icon: User,
      label: "Profile",
      path: user.role === "provider" ? "/provider/profile" : "/profile",
      active: location.pathname.includes("/profile"),
    },
  ];

  if (variant === "bottom") {
    return (
      <nav
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg md:hidden ${className}`}
      >
        <div className="flex items-center justify-around py-2">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                item.active
                  ? "text-primary bg-primary/10"
                  : "text-gray-600 hover:text-primary hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav
      className={`fixed left-4 top-1/2 transform -translate-y-1/2 z-40 bg-white rounded-lg shadow-lg border p-2 space-y-2 hidden lg:block ${className}`}
    >
      {navItems.map((item, index) => (
        <button
          key={index}
          onClick={() => navigate(item.path)}
          className={`w-12 h-12 flex items-center justify-center rounded-lg transition-colors ${
            item.active
              ? "text-white bg-primary"
              : "text-gray-600 hover:text-primary hover:bg-gray-100"
          }`}
          title={item.label}
        >
          <item.icon className="w-5 h-5" />
        </button>
      ))}
    </nav>
  );
}

export default FloatingActionButtons;
