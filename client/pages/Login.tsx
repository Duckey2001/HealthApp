import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import {
  Heart,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Zap,
  Shield,
  Sparkles,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, error, isLoading, clearError } = useAuth();

  // Handle registration success state
  const registrationSuccess = location.state?.registrationSuccess;
  const successMessage = location.state?.message;
  const prefillEmail = location.state?.email || "";

  const [formData, setFormData] = useState({
    email: prefillEmail,
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] =
    useState(!!registrationSuccess);

  useEffect(() => {
    clearError();
  }, [clearError]);

  useEffect(() => {
    // Validate form
    const errors: Record<string, string> = {};

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formData.password && formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setValidationErrors(errors);
    setIsFormValid(
      formData.email.length > 0 &&
        formData.password.length > 0 &&
        Object.keys(errors).length === 0,
    );
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid) return;

    const success = await login(formData.email, formData.password);
    if (success) {
      // Check user role and redirect accordingly
      const userData = JSON.parse(
        localStorage.getItem("healthconnect_user") || "{}",
      );
      if (userData.role === "provider") {
        navigate("/provider");
      } else {
        navigate("/app");
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/20 to-health-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <Button variant="ghost" size="sm" className="mr-2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                HealthConnect+
              </span>
            </Link>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Secure Login</span>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          {/* Welcome Card */}
          <Card className="mb-8 border-0 bg-white/80 backdrop-blur-sm shadow-2xl animate-fade-in">
            <CardHeader className="text-center pb-2">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce">
                <Heart className="w-8 h-8 text-white" fill="currentColor" />
              </div>
              <CardTitle className="text-2xl font-bold text-health-text">
                Welcome Back
              </CardTitle>
              <p className="text-muted-foreground">
                Sign in to continue your health journey
              </p>
            </CardHeader>
          </Card>

          {/* Demo Credentials */}
          <Card className="mb-6 border-0 bg-gradient-to-r from-blue-50 to-green-50 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm text-health-text">
                  Demo Credentials
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center p-2 bg-white/50 rounded">
                  <span className="text-muted-foreground">Patient:</span>
                  <code className="text-primary">
                    demo@healthconnect.ls / demo123
                  </code>
                </div>
                <div className="flex justify-between items-center p-2 bg-white/50 rounded">
                  <span className="text-muted-foreground">Doctor:</span>
                  <code className="text-primary">
                    doctor@healthconnect.ls / doctor123
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Login Form */}
          <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-2xl animate-slide-up">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Registration Success Alert */}
                {showSuccessMessage && successMessage && (
                  <Alert className="border-green-200 bg-green-50 animate-fade-in">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-700">
                      {successMessage}
                    </AlertDescription>
                    <button
                      onClick={() => setShowSuccessMessage(false)}
                      className="absolute top-2 right-2 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </Alert>
                )}

                {/* Error Alert */}
                {error && (
                  <Alert className="border-red-200 bg-red-50 animate-shake">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-700">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Email Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-health-text font-medium"
                  >
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder="your.email@example.com"
                      className={`pl-10 h-12 transition-all duration-300 ${
                        validationErrors.email
                          ? "border-red-300 focus:ring-red-500"
                          : formData.email && !validationErrors.email
                            ? "border-green-300 focus:ring-green-500"
                            : ""
                      }`}
                      disabled={isLoading}
                    />
                    {formData.email && !validationErrors.email && (
                      <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                    )}
                  </div>
                  {validationErrors.email && (
                    <p className="text-red-500 text-sm animate-fade-in">
                      {validationErrors.email}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-health-text font-medium"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      placeholder="Enter your password"
                      className={`pl-10 pr-10 h-12 transition-all duration-300 ${
                        validationErrors.password
                          ? "border-red-300 focus:ring-red-500"
                          : formData.password && !validationErrors.password
                            ? "border-green-300 focus:ring-green-500"
                            : ""
                      }`}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-health-text transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {validationErrors.password && (
                    <p className="text-red-500 text-sm animate-fade-in">
                      {validationErrors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="remember"
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <Label
                      htmlFor="remember"
                      className="text-sm text-muted-foreground"
                    >
                      Remember me
                    </Label>
                  </div>
                  <Button
                    variant="link"
                    className="text-sm text-primary hover:text-secondary p-0"
                  >
                    Forgot password?
                  </Button>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className={`w-full h-12 text-white font-medium transition-all duration-300 transform ${
                    isFormValid && !isLoading
                      ? "bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary shadow-lg hover:shadow-xl hover:scale-105"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!isFormValid || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Sign In to HealthConnect+
                    </>
                  )}
                </Button>

                {/* Features Preview */}
                <div className="pt-6 border-t">
                  <p className="text-center text-sm text-muted-foreground mb-4">
                    Once you sign in, you'll have access to:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>Find Healthcare</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>Book Appointments</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>AI Health Assistant</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>Video Consultations</span>
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Sign Up Link */}
          <Card className="mt-6 border-0 bg-white/60 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-primary hover:text-secondary font-medium transition-colors"
                >
                  Create one now
                </Link>
              </p>
              <Badge className="mt-2 bg-green-100 text-green-700 hover:bg-green-200">
                ✨ It's free and takes less than 2 minutes
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
