import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";

interface AppSidebarProps {
  className?: string;
}

export default function AppSidebar({ className }: AppSidebarProps) {
  const navItems = [
    { path: "/", icon: "home", label: "Home" },
    { path: "/find", icon: "search", label: "Find Healthcare" },
    { path: "/book", icon: "calendar", label: "Book Appointment" },
    { path: "/chat", icon: "message", label: "AI Chat" },
    { path: "/video", icon: "video", label: "Video Call" },
    { path: "/appointments", icon: "clipboard-list", label: "My Appointments" },
    { path: "/profile", icon: "user", label: "Profile" },
  ];

  const secondaryItems = [
    { path: "/settings", icon: "settings", label: "Settings" },
    { path: "/help", icon: "help-circle", label: "Help" },
  ];

  return (
    <aside className={cn("flex flex-col", className)}>
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">HealthConnect</h2>
      </div>
      
      <nav className="flex-1 flex flex-col gap-1 p-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
                isActive ? "bg-blue-50 text-blue-600" : ""
              )
            }
          >
            <Icon name={item.icon} className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-2 border-t border-gray-200">
        {secondaryItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
                isActive ? "bg-blue-50 text-blue-600" : ""
              )
            }
          >
            <Icon name={item.icon} className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <Icon name="user" className="w-4 h-4 text-gray-500" />
          </div>
          <div>
            <p className="text-sm font-medium">User Name</p>
            <p className="text-xs text-gray-500">user@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
