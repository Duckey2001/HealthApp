/**
 * Shared configuration between web and mobile projects
 */

export const APP_CONFIG = {
  name: "HealthConnect",
  version: "1.0.0",
  api: {
    baseUrl: process.env.API_BASE_URL || "http://localhost:8080",
    timeout: 10000,
  },
  features: {
    realTime: true,
    notifications: true,
    maps: true,
    videoCalls: true,
  },
  auth: {
    tokenKey: "authToken",
    userDataKey: "userData",
  },
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    logout: "/api/auth/logout",
  },
  appointments: {
    list: "/api/appointments",
    create: "/api/appointments",
    update: "/api/appointments/:id",
    delete: "/api/appointments/:id",
  },
  providers: {
    list: "/api/providers",
    details: "/api/providers/:id",
  },
} as const;

export const ERROR_MESSAGES = {
  network: "Network error. Please check your connection.",
  auth: {
    loginFailed: "Login failed. Please check your credentials.",
    registerFailed: "Registration failed. Please try again.",
    sessionExpired: "Session expired. Please login again.",
  },
  booking: {
    failed: "Booking failed. Please try again.",
    unavailable: "Selected time is unavailable.",
  },
  maps: {
    apiKeyError: "Google Maps authentication failed. Please check your API key.",
    loadError: "Failed to load map. Please try again.",
  },
} as const; 