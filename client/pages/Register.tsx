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
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";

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
  const [verificationStatus, setVerificationStatus] = useState<"idle" | "verifying" | "success" | "error">("idle");

  useEffect(() => {
    clearError();
  }, [clearError]);

  useEffect(() => {
    // Validate form
    const errors: Record<string, string> = {};

    if (formData.name && formData.name.length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    if (formData.email && !!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formData.phone && !/^\d{10,15}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }

    if (formData.password) {
      if (formData.password.length < 8) {
        errors.password = "Password must be at least 8 characters";
      } else if (!/[A-Z]/.test(formData.password)) {
        errors.password = "Password must contain at least one uppercase letter";
      } else if (!/[a-z]/.test(formData.password)) {
        errors.password = "Password must contain at least one lowercase letter";
      } else if (!/[0-9]/.test(formData.password)) {
        errors.password = "Password must contain at least one number";
      } else if (!/[^A-Za-z0-9]/.test(formData.password)) {
        errors.password = "Password must contain at least one special character";
      }
    }

    if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    setValidationErrors(errors);
    setIsFormValid(
      Object.keys(errors).length === 0 &&
      formData.name !== "" &&
      formData.email !== "" &&
      formData.phone !== "" &&
      formData.password !== "" &&
      formData.confirmPassword !== "" &&
      formData.role !== "" &&
      agreedToTerms
    );
  }, [formData, agreedToTerms]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (value: "patient" | "provider") => {
    setFormData((prev) => ({ ...prev, role: value }));
  };

  const handleSendOtp = async () => {
    try {
      await sendPhoneOtp(formData.phone);
      setSmsSent(true);
      toast.success("Verification code sent to your phone");
    } catch (err) {
      toast.error("Failed to send verification code");
    }
  };

  const handleVerifyOtp = async () => {
    setVerificationStatus("verifying");
    try {
      await verifyPhoneOtp(formData.phone, otpCode);
      setVerificationStatus("success");
      toast.success("Phone number verified successfully");
      setTimeout(() => setCurrentStep(3), 1000);
    } catch (err) {
      setVerificationStatus("error");
      toast.error("Invalid verification code");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    try {
      await register(formData);
      toast.success("Registration successful! Welcome to our platform.");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Registration failed. Please try again.");
    }
  };

  const steps = [
    { id: 1, name: "Account Information" },
    { id: 2, name: "Phone Verification" },
    { id: 3, name: "Complete Registration" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <PageHeader
        title="Create an Account"
        description="Join our platform to access personalized healthcare services"
        icon={<Heart className="w-8 h-8 text-primary" />}
      />

      <div className="mb-8">
        <nav className="flex items-center justify-center">
          <ol className="flex items-center space-x-4">
            {steps.map((step) => (
              <li key={step.id} className="flex items-center">
                {step.id < currentStep ? (
                  <Badge variant="default" className="rounded-full">
                    <Check className="w-4 h-4" />
                  </Badge>
                ) : step.id === currentStep ? (
                  <Badge variant="secondary" className="rounded-full">
                    {step.id}
                  </Badge>
                ) : (
                  <Badge variant="outline" className="rounded-full">
                    {step.id}
                  </Badge>
                )}
                <span
                  className={`ml-2 ${step.id === currentStep ? "font-medium text-primary" : "text-muted-foreground"}`}
                >
                  {step.name}
                </span>
                {step.id < steps.length && (
                  <span className="mx-2 text-muted-foreground">/</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                    <User className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  </div>
                  {validationErrors.name && (
                    <Alert variant="destructive" className="p-2">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{validationErrors.name}</AlertDescription>
                    </Alert>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">I am a</Label>
                  <Select
                    value={formData.role}
                    onValueChange={handleRoleChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="patient">Patient</SelectItem>
                      <SelectItem value="provider">Healthcare Provider</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                  />
                  <Mail className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {validationErrors.email && (
                  <Alert variant="destructive" className="p-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{validationErrors.email}</AlertDescription>
                  </Alert>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="1234567890"
                  />
                  <Phone className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {validationErrors.phone && (
                  <Alert variant="destructive" className="p-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{validationErrors.phone}</AlertDescription>
                  </Alert>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                    />
                    <Lock className="absolute right-10 top-3 h-4 w-4 text-muted-foreground" />
                    <button
                      type="button"
                      className="absolute right-3 top-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                  {validationErrors.password && (
                    <Alert variant="destructive" className="p-2">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{validationErrors.password}</AlertDescription>
                    </Alert>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                    />
                    <Shield className="absolute right-10 top-3 h-4 w-4 text-muted-foreground" />
                    <button
                      type="button"
                      className="absolute right-3 top-3"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                  {validationErrors.confirmPassword && (
                    <Alert variant="destructive" className="p-2">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{validationErrors.confirmPassword}</AlertDescription>
                    </Alert>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                  I agree to the{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => navigate("/")}
                  type="button"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
                <Button
                  onClick={() => setCurrentStep(2)}
                  disabled={!isFormValid}
                  type="button"
                >
                  Continue
                  <Sparkles className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Phone Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <Alert>
                <AlertDescription>
                  We've sent a 6-digit verification code to {formData.phone}.
                  Please enter it below to verify your phone number.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  name="otp"
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  maxLength={6}
                />
              </div>

              <div className="flex flex-col space-y-4">
                <Button
                  onClick={handleVerifyOtp}
                  disabled={otpCode.length !== 6 || verificationStatus === "verifying"}
                >
                  {verificationStatus === "verifying" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify Phone
                      <CheckCircle2 className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                {verificationStatus === "error" && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Invalid verification code. Please try again.
                    </AlertDescription>
                  </Alert>
                )}

                <Button
                  variant="outline"
                  onClick={handleSendOtp}
                  disabled={smsSent}
                >
                  {smsSent ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Code Sent
                    </>
                  ) : (
                    <>
                      Resend Code
                      <Mail className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => setCurrentStep(1)}
                  className="text-muted-foreground"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Account Information
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Complete Registration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <Alert variant="success">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>
                  Your phone number has been verified successfully!
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Name</p>
                    <p className="text-muted-foreground">{formData.name}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep(1)}
                  >
                    Edit
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">{formData.email}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep(1)}
                  >
                    Edit
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground">{formData.phone}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="success">
                      <Check className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentStep(2)}
                    >
                      Edit
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Account Type</p>
                    <p className="text-muted-foreground capitalize">
                      {formData.role}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep(1)}
                  >
                    Edit
                  </Button>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(2)}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button onClick={handleSubmit} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Complete Registration
                      <Sparkles className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="text-primary hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
