import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BackButton, HomeButton, Breadcrumb } from "@/components/BackButton";
import { useAuth } from "@/contexts/AuthContext";
import { RealTimeStatus } from "@/components/RealTimeStatus";
import { RealTimeNotifications } from "@/components/RealTimeNotifications";
import {
  Heart,
  User,
  LogOut,
  Settings,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backTo?: string;
  backLabel?: string;
  breadcrumbs?: Array<{
    label: string;
    href?: string;
    active?: boolean;
  }>;
  actions?: ReactNode;
  className?: string;
  variant?: "default" | "transparent" | "solid";
}

export function PageHeader({
  title,
  subtitle,
  showBackButton = false,
  backTo,
  backLabel,
  breadcrumbs,
  actions,
  className = "",
  variant = "default",
}: PageHeaderProps) {
  const { user, logout } = useAuth();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const headerStyles = {
    default: "bg-white/80 backdrop-blur-md border-b border-white/20",
    transparent: "bg-transparent",
    solid: "bg-white border-b border-gray-200",
  };

  return (
    <header
      className={`sticky top-0 z-50 ${headerStyles[variant]} ${className}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Navigation */}
          <div className="flex items-center space-x-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hidden sm:block">
                HealthConnect+
              </span>
            </Link>

            {/* Back Button */}
            {showBackButton && (
              <div className="hidden sm:block">
                <BackButton to={backTo} label={backLabel} />
              </div>
            )}

            {/* Mobile Back Button */}
            {showBackButton && (
              <div className="sm:hidden">
                <BackButton to={backTo} label="" showIcon={true} />
              </div>
            )}
          </div>

          {/* Center - Title and Breadcrumbs */}
          <div className="flex-1 flex flex-col items-center justify-center mx-4">
            {breadcrumbs && (
              <div className="hidden md:block mb-1">
                <Breadcrumb items={breadcrumbs} />
              </div>
            )}
            <h1 className="text-lg md:text-xl font-semibold text-health-text text-center truncate max-w-xs md:max-w-md">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-muted-foreground text-center hidden sm:block">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right side - Actions and User Menu */}
          <div className="flex items-center space-x-2">
            {/* Custom Actions */}
            {actions && (
              <div className="hidden sm:flex items-center space-x-2">
                {actions}
              </div>
            )}

            {/* User Menu for Authenticated Users */}
            {user ? (
              <>
                {/* Real-time Status */}
                <div className="hidden lg:block">
                  <RealTimeStatus variant="badge" />
                </div>

                {/* Real-time Notifications */}
                <RealTimeNotifications variant="bell" />

                {/* User Dropdown */}
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="hidden md:block">
                    {user.role === "provider" ? "Provider" : "Patient"}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden sm:block">
                      {user.name.split(" ")[0]}
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:block ml-2">Logout</span>
                  </Button>
                </div>
              </>
            ) : (
              /* Guest Actions */
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="text-health-text hover:text-primary transition-colors font-medium"
                >
                  Sign In
                </Link>
                <Link to="/register">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-secondary"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="sm:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="sm:hidden border-t border-gray-200 py-4 space-y-2">
            {breadcrumbs && (
              <div className="px-2 py-2">
                <Breadcrumb items={breadcrumbs} />
              </div>
            )}
            {subtitle && (
              <p className="text-sm text-muted-foreground px-2">{subtitle}</p>
            )}
            {actions && (
              <div className="px-2 flex flex-wrap gap-2">{actions}</div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default PageHeader;
