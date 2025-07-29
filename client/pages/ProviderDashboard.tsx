import { useState } from "react";
import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { PageHeader } from "@/components/PageHeader";
import { BackButton } from "@/components/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Home,
  Calendar,
  Users,
  Video,
  Settings,
  MessageSquare,
  Star,
  BarChart3,
  Stethoscope,
  Clock,
  Menu,
  X,
  Bell,
  LogOut,
  Building,
  UserCheck,
  Activity,
} from "lucide-react";

// Import dashboard components
import ProviderHome from "./provider/ProviderHome";
import AppointmentsManager from "./provider/AppointmentsManager";
import PatientRecords from "./provider/PatientRecords";
import VideoConsultations from "./provider/VideoConsultations";
import ServicesManagement from "./provider/ServicesManagement";
import ScheduleManagement from "./provider/ScheduleManagement";
import MessagesCenter from "./provider/MessagesCenter";
import FeedbackReviews from "./provider/FeedbackReviews";
import ReportsAnalytics from "./provider/ReportsAnalytics";
import ClinicProfile from "./provider/ClinicProfile";

const sidebarItems = [
  {
    name: "Dashboard",
    href: "/provider",
    icon: Home,
    exact: true,
    description: "Overview & Statistics",
  },
  {
    name: "Appointments",
    href: "/provider/appointments",
    icon: Calendar,
    badge: "12",
    description: "Manage bookings",
  },
  {
    name: "Patient Records",
    href: "/provider/patients",
    icon: Users,
    description: "Medical history",
  },
  {
    name: "Video Calls",
    href: "/provider/video",
    icon: Video,
    badge: "Live",
    description: "Telemedicine",
  },
  {
    name: "Services",
    href: "/provider/services",
    icon: Stethoscope,
    description: "Manage offerings",
  },
  {
    name: "Schedule",
    href: "/provider/schedule",
    icon: Clock,
    description: "Working hours",
  },
  {
    name: "Messages",
    href: "/provider/messages",
    icon: MessageSquare,
    badge: "3",
    description: "Patient queries",
  },
  {
    name: "Reviews",
    href: "/provider/reviews",
    icon: Star,
    description: "Feedback",
  },
  {
    name: "Analytics",
    href: "/provider/analytics",
    icon: BarChart3,
    description: "Reports & insights",
  },
  {
    name: "Profile",
    href: "/provider/profile",
    icon: Building,
    description: "Clinic settings",
  },
];

export default function ProviderDashboard() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Redirect if not a provider
  if (user?.role !== "provider") {
    return <Navigate to="/app" replace />;
  }

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const isActiveRoute = (href: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white/95 backdrop-blur-md border-b border-health-border sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
            <div className="flex items-center space-x-2">
              <UserCheck className="w-6 h-6 text-primary" />
              <span className="font-semibold text-health-text">
                Provider Portal
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            </Button>
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-green-500 text-white text-sm">
                {getUserInitials(user?.name || "")}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-white/95 backdrop-blur-md border-r border-health-border transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-health-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-health-text">
                  Provider Portal
                </h2>
                <p className="text-sm text-muted-foreground">
                  Healthcare Management
                </p>
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-health-border bg-gradient-to-r from-green-50 to-blue-50">
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-green-500 text-white">
                  {getUserInitials(user?.name || "")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-semibold text-health-text">
                  {user?.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {user?.email}
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge className="bg-green-100 text-green-700 text-xs">
                    <Activity className="w-3 h-3 mr-1" />
                    Online
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Verified Provider
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = isActiveRoute(item.href, item.exact);

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`group flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-primary/10 to-secondary/10 text-primary shadow-md border border-primary/20"
                      : "text-health-text hover:bg-health-bg-light hover:text-primary hover:shadow-sm"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 transition-all duration-300 ${
                      isActive
                        ? "text-primary animate-pulse"
                        : "group-hover:scale-110"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span>{item.name}</span>
                      {item.badge && (
                        <Badge
                          variant={isActive ? "default" : "secondary"}
                          className={`text-xs px-2 py-0.5 ${
                            isActive ? "bg-primary/20 text-primary" : ""
                          }`}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-health-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <main className="p-4 lg:p-8">
            <Routes>
              <Route path="/" element={<ProviderHome />} />
              <Route path="/appointments" element={<AppointmentsManager />} />
              <Route path="/patients" element={<PatientRecords />} />
              <Route path="/video" element={<VideoConsultations />} />
              <Route path="/services" element={<ServicesManagement />} />
              <Route path="/schedule" element={<ScheduleManagement />} />
              <Route path="/messages" element={<MessagesCenter />} />
              <Route path="/reviews" element={<FeedbackReviews />} />
              <Route path="/analytics" element={<ReportsAnalytics />} />
              <Route path="/profile" element={<ClinicProfile />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}
