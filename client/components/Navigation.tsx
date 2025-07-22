import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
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
  Zap
} from "lucide-react";
import { useState, useEffect } from "react";

export function Navigation() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasNotifications, setHasNotifications] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      name: "Find Healthcare", 
      href: "/find", 
      icon: MapPin, 
      badge: "200+",
      description: "Discover nearby providers"
    },
    { 
      name: "Book Appointment", 
      href: "/book", 
      icon: Calendar, 
      badge: "New",
      description: "Schedule your visit"
    },
    { 
      name: "AI Assistant", 
      href: "/chat", 
      icon: MessageCircle, 
      badge: "24/7",
      description: "Instant health guidance"
    },
    { 
      name: "Video Calls", 
      href: "/video", 
      icon: Video, 
      badge: "HD",
      description: "Remote consultations"
    },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-health-border shadow-lg' 
        : 'bg-white/95 backdrop-blur-sm border-b border-health-border'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo with Animation */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-health-text group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-5 h-5 text-white group-hover:animate-pulse" fill="currentColor" />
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
                    <Icon className={`w-4 h-4 transition-all duration-300 ${isActive ? 'animate-pulse' : 'group-hover:scale-110'}`} />
                    <span>{item.name}</span>
                    {item.badge && (
                      <Badge 
                        variant="secondary" 
                        className={`text-xs px-1.5 py-0.5 transition-all duration-300 ${
                          isActive ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'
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
              <Button variant="ghost" size="sm" className="relative hover:bg-primary/5 transition-colors">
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
              <span className="text-xs text-green-700 font-medium">All Systems Online</span>
            </div>

            <Button variant="ghost" size="sm" asChild className="hover:bg-primary/5 transition-all duration-300 transform hover:scale-105">
              <Link to="/login">Sign In</Link>
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" asChild>
              <Link to="/register">
                <Zap className="w-4 h-4 mr-2" />
                Get Started
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-health-bg-light transition-all duration-300 transform hover:scale-105"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="relative w-5 h-5">
              <div className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 opacity-0' : 'rotate-0 opacity-100'}`}>
                <Menu className="w-5 h-5" />
              </div>
              <div className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-0 opacity-100' : '-rotate-45 opacity-0'}`}>
                <X className="w-5 h-5" />
              </div>
            </div>
          </button>
        </div>

        {/* Mobile Navigation with Slide Animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 border-t border-health-border">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <div
                    key={item.href}
                    className={`transform transition-all duration-300 ${
                      isMobileMenuOpen 
                        ? 'translate-x-0 opacity-100' 
                        : 'translate-x-full opacity-0'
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
                          <div className="text-xs text-muted-foreground">{item.description}</div>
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
              <div className={`flex flex-col space-y-2 pt-4 border-t border-health-border transform transition-all duration-500 ${
                isMobileMenuOpen 
                  ? 'translate-x-0 opacity-100' 
                  : 'translate-x-full opacity-0'
              }`}>
                <div className="flex items-center justify-between px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Notifications</span>
                  </div>
                  {hasNotifications && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                </div>
                
                <Button variant="ghost" className="justify-start mx-2" asChild>
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <User className="w-4 h-4 mr-2" />
                    Sign In
                  </Link>
                </Button>
                <Button className="justify-start mx-2 bg-gradient-to-r from-primary to-secondary" asChild>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                    <Zap className="w-4 h-4 mr-2" />
                    Get Started Free
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
