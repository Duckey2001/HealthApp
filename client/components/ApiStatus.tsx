import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  EyeOff,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

export function ApiStatus() {
  const [showKeys, setShowKeys] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const googleMapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const isGoogleMapsEnabled =
    import.meta.env.VITE_ENABLE_GOOGLE_MAPS === "true";
  const isAiEnabled = import.meta.env.VITE_ENABLE_AI_CHAT === "true";

  const getApiStatus = (key: string | undefined, expectedPrefix: string) => {
    if (!key || key.trim() === "") {
      return { status: "missing", message: "Not configured" };
    }
    if (
      key.includes("demo") ||
      key.includes("your_") ||
      key.includes("replace")
    ) {
      return { status: "demo", message: "Demo key (needs replacement)" };
    }
    if (!key.startsWith(expectedPrefix)) {
      return { status: "invalid", message: "Invalid format" };
    }
    if (expectedPrefix === "AIzaSy" && key.length !== 39) {
      return {
        status: "invalid",
        message: "Invalid length (should be 39 chars)",
      };
    }
    if (expectedPrefix === "sk-" && key.length < 51) {
      return {
        status: "invalid",
        message: "Invalid length (should be 51+ chars)",
      };
    }
    return { status: "valid", message: "Configured correctly" };
  };

  const googleMapsStatus = getApiStatus(googleMapsKey, "AIzaSy");
  const openaiStatus = getApiStatus(openaiKey, "sk-");

  const StatusBadge = ({
    status,
    message,
  }: {
    status: string;
    message: string;
  }) => {
    const variants = {
      valid: {
        color: "bg-green-100 text-green-800 border-green-200",
        icon: CheckCircle2,
      },
      invalid: {
        color: "bg-red-100 text-red-800 border-red-200",
        icon: AlertCircle,
      },
      demo: {
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        icon: AlertCircle,
      },
      missing: { color: "bg-gray-100 text-gray-800 border-gray-200", icon: X },
    };

    const variant =
      variants[status as keyof typeof variants] || variants.missing;
    const Icon = variant.icon;

    return (
      <Badge className={`${variant.color} border flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {message}
      </Badge>
    );
  };

  const maskKey = (key: string | undefined) => {
    if (!key) return "Not set";
    if (showKeys) return key;
    if (key.length > 8) {
      return `${key.substring(0, 6)}...${key.substring(key.length - 4)}`;
    }
    return "***...***";
  };

  if (!isVisible) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-50 bg-white/90 backdrop-blur-sm"
      >
        API Status
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-96 max-w-[calc(100vw-2rem)] z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">
            API Configuration Status
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.reload()}
              className="h-6 w-6 p-0"
            >
              <RefreshCw className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-6 w-6 p-0"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        {/* Google Maps API */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Google Maps API</span>
            <div className="flex items-center gap-2">
              <Badge
                variant={isGoogleMapsEnabled ? "default" : "secondary"}
                className="text-xs"
              >
                {isGoogleMapsEnabled ? "Enabled" : "Disabled"}
              </Badge>
              <StatusBadge
                status={googleMapsStatus.status}
                message={googleMapsStatus.message}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <code className="text-xs bg-gray-100 px-2 py-1 rounded flex-1">
              {maskKey(googleMapsKey)}
            </code>
          </div>
          {googleMapsStatus.status !== "valid" && (
            <div className="text-xs text-gray-600">
              <a
                href="https://console.cloud.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-1"
              >
                Get API Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* OpenAI API */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">OpenAI API</span>
            <div className="flex items-center gap-2">
              <Badge
                variant={isAiEnabled ? "default" : "secondary"}
                className="text-xs"
              >
                {isAiEnabled ? "Enabled" : "Disabled"}
              </Badge>
              <StatusBadge
                status={openaiStatus.status}
                message={openaiStatus.message}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <code className="text-xs bg-gray-100 px-2 py-1 rounded flex-1">
              {maskKey(openaiKey)}
            </code>
          </div>
          {openaiStatus.status !== "valid" && (
            <div className="text-xs text-gray-600">
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline flex items-center gap-1"
              >
                Get API Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-2 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowKeys(!showKeys)}
            className="text-xs"
          >
            {showKeys ? (
              <EyeOff className="w-3 h-3 mr-1" />
            ) : (
              <Eye className="w-3 h-3 mr-1" />
            )}
            {showKeys ? "Hide" : "Show"} Keys
          </Button>
          <div className="text-xs text-gray-500">
            Update .env.local and restart
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ApiStatus;
