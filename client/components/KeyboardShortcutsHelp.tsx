import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Keyboard, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export function KeyboardShortcutsHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  const shortcuts = [
    {
      keys: ["Alt", "H"],
      description: "Go to Dashboard",
      condition: () => !!user,
    },
    {
      keys: ["Alt", "F"],
      description: "Find Healthcare",
      condition: () => user?.role === "patient",
    },
    {
      keys: ["Alt", "C"],
      description: "AI Chat Assistant",
      condition: () => !!user,
    },
    {
      keys: ["Alt", "A"],
      description: "View Appointments",
      condition: () => !!user,
    },
    {
      keys: ["Alt", "E"],
      description: "Emergency Services",
      condition: () => !!user,
    },
    {
      keys: ["Esc"],
      description: "Go Back",
      condition: () => true,
    },
    {
      keys: ["/"],
      description: "Focus Search",
      condition: () => true,
    },
    {
      keys: ["Shift", "?"],
      description: "Show this help",
      condition: () => true,
    },
  ];

  const availableShortcuts = shortcuts.filter((shortcut) =>
    shortcut.condition(),
  );

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="fixed bottom-20 right-20 z-40 bg-white/90 backdrop-blur-sm shadow-lg border"
          title="Keyboard Shortcuts (Shift + ?)"
        >
          <Keyboard className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Keyboard className="w-5 h-5" />
            <span>Keyboard Shortcuts</span>
          </DialogTitle>
          <DialogDescription>
            Use these keyboard shortcuts to navigate faster through
            HealthConnect+
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {availableShortcuts.map((shortcut, index) => (
            <Card key={index} className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium">{shortcut.description}</p>
                </div>
                <div className="flex items-center space-x-1">
                  {shortcut.keys.map((key, keyIndex) => (
                    <div key={keyIndex} className="flex items-center space-x-1">
                      <Badge
                        variant="outline"
                        className="px-2 py-1 text-xs font-mono"
                      >
                        {key}
                      </Badge>
                      {keyIndex < shortcut.keys.length - 1 && (
                        <span className="text-xs text-muted-foreground">+</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-700">
            💡 <strong>Pro tip:</strong> Press{" "}
            <Badge variant="outline" className="mx-1 text-xs">
              Shift
            </Badge>{" "}
            +{" "}
            <Badge variant="outline" className="mx-1 text-xs">
              ?
            </Badge>{" "}
            anytime to see these shortcuts!
          </p>
        </div>

        <div className="flex justify-end mt-4">
          <Button variant="outline" size="sm" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default KeyboardShortcutsHelp;
