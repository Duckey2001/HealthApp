import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  User,
  Phone,
  Shield,
  Sparkles,
  Zap,
  Check,
  X,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { register, sendPhoneOtp, verifyPhoneOtp, error, isLoading, clearError } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "patient" as "patient" | "provider",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [smsSent, setSmsSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  useEffect(() => {
    clearError();
  }, [clearError]);

  useEffect(() => {
    // Validate form
    const errors: Record<string, string> = {};

    if (formData.name && formData.name.length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formData.phone && !/^\+?[0-9\s-()]{8,}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }

    if (formData.password && formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      errors.confirmPassword = "Passwords do not match";
    }

    setValidationErrors(errors);

    const requiredFields =
      currentStep === 1
        ? ["name", "email", "phone"]
        : ["name", "email", "phone", "password", "confirmPassword"];

    const hasRequiredFields = requiredFields.every(
      (field) => formData[field as keyof typeof formData],
    );
    const hasNoErrors = Object.keys(errors).length === 0;

    setIsFormValid(
      hasRequiredFields && hasNoErrors && (currentStep === 1 || agreedToTerms),
    );
  }, [formData, currentStep, agreedToTerms]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStep === 1) {
      setCurrentStep(2);
      return;
    }

    if (!isFormValid) {
      return;
    }

    const success = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      role: formData.role,
    });

    if (success) {
      // Try to send SMS OTP for verification if configured
      const sent = await sendPhoneOtp(formData.phone);
      if (sent) {
        setSmsSent(true);
        return;
      }
      // Fall back to email verification only
      navigate("/login", {
        state: {
          message:
            "Registration successful! Please verify your email (if prompted) and then log in.",
          email: formData.email,
          registrationSuccess: true,
        },
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError();
  };

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return { strength: 0, label: "" };
    if (password.length < 6)
      return { strength: 1, label: "Weak", color: "text-red-500" };
    if (password.length < 8)
      return { strength: 2, label: "Fair", color: "text-yellow-500" };
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
      return { strength: 2, label: "Fair", color: "text-yellow-500" };
    return { strength: 3, label: "Strong", color: "text-green-500" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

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
        title="Join HealthConnect+"
        subtitle="Create your account and start your health journey"
        showBackButton={true}
        backTo="/"
        backLabel="Back to Home"
        actions={
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:block">Secure Registration</span>
            </div>
            <Link to="/login">
              <Button variant="outline" size="sm">
                Sign In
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
                Join HealthConnect+
              </CardTitle>
              <p className="text-muted-foreground">
                Create your account and start your health journey
              </p>
            </CardHeader>
          </Card>

          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                currentStep >= 1
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {currentStep > 1 ? <Check className="w-4 h-4" /> : "1"}
            </div>
            <div
              className={`w-8 h-1 rounded-full transition-colors ${
                currentStep > 1 ? "bg-primary" : "bg-gray-200"
              }`}
            ></div>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                currentStep >= 2
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              2
            </div>
          </div>

          {/* Registration Form */}
          <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-2xl animate-slide-up">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Alert */}
                {error && (
                  <Alert className="border-red-200 bg-red-50 animate-shake">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-700">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold text-health-text">
                        Personal Information
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Let's start with your basic details
                      </p>
                    </div>

                    {/* Name Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-health-text font-medium"
                      >
                        Full Name *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            handleInputChange("name", e.target.value)
                          }
                          placeholder="Enter your full name"
                          className={`pl-10 h-12 transition-all duration-300 ${
                            validationErrors.name
                              ? "border-red-300 focus:ring-red-500"
                              : formData.name && !validationErrors.name
                                ? "border-green-300 focus:ring-green-500"
                                : ""
                          }`}
                        />
                        {formData.name && !validationErrors.name && (
                          <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                        )}
                      </div>
                      {validationErrors.name && (
                        <p className="text-red-500 text-sm animate-fade-in">
                          {validationErrors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-health-text font-medium"
                      >
                        Email Address *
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

                    {/* Phone Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-health-text font-medium"
                      >
                        Phone Number *
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          placeholder="+266 XXXX XXXX"
                          className={`pl-10 h-12 transition-all duration-300 ${
                            validationErrors.phone
                              ? "border-red-300 focus:ring-red-500"
                              : formData.phone && !validationErrors.phone
                                ? "border-green-300 focus:ring-green-500"
                                : ""
                          }`}
                        />
                        {formData.phone && !validationErrors.phone && (
                          <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                        )}
                      </div>
                      {validationErrors.phone && (
                        <p className="text-red-500 text-sm animate-fade-in">
                          {validationErrors.phone}
                        </p>
                      )}
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-2">
                      <Label className="text-health-text font-medium">
                        I am a *
                      </Label>
                      <Select
                        value={formData.role}
                        onValueChange={(value) =>
                          handleInputChange("role", value)
                        }
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="patient">
                            Patient - Looking for healthcare
                          </SelectItem>
                          <SelectItem value="provider">
                            Healthcare Provider - Offering services
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Step 2: Security & Terms */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold text-health-text">
                        Security & Privacy
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Create a secure password and agree to our terms
                      </p>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="password"
                        className="text-health-text font-medium"
                      >
                        Password *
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
                          placeholder="Create a strong password"
                          className={`pl-10 pr-10 h-12 transition-all duration-300 ${
                            validationErrors.password
                              ? "border-red-300 focus:ring-red-500"
                              : formData.password && !validationErrors.password
                                ? "border-green-300 focus:ring-green-500"
                                : ""
                          }`}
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

                      {/* Password Strength Indicator */}
                      {formData.password && (
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${
                                  passwordStrength.strength === 1
                                    ? "w-1/3 bg-red-500"
                                    : passwordStrength.strength === 2
                                      ? "w-2/3 bg-yellow-500"
                                      : passwordStrength.strength === 3
                                        ? "w-full bg-green-500"
                                        : "w-0"
                                }`}
                              />
                            </div>
                            <span
                              className={`text-sm font-medium ${passwordStrength.color}`}
                            >
                              {passwordStrength.label}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Password should be at least 6 characters with
                            letters and numbers
                          </div>
                        </div>
                      )}

                      {validationErrors.password && (
                        <p className="text-red-500 text-sm animate-fade-in">
                          {validationErrors.password}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password Field */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="confirmPassword"
                        className="text-health-text font-medium"
                      >
                        Confirm Password *
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={(e) =>
                            handleInputChange("confirmPassword", e.target.value)
                          }
                          placeholder="Confirm your password"
                          className={`pl-10 pr-10 h-12 transition-all duration-300 ${
                            validationErrors.confirmPassword
                              ? "border-red-300 focus:ring-red-500"
                              : formData.confirmPassword &&
                                  !validationErrors.confirmPassword
                                ? "border-green-300 focus:ring-green-500"
                                : ""
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-health-text transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        {formData.confirmPassword &&
                          formData.password === formData.confirmPassword && (
                            <CheckCircle2 className="absolute right-10 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                          )}
                      </div>
                      {validationErrors.confirmPassword && (
                        <p className="text-red-500 text-sm animate-fade-in">
                          {validationErrors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Terms and Conditions */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={agreedToTerms}
                          onChange={(e) => setAgreedToTerms(e.target.checked)}
                          className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                          aria-label="I agree to the Terms of Service and Privacy Policy"
                        />
                        <Label
                          htmlFor="terms"
                          className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                        >
                          I agree to the{" "}
                          <Link
                            to="/terms"
                            className="text-primary hover:text-secondary"
                          >
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link
                            to="/privacy"
                            className="text-primary hover:text-secondary"
                          >
                            Privacy Policy
                          </Link>
                          . I understand that HealthConnect+ will use my
                          information to provide healthcare services.
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex space-x-4">
                  {currentStep === 2 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 h-12"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  )}

                  <Button
                    type="submit"
                    className={`${currentStep === 1 ? "w-full" : "flex-1"} h-12 text-white font-medium transition-all duration-300 transform ${
                      isFormValid && !isLoading
                        ? "bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary shadow-lg hover:shadow-xl hover:scale-105"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                    disabled={!isFormValid || isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating account...
                      </>
                    ) : currentStep === 1 ? (
                      <>
                        Continue
                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Create My Account
                      </>
                    )}
                  </Button>
                </div>

                {/* SMS Verification Step (after register) */}
                {smsSent && (
                  <div className="space-y-4 mt-6">
                    <div id="recaptcha-container" />
                    <Label htmlFor="otp" className="text-health-text font-medium">
                      Enter SMS Code
                    </Label>
                    <Input
                      id="otp"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="6-digit code"
                      className="h-12"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        className="flex-1 h-12"
                        onClick={async () => {
                          const ok = await verifyPhoneOtp(otpCode);
                          if (ok) {
                            navigate("/app");
                          }
                        }}
                        disabled={otpCode.length < 4 || isLoading}
                      >
                        Verify & Continue
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="h-12"
                        onClick={async () => {
                          await sendPhoneOtp(formData.phone);
                        }}
                      >
                        Resend Code
                      </Button>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      If SMS verification is unavailable, check your email for a verification link and then log in.
                    </div>
                  </div>
                )}

                {/* Benefits Preview */}
                {currentStep === 1 && (
                  <div className="pt-6 border-t">
                    <p className="text-center text-sm text-muted-foreground mb-4">
                      What you'll get with HealthConnect+:
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span>Free account forever</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span>24/7 AI health assistant</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span>Easy appointment booking</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span>Video consultations</span>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Sign In Link */}
          <Card className="mt-6 border-0 bg-white/60 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary hover:text-secondary font-medium transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
