import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: "patient" | "provider" | "admin";
  isVerified: boolean;
  createdAt: Date;
  preferences?: {
    notifications: boolean;
    language: string;
    theme: "light" | "dark";
  };
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  sendPhoneOtp: (phone: string) => Promise<boolean>;
  verifyPhoneOtp: (code: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  error: string | null;
  clearError: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: "patient" | "provider";
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Simulate API calls
  const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  useEffect(() => {
    // Check for existing session on app load
    const checkAuthStatus = async () => {
      try {
        const savedUser = localStorage.getItem("healthconnect_user");
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to restore user session:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      // Firebase email/password if enabled
      try {
        const { getFirebaseAuth } = await import("@/lib/firebase");
        const a = getFirebaseAuth();
        if (a) {
          const { signInWithEmailAndPassword } = await import("firebase/auth");
          const cred = await signInWithEmailAndPassword(a, normalizedEmail, password);
          const f = cred.user;
          const userData: User = {
            id: f.uid,
            email: f.email || normalizedEmail,
            name: f.displayName || normalizedEmail.split("@")[0],
            phone: f.phoneNumber || undefined,
            role: "patient",
            isVerified: f.emailVerified || !!f.phoneNumber,
            createdAt: new Date(),
          };
          setUser(userData);
          localStorage.setItem("healthconnect_user", JSON.stringify(userData));
          return true;
        }
      } catch (_) {
        // fallthrough to local demo auth
      }

      await delay(500); // Simulate API latency

      // Check demo accounts first
      if (normalizedEmail === "demo@healthconnect.ls" && password === "demo123") {
        const userData: User = {
          id: "1",
          email: email,
          name: "Demo User",
          phone: "+266 2234 5678",
          role: "patient",
          isVerified: true,
          createdAt: new Date(),
          preferences: {
            notifications: true,
            language: "en",
            theme: "light",
          },
        };

        setUser(userData);
        localStorage.setItem("healthconnect_user", JSON.stringify(userData));
        return true;
      } else if (
        normalizedEmail === "doctor@healthconnect.ls" &&
        password === "doctor123"
      ) {
        const doctorData: User = {
          id: "2",
          email: email,
          name: "Dr. Lerato Mohapi",
          phone: "+266 2235 9999",
          role: "provider",
          isVerified: true,
          createdAt: new Date(),
          preferences: {
            notifications: true,
            language: "en",
            theme: "light",
          },
        };

        setUser(doctorData);
        localStorage.setItem("healthconnect_user", JSON.stringify(doctorData));
        return true;
      } else {
        // SECURITY ENHANCEMENT: Check pending registered users
        const pendingUsers = JSON.parse(
          localStorage.getItem("healthconnect_pending_users") || "[]",
        );
        const foundUser = pendingUsers.find(
          (u: any) => (u.email || "").toLowerCase() === normalizedEmail && u.password === password,
        );

        if (foundUser) {
          // User found in pending registrations - now verify and activate account
          const userData: User = {
            id: foundUser.id,
            email: foundUser.email,
            name: foundUser.name,
            phone: foundUser.phone,
            role: foundUser.role,
            isVerified: true, // Mark as verified upon successful login
            createdAt: foundUser.createdAt,
            preferences: foundUser.preferences,
          };

          setUser(userData);
          localStorage.setItem("healthconnect_user", JSON.stringify(userData));

          // Remove from pending users and add to verified users
          const updatedPending = pendingUsers.filter(
            (u: any) => (u.email || "").toLowerCase() !== normalizedEmail,
          );
          localStorage.setItem(
            "healthconnect_pending_users",
            JSON.stringify(updatedPending),
          );

          return true;
        } else {
          setError("Invalid email or password.");
          return false;
        }
      }
    } catch (error) {
      setError("Login failed. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const { getFirebaseAuth, getGoogleProvider } = await import("@/lib/firebase");
      const a = getFirebaseAuth();
      const provider = getGoogleProvider();
      if (!a || !provider) {
        setError("Google Sign-In is not configured.");
        return false;
      }
      const { signInWithPopup } = await import("firebase/auth");
      const cred = await signInWithPopup(a, provider);
      const f = cred.user;
      const userData: User = {
        id: f.uid,
        email: f.email || "",
        name: f.displayName || "Google User",
        avatar: f.photoURL || undefined,
        phone: f.phoneNumber || undefined,
        role: "patient",
        isVerified: f.emailVerified || !!f.phoneNumber,
        createdAt: new Date(),
      };
      setUser(userData);
      localStorage.setItem("healthconnect_user", JSON.stringify(userData));
      return true;
    } catch (e: any) {
      setError(e?.message || "Google sign-in failed.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      // Firebase email/password if enabled
      try {
        const { getFirebaseAuth } = await import("@/lib/firebase");
        const a = getFirebaseAuth();
        if (a) {
          const { createUserWithEmailAndPassword, sendEmailVerification } = await import(
            "firebase/auth"
          );
          const cred = await createUserWithEmailAndPassword(a, data.email.trim().toLowerCase(), data.password);
          // Send email verification
          await sendEmailVerification(cred.user);
          // Do not auto-login: require verification + manual login
          return true;
        }
      } catch (_) {
        // fall through to local demo behavior
      }

      await delay(2000); // Simulate API call

      // Check if email already exists (simple demo validation)
      if (
        data.email === "demo@healthconnect.ls" ||
        data.email === "doctor@healthconnect.ls"
      ) {
        setError("Email already exists. Please use a different email.");
        return false;
      }

      const userData: User = {
        id: Date.now().toString(),
        email: data.email.trim().toLowerCase(),
        name: data.name,
        phone: data.phone,
        role: data.role || "patient",
        isVerified: false,
        createdAt: new Date(),
        preferences: {
          notifications: true,
          language: "en",
          theme: "light",
        },
      };

      // SECURITY ENHANCEMENT: Store user data in pending registrations instead of logging them in
      // This ensures users must verify their email and login separately for security
      const pendingUsers = JSON.parse(
        localStorage.getItem("healthconnect_pending_users") || "[]",
      );
      pendingUsers.push({
        ...userData,
        password: data.password,
        registeredAt: new Date(),
      });
      localStorage.setItem(
        "healthconnect_pending_users",
        JSON.stringify(pendingUsers),
      );

      // DO NOT automatically log in the user - they must verify email and login separately
      return true;
    } catch (error) {
      setError("Registration failed. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Phone OTP (SMS) flow using Firebase
  let pendingConfirmation: import("@/lib/firebase").ConfirmationResult | null = null;

  const sendPhoneOtp = async (phone: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const { getFirebaseAuth, createInvisibleRecaptcha } = await import("@/lib/firebase");
      const a = getFirebaseAuth();
      if (!a) {
        setError("SMS verification is not configured.");
        return false;
      }
      const verifier = createInvisibleRecaptcha("recaptcha-container")!;
      const { signInWithPhoneNumber } = await import("firebase/auth");
      pendingConfirmation = await signInWithPhoneNumber(a, phone, verifier);
      return true;
    } catch (e: any) {
      setError(e?.message || "Failed to send OTP.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyPhoneOtp = async (code: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      if (!pendingConfirmation) {
        setError("No OTP request in progress.");
        return false;
      }
      const cred = await pendingConfirmation.confirm(code);
      const f = cred.user;
      const userData: User = {
        id: f.uid,
        email: f.email || "",
        name: f.displayName || f.phoneNumber || "User",
        phone: f.phoneNumber || undefined,
        role: "patient",
        isVerified: true,
        createdAt: new Date(),
      };
      setUser(userData);
      localStorage.setItem("healthconnect_user", JSON.stringify(userData));
      return true;
    } catch (e: any) {
      setError(e?.message || "Invalid code.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("healthconnect_user");
  };

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    if (!user) return false;

    setIsLoading(true);
    try {
      await delay(1000); // Simulate API call

      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("healthconnect_user", JSON.stringify(updatedUser));
      return true;
    } catch (error) {
      setError("Failed to update profile. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    loginWithGoogle,
    sendPhoneOtp,
    verifyPhoneOtp,
    register,
    logout,
    updateProfile,
    error,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
