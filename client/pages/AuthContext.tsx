import { createContext, useContext, useState, useEffect } from 'react';
import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
  User
} from '@/lib/firebase';

interface AuthContextType {
  currentUser: User | null;
  register: (email: string, password: string, userData: any) => Promise<{ success: boolean; message: string }>;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  sendVerificationEmail: () => Promise<{ success: boolean; message: string }>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const register = async (email: string, password: string, userData: any) => {
    setIsLoading(true);
    clearError();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Send verification email
      await sendEmailVerification(user);

      // Save additional user data to your database
      await saveUserData(user.uid, userData);

      return {
        success: true,
        message: "Account created successfully! Please check your email to verify your account."
      };
    } catch (err) {
      const error = err as Error;
      let message = error.message;
      
      if (error.message.includes('email-already-in-use')) {
        message = "This email is already registered. Please login instead.";
      } else if (error.message.includes('weak-password')) {
        message = "Password should be at least 6 characters";
      }

      setError(message);
      return {
        success: false,
        message
      };
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    clearError();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        await sendEmailVerification(user);
        return {
          success: false,
          message: "Please verify your email first. We've sent you a new verification email."
        };
      }

      // Load additional user data from your database
      const userData = await getUserData(user.uid);
      localStorage.setItem("healthconnect_user", JSON.stringify(userData));

      return { success: true, message: "Login successful!" };
    } catch (err) {
      const error = err as Error;
      let message = error.message;
      
      if (error.message.includes('user-not-found') || error.message.includes('wrong-password')) {
        message = "Invalid email or password";
      } else if (error.message.includes('too-many-requests')) {
        message = "Access temporarily disabled due to many failed attempts. Please try again later or reset your password.";
      }

      setError(message);
      return {
        success: false,
        message
      };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    clearError();
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user exists in your database, if not create a record
      const userData = await getUserData(user.uid) || await createUserFromGoogle(user);
      localStorage.setItem("healthconnect_user", JSON.stringify(userData));

      return true;
    } catch (err) {
      const error = err as Error;
      setError(error.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("healthconnect_user");
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    }
  };

  const resetPassword = async (email: string) => {
    setIsLoading(true);
    clearError();
    try {
      await sendPasswordResetEmail(auth, email);
      return {
        success: true,
        message: "Password reset email sent! Please check your inbox."
      };
    } catch (err) {
      const error = err as Error;
      let message = error.message;
      
      if (error.message.includes('user-not-found')) {
        message = "No account found with this email address";
      }

      setError(message);
      return {
        success: false,
        message
      };
    } finally {
      setIsLoading(false);
    }
  };

  const sendVerificationEmail = async () => {
    if (!auth.currentUser) return {
      success: false,
      message: "No user is currently logged in"
    };

    try {
      await sendEmailVerification(auth.currentUser);
      return {
        success: true,
        message: "Verification email sent! Please check your inbox."
      };
    } catch (err) {
      const error = err as Error;
      setError(error.message);
      return {
        success: false,
        message: error.message
      };
    }
  };

  const clearError = () => setError(null);

  // Helper functions (implement these according to your backend)
  const saveUserData = async (uid: string, userData: any) => {
    // Implement your user data saving logic
    // Example: await db.collection('users').doc(uid).set(userData);
  };

  const getUserData = async (uid: string) => {
    // Implement your user data retrieval logic
    // Example: const doc = await db.collection('users').doc(uid).get();
    // return doc.exists ? doc.data() : null;
    return { role: 'patient' }; // Default role
  };

  const createUserFromGoogle = async (user: User) => {
    const userData = {
      name: user.displayName,
      email: user.email,
      role: 'patient',
      createdAt: new Date().toISOString()
    };
    await saveUserData(user.uid, userData);
    return userData;
  };

  const value = {
    currentUser,
    register,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    sendVerificationEmail,
    isLoading,
    error,
    clearError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
