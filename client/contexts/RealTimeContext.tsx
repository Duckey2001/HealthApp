import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useAuth } from "./AuthContext";

interface RealTimeData {
  // Live statistics
  activeUsers: number;
  onlineProviders: number;
  todayAppointments: number;
  emergencyAlerts: number;

  // Live provider data
  providersStatus: Record<
    string,
    {
      id: string;
      name: string;
      status: "online" | "busy" | "offline";
      currentPatients: number;
      waitTime: number;
      lastUpdate: Date;
    }
  >;

  // Live appointments
  upcomingAppointments: Array<{
    id: string;
    patientName: string;
    providerName: string;
    time: Date;
    status: "scheduled" | "in-progress" | "completed" | "cancelled";
    urgency: "low" | "medium" | "high" | "emergency";
  }>;

  // Live notifications
  notifications: Array<{
    id: string;
    type: "appointment" | "emergency" | "system" | "message";
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    priority: "low" | "medium" | "high";
  }>;

  // Live chat messages
  chatMessages: Array<{
    id: string;
    senderId: string;
    senderName: string;
    message: string;
    timestamp: Date;
    type: "text" | "image" | "emergency";
  }>;

  // System status
  systemStatus: {
    apiStatus: "online" | "offline" | "degraded";
    lastUpdate: Date;
    responseTime: number;
  };
}

interface RealTimeContextType extends RealTimeData {
  isConnected: boolean;
  connectionStatus: "connecting" | "connected" | "disconnected" | "error";
  subscribe: (channel: string) => void;
  unsubscribe: (channel: string) => void;
  sendMessage: (channel: string, data: any) => void;
  markNotificationRead: (id: string) => void;
  addNotification: (
    notification: Omit<
      RealTimeData["notifications"][0],
      "id" | "timestamp" | "read"
    >,
  ) => void;
}

const RealTimeContext = createContext<RealTimeContextType | undefined>(
  undefined,
);

interface RealTimeProviderProps {
  children: ReactNode;
}

