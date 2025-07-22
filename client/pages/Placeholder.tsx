import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function PlaceholderPage({
  title,
  description,
  icon,
}: PlaceholderPageProps) {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/find":
        return "Find Healthcare Providers";
      case "/book":
        return "Book Appointment";
      case "/chat":
        return "AI Health Assistant";
      case "/video":
        return "Video Consultations";
      case "/login":
        return "Sign In";
      case "/register":
        return "Create Account";
      case "/provider-register":
        return "Provider Registration";
      case "/provider-dashboard":
        return "Provider Dashboard";
      case "/admin":
        return "Admin Portal";
      default:
        return title;
    }
  };

  const getPageDescription = () => {
    switch (location.pathname) {
      case "/find":
        return "Discover healthcare providers near you with real-time locations and services.";
      case "/book":
        return "Schedule appointments with your preferred healthcare providers.";
      case "/chat":
        return "Get instant health guidance from our AI-powered assistant.";
      case "/video":
        return "Connect with doctors through secure video consultations.";
      case "/login":
        return "Access your HealthConnect+ account.";
      case "/register":
        return "Join HealthConnect+ and start your healthcare journey.";
      case "/provider-register":
        return "Register your healthcare practice with HealthConnect+.";
      case "/provider-dashboard":
        return "Manage your practice, appointments, and patients.";
      case "/admin":
        return "Administrative dashboard for platform management.";
      default:
        return description;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              {icon || <Construction className="w-10 h-10 text-white" />}
            </div>
            <CardTitle className="text-3xl font-bold text-health-text mb-4">
              {getPageTitle()}
            </CardTitle>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {getPageDescription()}
            </p>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
              <p className="text-health-text font-medium mb-2">
                🚧 This page is under development
              </p>
              <p className="text-sm text-muted-foreground">
                We're working hard to bring you this feature. Check back soon or
                continue exploring other parts of the platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline" className="border-primary/20">
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
              <Button
                asChild
                className="bg-gradient-to-r from-primary to-secondary"
              >
                <Link to="/find">Start Exploring</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function Placeholder() {
  return (
    <PlaceholderPage
      title="Coming Soon"
      description="This feature is currently under development."
    />
  );
}
