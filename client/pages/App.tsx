import { Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Index from "./Index";
import FindHealthcare from "./FindHealthcare";
import AIChat from "./AIChat";
import VideoCall from "./VideoCall";
import Placeholder from "./Placeholder";
import NotFound from "./NotFound";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/find" element={<FindHealthcare />} />
          <Route path="/book" element={<Placeholder />} />
          <Route path="/chat" element={<AIChat />} />
          <Route path="/video" element={<VideoCall />} />
          <Route path="/profile" element={<Placeholder />} />
          <Route path="/appointments" element={<Placeholder />} />
          <Route path="/settings" element={<Placeholder />} />
          <Route path="/provider-register" element={<Placeholder />} />
          <Route path="/provider-dashboard" element={<Placeholder />} />
          <Route path="/admin" element={<Placeholder />} />
          <Route path="/help" element={<Placeholder />} />
          <Route path="/privacy" element={<Placeholder />} />
          <Route path="/terms" element={<Placeholder />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
