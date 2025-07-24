import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, ChevronLeft } from "lucide-react";

interface BackButtonProps {
  to?: string;
  label?: string;
  variant?: "default" | "ghost" | "outline";
  size?: "sm" | "default" | "lg";
  showIcon?: boolean;
  fallbackTo?: string;
  className?: string;
}

export function BackButton({
  to,
  label = "Back",
  variant = "ghost",
  size = "sm",
  showIcon = true,
  fallbackTo = "/",
  className = "",
}: BackButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (to) {
      navigate(to);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleBack}
      className={`flex items-center space-x-2 ${className}`}
    >
      {showIcon && <ArrowLeft className="w-4 h-4" />}
      <span>{label}</span>
    </Button>
  );
}

interface HomeButtonProps {
  variant?: "default" | "ghost" | "outline";
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function HomeButton({
  variant = "ghost",
  size = "sm",
  className = "",
}: HomeButtonProps) {
  const navigate = useNavigate();

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => navigate("/")}
      className={`flex items-center space-x-2 ${className}`}
    >
      <Home className="w-4 h-4" />
      <span>Home</span>
    </Button>
  );
}

interface BreadcrumbProps {
  items: Array<{
    label: string;
    href?: string;
    active?: boolean;
  }>;
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  const navigate = useNavigate();

  return (
    <nav className={`flex items-center space-x-2 text-sm ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          {index > 0 && (
            <ChevronLeft className="w-3 h-3 text-muted-foreground rotate-180" />
          )}
          {item.href && !item.active ? (
            <button
              onClick={() => navigate(item.href!)}
              className="text-primary hover:text-secondary transition-colors"
            >
              {item.label}
            </button>
          ) : (
            <span
              className={
                item.active
                  ? "text-foreground font-medium"
                  : "text-muted-foreground"
              }
            >
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

export default BackButton;
