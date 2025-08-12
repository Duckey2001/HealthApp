import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import Index from "./Index";
import FindHealthcare from "./FindHealthcare";
import AIChat from "./AIChat";
import VideoCall from "./VideoCall";
import Placeholder from "./Placeholder";
import NotFound from "./NotFound";
import MyAppointments from "./MyAppointments";
import Emergency from "./Emergency";

export default function App() {
  return (
    <Routes>
      {/* Dashboard Home */}
      <Route path="/" element={<Index />} />
      
      {/* Core Features */}
      <Route path="/find-healthcare" element={<FindHealthcare />} />
      <Route path="/ai-chat" element={<AIChat />} />
      <Route path="/video-call" element={<VideoCall />} />
      <Route path="/my-appointments" element={<MyAppointments />} />
      <Route path="/emergency" element={<Emergency />} />
      
      {/* Health Records */}
      <Route path="/medical-history" element={<Placeholder />} />
      <Route path="/prescriptions" element={<Placeholder />} />
      <Route path="/test-results" element={<Placeholder />} />
      <Route path="/health-score" element={<Placeholder />} />
      
      {/* Account Management */}
      <Route path="/profile" element={<Placeholder />} />
      <Route path="/insurance" element={<Placeholder />} />
      <Route path="/billing" element={<Placeholder />} />
      <Route path="/notifications" element={<Placeholder />} />
      <Route path="/settings" element={<Placeholder />} />
      
      {/* Support */}
      <Route path="/help" element={<Placeholder />} />
      <Route path="/support" element={<Placeholder />} />
      <Route path="/downloads" element={<Placeholder />} />
      
      {/* Legacy route redirects */}
      <Route path="/find" element={<FindHealthcare />} />
      <Route path="/chat" element={<AIChat />} />
      <Route path="/video" element={<VideoCall />} />
      <Route path="/appointments" element={<MyAppointments />} />
      <Route path="/book" element={<Placeholder />} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
