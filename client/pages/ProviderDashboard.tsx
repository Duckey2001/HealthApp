import { useState } from "react";
import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/DashboardLayout";

// Import dashboard components
import ProviderHome from "./provider/ProviderHome";
import AppointmentsManager from "./provider/AppointmentsManager";
import PatientRecords from "./provider/PatientRecords";
import VideoConsultations from "./provider/VideoConsultations";
import ServicesManagement from "./provider/ServicesManagement";
import ScheduleManagement from "./provider/ScheduleManagement";
import MessagesCenter from "./provider/MessagesCenter";
import FeedbackReviews from "./provider/FeedbackReviews";
import ReportsAnalytics from "./provider/ReportsAnalytics";
import ClinicProfile from "./provider/ClinicProfile";

export default function ProviderDashboard() {
  const { user } = useAuth();
  const location = useLocation();

  // Redirect if not a provider
  if (user?.role !== "provider") {
    return <Navigate to="/app" replace />;
  }

  // Generate breadcrumbs based on current route
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [
      { label: "Provider Portal", href: "/provider" }
    ];

    if (pathSegments.length > 1) {
      const currentPage = pathSegments[pathSegments.length - 1];
      const pageNames = {
        'appointments': 'Appointments',
        'patients': 'Patient Records',
        'video': 'Video Consultations',
        'services': 'Services',
        'schedule': 'Schedule',
        'messages': 'Messages',
        'reviews': 'Reviews & Feedback',
        'analytics': 'Analytics & Reports',
        'profile': 'Clinic Profile'
      };
      
      const pageName = pageNames[currentPage] || currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
      breadcrumbs.push({ label: pageName, active: true });
    } else {
      breadcrumbs[0].active = true;
    }

    return breadcrumbs;
  };

  return (
    <DashboardLayout breadcrumbs={generateBreadcrumbs()}>
      <Routes>
        <Route path="/" element={<ProviderHome />} />
        <Route path="/appointments" element={<AppointmentsManager />} />
        <Route path="/patients" element={<PatientRecords />} />
        <Route path="/video" element={<VideoConsultations />} />
        <Route path="/services" element={<ServicesManagement />} />
        <Route path="/schedule" element={<ScheduleManagement />} />
        <Route path="/messages" element={<MessagesCenter />} />
        <Route path="/reviews" element={<FeedbackReviews />} />
        <Route path="/analytics" element={<ReportsAnalytics />} />
        <Route path="/profile" element={<ClinicProfile />} />
      </Routes>
    </DashboardLayout>
  );
}
