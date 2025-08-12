import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {
  Home,
  MapPin,
  Calendar,
  MessageCircle,
  Video,
  Settings,
} from "lucide-react";

const items = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/app/find", label: "Find Healthcare", icon: MapPin },
  { to: "/app/book", label: "Book", icon: Calendar },
  { to: "/app/chat", label: "AI Chat", icon: MessageCircle },
  { to: "/app/video", label: "Video", icon: Video },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const location = useLocation();

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {items.map(({ to, label, icon: Icon, exact }) => (
              <SidebarMenuItem key={to}>
                <SidebarMenuButton asChild isActive={isActive(to, exact)}>
                  <Link to={to} className={cn("items-center")}> 
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />
      </SidebarContent>
    </Sidebar>
  );
}

export default AppSidebar;