export function RealTimeProvider({ children }: RealTimeProviderProps) {
  const { user } = useAuth();
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected" | "error"
  >("disconnected");
  const [subscribedChannels, setSubscribedChannels] = useState<Set<string>>(
    new Set(),
  );

  const [realTimeData, setRealTimeData] = useState<RealTimeData>({
    activeUsers: 0,
    onlineProviders: 0,
    todayAppointments: 0,
    emergencyAlerts: 0,
    providersStatus: {},
    upcomingAppointments: [],
    notifications: [],
    chatMessages: [],
    systemStatus: {
      apiStatus: "online",
      lastUpdate: new Date(),
      responseTime: 45,
    },
  });

  // Initialize mock real-time data
  useEffect(() => {
    // Generate initial mock data
    const mockData: RealTimeData = {
      activeUsers: 1247,
      onlineProviders: 23,
      todayAppointments: 156,
      emergencyAlerts: 2,
      providersStatus: {
        "1": {
          id: "1",
          name: "Queen 'Mamohato Memorial Hospital",
          status: "online",
          currentPatients: 12,
          waitTime: 15,
          lastUpdate: new Date(),
        },
        "2": {
          id: "2",
          name: "Maluti Adventist Hospital",
          status: "busy",
          currentPatients: 8,
          waitTime: 35,
          lastUpdate: new Date(),
        },
        "3": {
          id: "3",
          name: "Ha Abia Health Centre",
          status: "online",
          currentPatients: 3,
          waitTime: 10,
          lastUpdate: new Date(),
        },
      },
      upcomingAppointments: [
        {
          id: "1",
          patientName: "Thabo Mofolo",
          providerName: "Dr. Lerato Mohapi",
          time: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
          status: "scheduled",
          urgency: "medium",
        },
        {
          id: "2",
          patientName: "Nomsa Letuka",
          providerName: "Dr. Mpho Molefe",
          time: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
          status: "scheduled",
          urgency: "high",
        },
      ],
      notifications: [
        {
          id: "1",
          type: "appointment",
          title: "Appointment Reminder",
          message: "Your appointment with Dr. Lerato is in 30 minutes",
          timestamp: new Date(),
          read: false,
          priority: "high",
        },
        {
          id: "2",
          type: "system",
          title: "System Update",
          message: "New features available in your dashboard",
          timestamp: new Date(Date.now() - 10 * 60 * 1000),
          read: false,
          priority: "low",
        },
      ],
      chatMessages: [],
      systemStatus: {
        apiStatus: "online",
        lastUpdate: new Date(),
        responseTime: 45,
      },
    };

    setRealTimeData(mockData);
  }, []);

  // Simulate WebSocket connection (replace with real WebSocket in production)
  useEffect(() => {
    if (!user) return;

    setConnectionStatus("connecting");

    // Simulate connection establishment
    const connectTimer = setTimeout(() => {
      setConnectionStatus("connected");

      // Start simulating real-time updates
      const updateInterval = setInterval(() => {
        setRealTimeData((prev) => ({
          ...prev,
          activeUsers: prev.activeUsers + Math.floor(Math.random() * 10 - 5),
          onlineProviders: Math.max(
            15,
            prev.onlineProviders + Math.floor(Math.random() * 4 - 2),
          ),
          todayAppointments:
            prev.todayAppointments + Math.floor(Math.random() * 3),
          systemStatus: {
            ...prev.systemStatus,
            lastUpdate: new Date(),
            responseTime: 30 + Math.floor(Math.random() * 50),
          },
        }));
      }, 5000); // Update every 5 seconds

      // Simulate provider status updates
      const providerUpdateInterval = setInterval(() => {
        setRealTimeData((prev) => {
          const updatedProviders = { ...prev.providersStatus };
          Object.keys(updatedProviders).forEach((id) => {
            const provider = updatedProviders[id];
            provider.currentPatients = Math.max(
              0,
              provider.currentPatients + Math.floor(Math.random() * 3 - 1),
            );
            provider.waitTime = Math.max(
              5,
              provider.waitTime + Math.floor(Math.random() * 10 - 5),
            );
            provider.lastUpdate = new Date();

            // Randomly change status
            if (Math.random() < 0.1) {
              const statuses: Array<"online" | "busy" | "offline"> = [
                "online",
                "busy",
                "offline",
              ];
              provider.status =
                statuses[Math.floor(Math.random() * statuses.length)];
            }
          });

          return {
            ...prev,
            providersStatus: updatedProviders,
          };
        });
      }, 10000); // Update every 10 seconds

      // Simulate new notifications
      const notificationInterval = setInterval(() => {
        if (Math.random() < 0.3) {
          // 30% chance every 30 seconds
          const notifications = [
            {
              type: "appointment" as const,
              title: "Appointment Update",
              message: "Your appointment has been confirmed",
              priority: "medium" as const,
            },
            {
              type: "system" as const,
              title: "Health Tip",
              message: "Remember to stay hydrated today!",
              priority: "low" as const,
            },
            {
              type: "emergency" as const,
              title: "Emergency Alert",
              message: "Emergency services are experiencing high volume",
              priority: "high" as const,
            },
          ];

          const newNotification =
            notifications[Math.floor(Math.random() * notifications.length)];
          addNotification(newNotification);
        }
      }, 30000); // Check every 30 seconds

      return () => {
        clearInterval(updateInterval);
        clearInterval(providerUpdateInterval);
        clearInterval(notificationInterval);
      };
    }, 1000);

    return () => {
      clearTimeout(connectTimer);
      setConnectionStatus("disconnected");
    };
  }, [user]);

  const subscribe = (channel: string) => {
    setSubscribedChannels((prev) => new Set([...prev, channel]));
    // In real implementation, send subscribe message to WebSocket
  };

  const unsubscribe = (channel: string) => {
    setSubscribedChannels((prev) => {
      const newSet = new Set(prev);
      newSet.delete(channel);
      return newSet;
    });
    // In real implementation, send unsubscribe message to WebSocket
  };

  const sendMessage = (channel: string, data: any) => {
    // In real implementation, send message through WebSocket
    console.log("Sending message to channel:", channel, data);
  };

  const markNotificationRead = (id: string) => {
    setRealTimeData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    }));
  };

  const addNotification = (
    notification: Omit<
      RealTimeData["notifications"][0],
      "id" | "timestamp" | "read"
    >,
  ) => {
    const newNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };

    setRealTimeData((prev) => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications.slice(0, 9)], // Keep max 10 notifications
    }));
  };

  const value: RealTimeContextType = {
    ...realTimeData,
    isConnected: connectionStatus === "connected",
    connectionStatus,
    subscribe,
    unsubscribe,
    sendMessage,
    markNotificationRead,
    addNotification,
  };

  return (
    <RealTimeContext.Provider value={value}>
      {children}
    </RealTimeContext.Provider>
  );
}

export function useRealTime() {
  const context = useContext(RealTimeContext);
  if (context === undefined) {
    throw new Error("useRealTime must be used within a RealTimeProvider");
  }
  return context;
}

export default RealTimeProvider;
