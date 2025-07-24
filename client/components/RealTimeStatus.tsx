import { useRealTime } from "@/contexts/RealTimeContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Wifi,
  WifiOff,
  Activity,
  Clock,
  Users,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface RealTimeStatusProps {
  variant?: "badge" | "indicator" | "detailed";
  showDetails?: boolean;
}

export function RealTimeStatus({
  variant = "badge",
  showDetails = false,
}: RealTimeStatusProps) {
  const {
    isConnected,
    connectionStatus,
    activeUsers,
    onlineProviders,
    todayAppointments,
    emergencyAlerts,
    systemStatus,
  } = useRealTime();

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case "connected":
        return <Wifi className="w-4 h-4 text-green-500" />;
      case "connecting":
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />;
      case "disconnected":
      case "error":
      default:
        return <WifiOff className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case "connected":
        return "bg-green-500";
      case "connecting":
        return "bg-yellow-500";
      case "disconnected":
      case "error":
      default:
        return "bg-red-500";
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case "connected":
        return "Live";
      case "connecting":
        return "Connecting";
      case "disconnected":
        return "Offline";
      case "error":
        return "Error";
      default:
        return "Unknown";
    }
  };

  if (variant === "indicator") {
    return (
      <div className="flex items-center space-x-2">
        <div
          className={`w-2 h-2 rounded-full ${getStatusColor()} ${isConnected ? "animate-pulse" : ""}`}
        />
        <span className="text-xs text-muted-foreground">{getStatusText()}</span>
      </div>
    );
  }

  if (variant === "detailed") {
    return (
      <Card className="w-full">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2">
            {getStatusIcon()}
            <span>Real-Time Status</span>
            <Badge
              variant={isConnected ? "default" : "secondary"}
              className="ml-auto"
            >
              {getStatusText()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {activeUsers}
              </div>
              <div className="text-xs text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {onlineProviders}
              </div>
              <div className="text-xs text-muted-foreground">
                Online Providers
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {todayAppointments}
              </div>
              <div className="text-xs text-muted-foreground">
                Today's Appointments
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {emergencyAlerts}
              </div>
              <div className="text-xs text-muted-foreground">
                Emergency Alerts
              </div>
            </div>
          </div>

          <div className="pt-3 border-t">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">System Response:</span>
              <span className="font-medium">{systemStatus.responseTime}ms</span>
            </div>
            <div className="flex items-center justify-between text-xs mt-1">
              <span className="text-muted-foreground">Last Update:</span>
              <span className="font-medium">
                {systemStatus.lastUpdate.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Default badge variant
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 px-2">
          {getStatusIcon()}
          <span className="ml-2 text-xs hidden sm:inline">
            {getStatusText()}
          </span>
          <div
            className={`w-2 h-2 rounded-full ml-2 ${getStatusColor()} ${isConnected ? "animate-pulse" : ""}`}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span className="font-medium">Real-Time Connection</span>
            <Badge variant={isConnected ? "default" : "secondary"}>
              {getStatusText()}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-blue-500" />
              <div>
                <div className="font-medium">{activeUsers}</div>
                <div className="text-xs text-muted-foreground">
                  Active Users
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Stethoscope className="w-4 h-4 text-green-500" />
              <div>
                <div className="font-medium">{onlineProviders}</div>
                <div className="text-xs text-muted-foreground">
                  Online Providers
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-purple-500" />
              <div>
                <div className="font-medium">{todayAppointments}</div>
                <div className="text-xs text-muted-foreground">
                  Appointments
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <div>
                <div className="font-medium">{emergencyAlerts}</div>
                <div className="text-xs text-muted-foreground">
                  Emergency Alerts
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">API Status:</span>
              <div className="flex items-center space-x-1">
                {systemStatus.apiStatus === "online" ? (
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                ) : (
                  <AlertCircle className="w-3 h-3 text-red-500" />
                )}
                <span className="capitalize">{systemStatus.apiStatus}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Response Time:</span>
              <span className="font-medium">{systemStatus.responseTime}ms</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Last Update:</span>
              <span className="font-medium">
                {systemStatus.lastUpdate.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default RealTimeStatus;
