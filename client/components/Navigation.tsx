import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  MapPin,
  Calendar,
  MessageCircle,
  Video,
  Heart,
  Menu,
  X,
  Bell,
  User,
  ChevronDown,
  Activity,
  Zap,
  Settings,
  LogOut,
  Shield,
  UserCheck,
} from "lucide-react";
import { useState, useEffect } from "react";

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    {
      name: "Find Healthcare",
      href: "/app/find",
      icon: MapPin,
      badge: "200+",
      description: "Discover nearby providers",
    },
    {
      name: "Book Appointment",
      href: "/app/book",
      icon: Calendar,
      badge: "New",
      description: "Schedule your visit",
    },
    {
      name: "AI Assistant",
      href: "/app/chat",
      icon: MessageCircle,
      badge: "24/7",
      description: "Instant health guidance",
    },
    {
      name: "Video Calls",
      href: "/app/video",
      icon: Video,
      badge: "HD",
      description: "Remote consultations",
    },
  ];

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "provider":
        return "bg-green-500";
      case "admin":
        return "bg-purple-500";
      default:
        return "bg-primary";
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "provider":
        return { label: "Provider", icon: UserCheck };
      case "admin":
        return { label: "Admin", icon: Shield };
      default:
        return { label: "Patient", icon: User };
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-health-border shadow-lg"
          : "bg-white/95 backdrop-blur-sm border-b border-health-border"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo with Animation */}
          <Link
            to="/app"
            className="flex items-center space-x-2 font-bold text-xl text-health-text group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <Heart
                className="w-5 h-5 text-white group-hover:animate-pulse"
                fill="currentColor"
              />
            </div>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:from-secondary group-hover:to-primary transition-all duration-300">
              HealthConnect+
            </span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <div key={item.href} className="relative group">
                  <Link
                    to={item.href}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? "bg-gradient-to-r from-primary/10 to-secondary/10 text-primary shadow-md"
                        : "text-health-text hover:bg-health-bg-light hover:text-primary hover:shadow-md"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 transition-all duration-300 ${isActive ? "animate-pulse" : "group-hover:scale-110"}`}
                    />
                    <span>{item.name}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={`text-xs px-1.5 py-0.5 transition-all duration-300 ${
                          isActive
                            ? "bg-primary/20 text-primary"
                            : "bg-secondary/20 text-secondary"
                        }`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>

                  {/* Tooltip */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-black/80 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                    {item.description}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-black/80"></div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="relative hover:bg-primary/5 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {hasNotifications && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse">
                    <div className="absolute inset-0 bg-red-400 rounded-full animate-ping"></div>
                  </div>
                )}
              </Button>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 rounded-full border border-green-200">
              <Activity className="w-3 h-3 text-green-500 animate-pulse" />
              <span className="text-xs text-green-700 font-medium">Online</span>
            </div>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center space-x-2 p-2 hover:bg-primary/5 transition-colors"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback
                      className={`${getRoleColor(user?.role || "patient")} text-white text-sm font-semibold`}
                    >
                      {user ? getUserInitials(user.name) : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden lg:block">
                    <div className="text-sm font-medium text-health-text">
                      {user?.name}
                    </div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {user?.role}
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex items-center space-x-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback
                        className={`${getRoleColor(user?.role || "patient")} text-white`}
                      >
                        {user ? getUserInitials(user.name) : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {user?.email}
                      </p>
                      <div className="flex items-center space-x-1 mt-1">
                        {(() => {
                          const roleBadge = getRoleBadge(
                            user?.role || "patient",
                          );
                          const RoleIcon = roleBadge.icon;
                          return (
                            <>
                              <RoleIcon className="w-3 h-3" />
                              <span className="text-xs capitalize">
                                {roleBadge.label}
                              </span>
                              {user?.isVerified && (
                                <Shield className="w-3 h-3 text-green-500" />
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/app/profile" className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/app/appointments" className="cursor-pointer">
                    <Calendar className="w-4 h-4 mr-2" />
                    My Appointments
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/app/settings" className="cursor-pointer">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-health-bg-light transition-all duration-300 transform hover:scale-105"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="relative w-5 h-5">
              <div
                className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 opacity-0" : "rotate-0 opacity-100"}`}
              >
                <Menu className="w-5 h-5" />
              </div>
              <div
                className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"}`}
              >
                <X className="w-5 h-5" />
              </div>
            </div>
          </button>
        </div>

        {/* Mobile Navigation with Slide Animation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 border-t border-health-border">
            {/* User Info */}
            <div className="px-4 pb-4 border-b border-health-border">
              <div className="flex items-center space-x-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback
                    className={`${getRoleColor(user?.role || "patient")} text-white`}
                  >
                    {user ? getUserInitials(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-health-text">
                    {user?.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {user?.email}
                  </div>
                  <div className="flex items-center space-x-1 mt-1">
                    {(() => {
                      const roleBadge = getRoleBadge(user?.role || "patient");
                      const RoleIcon = roleBadge.icon;
                      return (
                        <>
                          <RoleIcon className="w-3 h-3" />
                          <span className="text-xs capitalize">
                            {roleBadge.label}
                          </span>
                          {user?.isVerified && (
                            <Shield className="w-3 h-3 text-green-500" />
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>

            <nav className="flex flex-col space-y-2 pt-4">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <div
                    key={item.href}
                    className={`transform transition-all duration-300 ${
                      isMobileMenuOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-full opacity-0"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <Link
                      to={item.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-primary/10 to-secondary/10 text-primary"
                          : "text-health-text hover:bg-health-bg-light hover:text-primary"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5" />
                        <div>
                          <div>{item.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {item.description}
                          </div>
                        </div>
                      </div>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </div>
                );
              })}

              {/* Mobile Actions */}
              <div
                className={`flex flex-col space-y-2 pt-4 border-t border-health-border transform transition-all duration-500 ${
                  isMobileMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                }`}
              >
                <Link
                  to="/app/profile"
                  className="flex items-center px-4 py-2 text-sm text-muted-foreground hover:text-health-text"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </Link>
                <Link
                  to="/app/settings"
                  className="flex items-center px-4 py-2 text-sm text-muted-foreground hover:text-health-text"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Link>
                <Button
                  variant="ghost"
                  className="justify-start mx-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
