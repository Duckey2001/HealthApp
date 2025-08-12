import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarSeparator,
  useSidebar
} from "@/components/ui/sidebar";
import {
  // Patient Dashboard Icons
  Home,
  Calendar,
  MessageCircle,
  Video,
  MapPin,
  Heart,
  FileText,
  Settings,
  HelpCircle,
  Bell,
  User,
  Activity,
  Pill,
  Phone,
  Shield,
  Star,
  CreditCard,
  Download,
  // Provider Dashboard Icons
  Users,
  Stethoscope,
  Clock,
  BarChart3,
  Building,
  UserCheck,
  // Shared Icons
  LogOut,
  ChevronRight,
  Search,
  Plus,
} from "lucide-react";

interface SidebarSection {
  label: string;
  items: SidebarItem[];
}

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  description?: string;
  isExternal?: boolean;
  comingSoon?: boolean;
}

export function AppSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { setOpenMobile } = useSidebar();

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const isActiveRoute = (href: string) => {
    if (href === "/app" || href === "/provider") {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  // Patient Dashboard Navigation
  const patientSections: SidebarSection[] = [
    {
      label: "Dashboard",
      items: [
        {
          title: "Home",
          href: "/app",
          icon: Home,
          description: "Your health overview",
        },
        {
          title: "Find Healthcare",
          href: "/app/find-healthcare",
          icon: MapPin,
          description: "Locate providers",
          badge: "200+",
        },
        {
          title: "My Appointments",
          href: "/app/my-appointments", 
          icon: Calendar,
          description: "Manage bookings",
          badge: 3,
        },
        {
          title: "AI Health Assistant",
          href: "/app/ai-chat",
          icon: MessageCircle,
          description: "24/7 AI support",
          badge: "AI",
        },
        {
          title: "Video Consultations",
          href: "/app/video-call",
          icon: Video,
          description: "Remote consultations",
        },
        {
          title: "Emergency",
          href: "/app/emergency",
          icon: Phone,
          description: "Urgent care access",
        },
      ],
    },
    {
      label: "Health Records",
      items: [
        {
          title: "Medical History",
          href: "/app/medical-history",
          icon: FileText,
          description: "Your health records",
        },
        {
          title: "Prescriptions",
          href: "/app/prescriptions",
          icon: Pill,
          description: "Active medications",
          badge: 2,
        },
        {
          title: "Test Results",
          href: "/app/test-results",
          icon: Activity,
          description: "Lab & scan results",
        },
        {
          title: "Health Score",
          href: "/app/health-score",
          icon: Heart,
          description: "Wellness tracking",
        },
      ],
    },
    {
      label: "Account",
      items: [
        {
          title: "Profile",
          href: "/app/profile",
          icon: User,
          description: "Personal information",
        },
        {
          title: "Insurance",
          href: "/app/insurance",
          icon: Shield,
          description: "Coverage details",
        },
        {
          title: "Billing",
          href: "/app/billing",
          icon: CreditCard,
          description: "Payments & invoices",
        },
        {
          title: "Notifications",
          href: "/app/notifications",
          icon: Bell,
          description: "Alert preferences",
          badge: 5,
        },
        {
          title: "Settings",
          href: "/app/settings",
          icon: Settings,
          description: "App preferences",
        },
      ],
    },
    {
      label: "Support",
      items: [
        {
          title: "Help Center",
          href: "/app/help",
          icon: HelpCircle,
          description: "FAQs & guides",
        },
        {
          title: "Contact Support",
          href: "/app/support",
          icon: MessageCircle,
          description: "Get assistance",
        },
        {
          title: "Downloads",
          href: "/app/downloads",
          icon: Download,
          description: "Mobile apps",
        },
      ],
    },
  ];

  // Provider Dashboard Navigation  
  const providerSections: SidebarSection[] = [
    {
      label: "Dashboard",
      items: [
        {
          title: "Overview",
          href: "/provider",
          icon: Home,
          description: "Dashboard & analytics",
        },
        {
          title: "Appointments",
          href: "/provider/appointments",
          icon: Calendar,
          description: "Patient bookings",
          badge: 12,
        },
        {
          title: "Patient Records",
          href: "/provider/patients",
          icon: Users,
          description: "Medical records",
        },
        {
          title: "Video Consultations",
          href: "/provider/video",
          icon: Video,
          description: "Telemedicine",
          badge: "Live",
        },
        {
          title: "Messages",
          href: "/provider/messages",
          icon: MessageCircle,
          description: "Patient communication",
          badge: 3,
        },
      ],
    },
    {
      label: "Practice Management",
      items: [
        {
          title: "Services",
          href: "/provider/services",
          icon: Stethoscope,
          description: "Manage offerings",
        },
        {
          title: "Schedule",
          href: "/provider/schedule",
          icon: Clock,
          description: "Working hours",
        },
        {
          title: "Clinic Profile",
          href: "/provider/profile",
          icon: Building,
          description: "Practice details",
        },
        {
          title: "Staff Management",
          href: "/provider/staff",
          icon: UserCheck,
          description: "Team members",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Analytics & Reports",
      items: [
        {
          title: "Analytics",
          href: "/provider/analytics",
          icon: BarChart3,
          description: "Performance metrics",
        },
        {
          title: "Patient Feedback",
          href: "/provider/reviews",
          icon: Star,
          description: "Reviews & ratings",
        },
        {
          title: "Financial Reports",
          href: "/provider/financials",
          icon: CreditCard,
          description: "Revenue tracking",
          comingSoon: true,
        },
      ],
    },
    {
      label: "Settings",
      items: [
        {
          title: "Account Settings",
          href: "/provider/settings",
          icon: Settings,
          description: "Provider preferences",
        },
        {
          title: "Notifications",
          href: "/provider/notifications",
          icon: Bell,
          description: "Alert settings",
        },
        {
          title: "Help & Support",
          href: "/provider/help",
          icon: HelpCircle,
          description: "Provider resources",
        },
      ],
    },
  ];

  const isProvider = user?.role === "provider";
  const sections = isProvider ? providerSections : patientSections;
  const dashboardName = isProvider ? "Provider Portal" : "HealthConnect+";
  const userRole = isProvider ? "Healthcare Provider" : "Patient";

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center space-x-3 px-2 py-2">
          <div className={`w-8 h-8 ${isProvider ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-primary to-secondary'} rounded-lg flex items-center justify-center`}>
            {isProvider ? (
              <UserCheck className="w-5 h-5 text-white" />
            ) : (
              <Heart className="w-5 h-5 text-white" fill="currentColor" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sidebar-foreground truncate">
              {dashboardName}
            </div>
            <div className="text-xs text-sidebar-foreground/70 truncate">
              {userRole}
            </div>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="mx-2 p-3 bg-sidebar-accent/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className={`${isProvider ? 'bg-green-500' : 'bg-primary'} text-white text-sm`}>
                {getUserInitials(user?.name || "")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm text-sidebar-foreground truncate">
                {user?.name}
              </div>
              <div className="text-xs text-sidebar-foreground/70 truncate">
                {user?.email}
              </div>
            </div>
          </div>
          {isProvider && (
            <div className="flex items-center space-x-2 mt-2">
              <Badge className="bg-green-100 text-green-700 text-xs">
                <Activity className="w-3 h-3 mr-1" />
                Online
              </Badge>
              <Badge variant="outline" className="text-xs">
                Verified
              </Badge>
            </div>
          )}
        </div>

        {/* Quick Search */}
        <div className="px-2">
          <Button
            variant="outline" 
            className="w-full justify-start text-sidebar-foreground/70 h-8 px-3"
            onClick={() => {/* TODO: Add search functionality */}}
          >
            <Search className="w-4 h-4 mr-2" />
            <span className="truncate">Search...</span>
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-0">
        {sections.map((section, sectionIndex) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel className="px-2 text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = isActiveRoute(item.href);
                  
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        size="default"
                        className={`
                          px-3 py-2 hover:bg-sidebar-accent/80 transition-all duration-200
                          ${isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' : ''}
                          ${item.comingSoon ? 'opacity-60' : ''}
                        `}
                        tooltip={item.description}
                      >
                        <Link 
                          to={item.comingSoon ? '#' : item.href}
                          onClick={(e) => {
                            if (item.comingSoon) {
                              e.preventDefault();
                              return;
                            }
                            setOpenMobile(false);
                          }}
                          className="flex items-center space-x-3 w-full"
                        >
                          <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground/70'}`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="truncate">{item.title}</span>
                              {item.badge && !item.comingSoon && (
                                <SidebarMenuBadge className={`
                                  text-xs px-1.5 py-0.5 rounded-md ml-auto
                                  ${typeof item.badge === 'number' && item.badge > 0 ? 'bg-red-500 text-white' : 'bg-sidebar-accent text-sidebar-accent-foreground'}
                                `}>
                                  {item.badge}
                                </SidebarMenuBadge>
                              )}
                              {item.comingSoon && (
                                <Badge variant="outline" className="text-xs ml-auto">
                                  Soon
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-sidebar-foreground/60 truncate group-data-[collapsible=icon]:hidden">
                              {item.description}
                            </div>
                          </div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
            {sectionIndex < sections.length - 1 && <SidebarSeparator className="my-2" />}
          </SidebarGroup>
        ))}

        {/* Quick Actions Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider">
            Quick Actions
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {isProvider ? (
                <>
                  <SidebarMenuItem>
                    <Button
                      size="sm"
                      className="w-full justify-start bg-green-500 hover:bg-green-600 text-white h-8"
                      onClick={() => setOpenMobile(false)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Appointment
                    </Button>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full justify-start h-8"
                      onClick={() => setOpenMobile(false)}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Start Video Call
                    </Button>
                  </SidebarMenuItem>
                </>
              ) : (
                <>
                  <SidebarMenuItem>
                    <Button
                      size="sm"
                      className="w-full justify-start bg-gradient-to-r from-primary to-secondary text-white h-8"
                      asChild
                    >
                      <Link to="/app/find-healthcare" onClick={() => setOpenMobile(false)}>
                        <MapPin className="w-4 h-4 mr-2" />
                        Find Doctor
                      </Link>
                    </Button>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full justify-start h-8"
                      asChild
                    >
                      <Link to="/app/emergency" onClick={() => setOpenMobile(false)}>
                        <Phone className="w-4 h-4 mr-2" />
                        Emergency
                      </Link>
                    </Button>
                  </SidebarMenuItem>
                </>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={logout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 w-full justify-start"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        {/* Status Indicator */}
        <div className="px-2 py-1">
          <div className="flex items-center space-x-2 text-xs text-sidebar-foreground/60">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>All systems operational</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}