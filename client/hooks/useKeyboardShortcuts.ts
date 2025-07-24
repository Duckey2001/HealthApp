import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  action: () => void;
  description: string;
  condition?: () => boolean;
}

export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const shortcuts: KeyboardShortcut[] = [
      {
        key: "h",
        altKey: true,
        action: () =>
          navigate(user?.role === "provider" ? "/provider" : "/app"),
        description: "Go to Dashboard (Alt + H)",
        condition: () => !!user,
      },
      {
        key: "f",
        altKey: true,
        action: () => navigate("/find-healthcare"),
        description: "Find Healthcare (Alt + F)",
        condition: () => user?.role === "patient",
      },
      {
        key: "c",
        altKey: true,
        action: () => navigate("/ai-chat"),
        description: "AI Chat (Alt + C)",
        condition: () => !!user,
      },
      {
        key: "a",
        altKey: true,
        action: () =>
          navigate(
            user?.role === "provider"
              ? "/provider/appointments"
              : "/my-appointments",
          ),
        description: "Appointments (Alt + A)",
        condition: () => !!user,
      },
      {
        key: "e",
        altKey: true,
        action: () => navigate("/emergency"),
        description: "Emergency (Alt + E)",
        condition: () => !!user,
      },
      {
        key: "Escape",
        action: () => window.history.back(),
        description: "Go Back (Esc)",
        condition: () => window.history.length > 1,
      },
      {
        key: "/",
        action: (e) => {
          e.preventDefault();
          // Focus on search input if available
          const searchInput = document.querySelector(
            'input[type="search"], input[placeholder*="search" i]',
          ) as HTMLInputElement;
          if (searchInput) {
            searchInput.focus();
          }
        },
        description: "Focus Search (/)",
      },
      {
        key: "?",
        shiftKey: true,
        action: () => {
          // Show keyboard shortcuts help
          alert(`Keyboard Shortcuts:
          
Alt + H: Dashboard
Alt + F: Find Healthcare
Alt + C: AI Chat  
Alt + A: Appointments
Alt + E: Emergency
Esc: Go Back
/: Focus Search
? : Show this help`);
        },
        description: "Show Help (Shift + ?)",
      },
    ];

    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in input fields
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        // Exception for Escape key - always allow
        if (event.key !== "Escape") {
          return;
        }
      }

      for (const shortcut of shortcuts) {
        const keyMatches = event.key === shortcut.key;
        const ctrlMatches = !shortcut.ctrlKey || event.ctrlKey;
        const altMatches = !shortcut.altKey || event.altKey;
        const shiftMatches = !shortcut.shiftKey || event.shiftKey;
        const conditionMet = !shortcut.condition || shortcut.condition();

        if (
          keyMatches &&
          ctrlMatches &&
          altMatches &&
          shiftMatches &&
          conditionMet
        ) {
          event.preventDefault();
          event.stopPropagation();
          shortcut.action();
          break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate, user]);

  return {
    shortcuts: [
      "Alt + H: Dashboard",
      "Alt + F: Find Healthcare",
      "Alt + C: AI Chat",
      "Alt + A: Appointments",
      "Alt + E: Emergency",
      "Esc: Go Back",
      "/: Focus Search",
      "?: Show Help",
    ],
  };
}

export default useKeyboardShortcuts;
