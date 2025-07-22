import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary/5 to-secondary/5 border-t border-health-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                HealthConnect+
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting you to quality healthcare across Lesotho. Find, book,
              and consult with healthcare providers easily.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Serving all districts of Lesotho</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-health-text">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/find"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Find Healthcare
                </Link>
              </li>
              <li>
                <Link
                  to="/book"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  to="/chat"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  AI Health Assistant
                </Link>
              </li>
              <li>
                <Link
                  to="/video"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Video Consultations
                </Link>
              </li>
            </ul>
          </div>

          {/* For Healthcare Providers */}
          <div className="space-y-4">
            <h3 className="font-semibold text-health-text">For Providers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/provider-register"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Register Your Practice
                </Link>
              </li>
              <li>
                <Link
                  to="/provider-dashboard"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Provider Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-health-text">Support</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+266 2234 5678</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>support@healthconnect.ls</span>
              </div>
              <div className="space-y-2">
                <Link
                  to="/help"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Help Center
                </Link>
                <Link
                  to="/privacy"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-health-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 HealthConnect+. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Made with ❤️ for the people of Lesotho
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
