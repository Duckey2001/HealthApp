import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useLocation } from "react-router-dom";

interface NavigationState {
  currentPage: string;
  breadcrumbs: Array<{
    label: string;
    href?: string;
    active?: boolean;
  }>;
  canGoBack: boolean;
  showFloatingActions: boolean;
  pageTitle: string;
  pageSubtitle?: string;
}

interface NavigationContextType extends NavigationState {
  setPageInfo: (info: Partial<NavigationState>) => void;
  addBreadcrumb: (crumb: { label: string; href?: string }) => void;
  clearBreadcrumbs: () => void;
  toggleFloatingActions: (show: boolean) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined,
);

interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const location = useLocation();
  const [navigationState, setNavigationState] = useState<NavigationState>({
    currentPage: "",
    breadcrumbs: [],
    canGoBack: true,
    showFloatingActions: true,
    pageTitle: "",
    pageSubtitle: undefined,
  });

  // Auto-update current page based on location
  useEffect(() => {
    const path = location.pathname;
    let pageTitle = "";
    let breadcrumbs: Array<{ label: string; href?: string; active?: boolean }> =
      [];

    // Auto-generate page info based on route
    if (path === "/app" || path === "/app/") {
      pageTitle = "Dashboard";
      breadcrumbs = [{ label: "Dashboard", active: true }];
    } else if (path.includes("/find-healthcare")) {
      pageTitle = "Find Healthcare";
      breadcrumbs = [
        { label: "Dashboard", href: "/app" },
        { label: "Find Healthcare", active: true },
      ];
    } else if (path.includes("/ai-chat")) {
      pageTitle = "AI Health Assistant";
      breadcrumbs = [
        { label: "Dashboard", href: "/app" },
        { label: "AI Chat", active: true },
      ];
    } else if (path.includes("/my-appointments")) {
      pageTitle = "My Appointments";
      breadcrumbs = [
        { label: "Dashboard", href: "/app" },
        { label: "My Appointments", active: true },
      ];
    } else if (path.includes("/emergency")) {
      pageTitle = "Emergency";
      breadcrumbs = [
        { label: "Dashboard", href: "/app" },
        { label: "Emergency", active: true },
      ];
    } else if (path.includes("/provider")) {
      pageTitle = "Provider Dashboard";
      breadcrumbs = [{ label: "Provider Dashboard", active: true }];
    }

    setNavigationState((prev) => ({
      ...prev,
      currentPage: path,
      pageTitle,
      breadcrumbs,
      canGoBack: path !== "/" && path !== "/app" && path !== "/provider",
    }));
  }, [location.pathname]);

  const setPageInfo = (info: Partial<NavigationState>) => {
    setNavigationState((prev) => ({ ...prev, ...info }));
  };

  const addBreadcrumb = (crumb: { label: string; href?: string }) => {
    setNavigationState((prev) => ({
      ...prev,
      breadcrumbs: [...prev.breadcrumbs, { ...crumb, active: false }].map(
        (item, index, arr) => ({
          ...item,
          active: index === arr.length - 1,
        }),
      ),
    }));
  };

  const clearBreadcrumbs = () => {
    setNavigationState((prev) => ({ ...prev, breadcrumbs: [] }));
  };

  const toggleFloatingActions = (show: boolean) => {
    setNavigationState((prev) => ({ ...prev, showFloatingActions: show }));
  };

  const value: NavigationContextType = {
    ...navigationState,
    setPageInfo,
    addBreadcrumb,
    clearBreadcrumbs,
    toggleFloatingActions,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}

export default NavigationProvider;
