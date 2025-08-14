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
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    login, 
    loginWithGoogle, 
    resetPassword,
    error, 
    isLoading, 
    clearError 
  } = useAuth();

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
  const [showSuccessMessage, setShowSuccessMessage] = useState(!!registrationSuccess);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetError, setResetError] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");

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

    const result = await login(formData.email, formData.password);
    if (result.success) {
      // Check user role and redirect accordingly
      const userData = JSON.parse(
        localStorage.getItem("healthconnect_user") || "{}",
      );
      if (userData.role === "provider") {
        navigate("/provider");
      } else {
        navigate("/app");
      }
    } else if (result.message.includes("verify your email")) {
      setNeedsVerification(true);
      setVerificationEmail(formData.email);
      toast({
        title: "Verification Required",
        description: result.message,
        variant: "default",
      });
    } else {
      toast({
        title: "Login Failed",
        description: result.message,
        variant: "destructive",
      });
    }
  };

  const handleGoogleLogin = async () => {
    const ok = await loginWithGoogle();
    if (ok) {
      const userData = JSON.parse(
        localStorage.getItem("healthconnect_user") || "{}",
      );
      if (userData.role === "provider") {
        navigate("/provider");
      } else {
        navigate("/app");
      }
    } else {
      toast({
        title: "Google Login Failed",
        description: error || "Failed to login with Google",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError();
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError("");
    
    if (!resetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
      setResetError("Please enter a valid email address");
      return;
    }

    const result = await resetPassword(resetEmail);
    if (result.success) {
      setResetEmailSent(true);
      toast({
        title: "Email Sent",
        description: result.message,
        variant: "default",
      });
    } else {
      setResetError(result.message);
      toast({
        title: "Password Reset Failed",
        description: result.message,
        variant: "destructive",
      });
    }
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

      {/* Enhanced Header with Navigation */}
      <PageHeader
        title={showResetForm ? "Reset Password" : "Welcome Back"}
        subtitle={showResetForm ? "Enter your email to receive a reset link" : "Sign in to your HealthConnect+ account"}
        showBackButton={true}
        backTo="/"
        backLabel="Back to Home"
        actions={
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:block">Secure Login</span>
            </div>
            <Link to="/register">
              <Button variant="outline" size="sm">
                Create Account
              </Button>
            </Link>
          </div>
        }
      />

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          {/* Welcome Card */}
          <Card className="mb-8 border-0 bg-white/80 backdrop-blur-sm shadow-2xl animate-fade-in">
            <CardHeader className="text-center pb-2">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce">
                <Heart className="w-8 h-8 text-white" fill="currentColor" />
              </div>
              <CardTitle className="text-2xl font-bold text-health-text">
                {showResetForm ? "Reset Password" : "Welcome Back"}
              </CardTitle>
              <p className="text-muted-foreground">
                {showResetForm 
                  ? "We'll send you a link to reset your password"
                  : "Sign in to continue your health journey"}
              </p>
            </CardHeader>
          </Card>

          {showResetForm ? (
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-2xl animate-slide-up">
              <CardContent className="p-8">
                {resetEmailSent ? (
                  <div className="space-y-6 text-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                    <h3 className="text-xl font-semibold">Password Reset Email Sent</h3>
                    <p className="text-muted-foreground">
                      We've sent an email to <span className="font-medium">{resetEmail}</span> with instructions to reset your password.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Didn't receive the email? Check your spam folder or try again.
                    </p>
                    <div className="flex gap-4 pt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setShowResetForm(false);
                          setResetEmailSent(false);
                        }}
                      >
                        Back to Login
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => {
                          setResetEmailSent(false);
                          handlePasswordReset(e as any);
                        }}
                      >
                        Resend Email
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePasswordReset} className="space-y-6">
                    {resetError && (
                      <Alert className="border-red-200 bg-red-50 animate-shake">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-700">
                          {resetError}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="reset-email" className="text-health-text font-medium">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="reset-email"
                          type="email"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="pl-10 h-12"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 text-white font-medium bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary shadow-lg"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        "Send Reset Link"
                      )}
                    </Button>

                    <Button
                      variant="link"
                      className="w-full text-primary hover:text-secondary"
                      onClick={() => setShowResetForm(false)}
                    >
                      Back to Login
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          ) : (
            <>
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

                    {/* Email Verification Required Alert */}
                    {needsVerification && (
                      <Alert className="border-blue-200 bg-blue-50 animate-fade-in">
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                        <AlertDescription>
                          Please verify your email first. We've sent a new verification email to {verificationEmail}.
                          <Button 
                            variant="link" 
                            className="ml-2 p-0 h-auto text-blue-600"
                            onClick={async () => {
                              try {
                                const { sendVerificationEmail } = useAuth();
                                const result = await sendVerificationEmail();
                                if (result.success) {
                                  toast({
                                    title: "Email Sent",
                                    description: result.message,
                                    variant: "default",
                                  });
                                }
                              } catch (error) {
                                toast({
                                  title: "Error",
                                  description: "Failed to resend verification email",
                                  variant: "destructive",
                                });
                              }
                            }}
                          >
                            Resend Email
                          </Button>
                        </AlertDescription>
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
                          aria-label="Remember me"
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
                        onClick={() => setShowResetForm(true)}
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

                    {/* Or divider */}
                    <div className="relative py-2 text-center">
                      <span className="px-2 text-xs text-muted-foreground bg-white/90 relative z-10">
                        or
                      </span>
                      <div className="absolute left-0 right-0 top-1/2 h-px bg-gray-200" />
                    </div>

                    {/* Google Sign-In */}
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-12"
                      onClick={handleGoogleLogin}
                      disabled={isLoading}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 mr-2">
                        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.4 32.6 29 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9z"/>
                        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16.2 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.1 4 9.2 8.5 6.3 14.7z"/>
                        <path fill="#4CAF50" d="M24 44c5.4 0 10.3-2.1 14-5.6l-6.5-5.3C29.4 34.3 26.8 35 24 35c-5 0-9.3-3.2-10.8-7.6l-6.7 5.2C9.3 39.5 16.1 44 24 44z"/>
                        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1 2.9-3.1 5.2-5.7 6.8l.1.1 6.5 5.3c-.5.5 7.8-5.7 7.8-16.2 0-1.3-.1-2.7-.4-3.9z"/>
                      </svg>
                      Continue with Google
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
