import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Settings,
  MessageSquare,
  Share,
  Users,
  Clock,
  Calendar,
  Star,
  MapPin,
  Shield,
  Wifi,
  SignalHigh,
  Camera,
  Volume2,
  VolumeX,
  Monitor,
  Maximize,
  Minimize,
  User,
} from "lucide-react";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  hospital: string;
  avatar: string;
}

const mockDoctor: Doctor = {
  id: 1,
  name: "Dr. Lerato Mohapi",
  specialty: "General Practitioner",
  rating: 4.9,
  experience: "12 years",
  hospital: "Queen 'Mamohato Memorial Hospital",
  avatar: "LM",
};

export default function VideoCall() {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<
    "excellent" | "good" | "poor"
  >("excellent");
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "doctor",
      message: "Hello! I'll be with you shortly.",
      timestamp: new Date(),
    },
    {
      sender: "system",
      message: "Doctor has joined the call",
      timestamp: new Date(),
    },
  ]);

  // Simulate call timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  // Simulate connection quality changes
  useEffect(() => {
    const interval = setInterval(() => {
      const qualities: ("excellent" | "good" | "poor")[] = [
        "excellent",
        "good",
        "poor",
      ];
      setConnectionQuality(
        qualities[Math.floor(Math.random() * qualities.length)],
      );
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const startCall = () => {
    setIsCallActive(true);
    setCallDuration(0);
  };

  const endCall = () => {
    setIsCallActive(false);
    setCallDuration(0);
  };

  const getConnectionIcon = () => {
    switch (connectionQuality) {
      case "excellent":
        return <SignalHigh className="w-4 h-4 text-green-500" />;
      case "good":
        return <Wifi className="w-4 h-4 text-yellow-500" />;
      case "poor":
        return <Wifi className="w-4 h-4 text-red-500" />;
    }
  };

  const getConnectionColor = () => {
    switch (connectionQuality) {
      case "excellent":
        return "text-green-500";
      case "good":
        return "text-yellow-500";
      case "poor":
        return "text-red-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-health-text">
              Video Consultation
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with healthcare providers through secure, high-quality video
            consultations from the comfort of your home.
          </p>
        </div>

        {/* Pre-call Setup */}
        {!isCallActive && (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Doctor Info */}
              <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Your Doctor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-lg">
                        {mockDoctor.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-semibold text-health-text">
                        {mockDoctor.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {mockDoctor.specialty}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                          <span className="text-sm">{mockDoctor.rating}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-1" />
                          {mockDoctor.experience} experience
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2" />
                      {mockDoctor.hospital}
                    </div>
                    <div className="flex items-center text-sm text-green-600">
                      <Shield className="w-4 h-4 mr-2" />
                      Verified Healthcare Provider
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4">
                    <h4 className="font-semibold text-health-text mb-2">
                      Appointment Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span className="font-medium">
                          {new Date().toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time:</span>
                        <span className="font-medium">
                          {new Date().toLocaleTimeString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span className="font-medium">30 minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span className="font-medium">
                          Follow-up Consultation
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Video Preview & Controls */}
              <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Camera className="w-5 h-5 mr-2" />
                    Video Setup
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Video Preview */}
                  <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isVideoOn ? (
                        <div className="text-center">
                          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                            <User className="w-12 h-12 text-white" />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Video Preview
                          </p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <VideoOff className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Video is off
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Connection Quality Indicator */}
                    <div className="absolute top-4 left-4">
                      <div
                        className={`flex items-center space-x-1 px-2 py-1 bg-black/50 rounded text-white text-xs ${getConnectionColor()}`}
                      >
                        {getConnectionIcon()}
                        <span className="capitalize">{connectionQuality}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pre-call Controls */}
                  <div className="flex justify-center space-x-4">
                    <Button
                      variant={isVideoOn ? "default" : "outline"}
                      size="lg"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`w-14 h-14 rounded-full ${isVideoOn ? "bg-primary" : "bg-gray-500"}`}
                    >
                      {isVideoOn ? (
                        <Video className="w-6 h-6" />
                      ) : (
                        <VideoOff className="w-6 h-6" />
                      )}
                    </Button>

                    <Button
                      variant={isAudioOn ? "default" : "outline"}
                      size="lg"
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className={`w-14 h-14 rounded-full ${isAudioOn ? "bg-primary" : "bg-gray-500"}`}
                    >
                      {isAudioOn ? (
                        <Mic className="w-6 h-6" />
                      ) : (
                        <MicOff className="w-6 h-6" />
                      )}
                    </Button>
                  </div>

                  {/* Technical Requirements */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">
                      Before You Start
                    </h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>✓ Stable internet connection</li>
                      <li>✓ Camera and microphone access</li>
                      <li>✓ Quiet, well-lit environment</li>
                      <li>✓ Have your medical documents ready</li>
                    </ul>
                  </div>

                  <Button
                    onClick={startCall}
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                  >
                    <Video className="w-5 h-5 mr-2" />
                    Join Video Call
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Active Call Interface */}
        {isCallActive && (
          <div className="max-w-7xl mx-auto">
            <div
              className={`grid ${isChatOpen ? "lg:grid-cols-4" : "lg:grid-cols-1"} gap-6`}
            >
              {/* Main Video Area */}
              <div
                className={`${isChatOpen ? "lg:col-span-3" : "lg:col-span-1"} space-y-4`}
              >
                {/* Call Header */}
                <div className="flex items-center justify-between bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="font-semibold text-health-text">
                        Call in Progress
                      </span>
                    </div>
                    <Badge variant="secondary">
                      {formatDuration(callDuration)}
                    </Badge>
                    <div
                      className={`flex items-center space-x-1 ${getConnectionColor()}`}
                    >
                      {getConnectionIcon()}
                      <span className="text-sm capitalize">
                        {connectionQuality}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsFullScreen(!isFullScreen)}
                    >
                      {isFullScreen ? (
                        <Minimize className="w-4 h-4" />
                      ) : (
                        <Maximize className="w-4 h-4" />
                      )}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Video Grid */}
                <div
                  className="relative bg-black rounded-lg overflow-hidden"
                  style={{ aspectRatio: "16/9" }}
                >
                  {/* Doctor's Video (Main) */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-800 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Avatar className="w-32 h-32 mx-auto mb-4">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-4xl">
                          {mockDoctor.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="text-xl font-semibold">
                        {mockDoctor.name}
                      </h3>
                      <p className="text-blue-200">{mockDoctor.specialty}</p>
                    </div>
                  </div>

                  {/* Patient's Video (Picture-in-Picture) */}
                  <div className="absolute bottom-4 right-4 w-48 h-36 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
                    <div className="w-full h-full flex items-center justify-center">
                      {isVideoOn ? (
                        <div className="text-center text-white">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-2">
                            <User className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-xs">You</p>
                        </div>
                      ) : (
                        <div className="text-center text-white">
                          <VideoOff className="w-8 h-8 mx-auto mb-1" />
                          <p className="text-xs">Video Off</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Screen Sharing Indicator */}
                  {isScreenSharing && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
                      <Monitor className="w-4 h-4 mr-2" />
                      Screen Sharing
                    </div>
                  )}
                </div>

                {/* Call Controls */}
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg">
                  <div className="flex justify-center space-x-4">
                    <Button
                      variant={isVideoOn ? "default" : "destructive"}
                      size="lg"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className="w-14 h-14 rounded-full"
                    >
                      {isVideoOn ? (
                        <Video className="w-6 h-6" />
                      ) : (
                        <VideoOff className="w-6 h-6" />
                      )}
                    </Button>

                    <Button
                      variant={isAudioOn ? "default" : "destructive"}
                      size="lg"
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className="w-14 h-14 rounded-full"
                    >
                      {isAudioOn ? (
                        <Mic className="w-6 h-6" />
                      ) : (
                        <MicOff className="w-6 h-6" />
                      )}
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setIsScreenSharing(!isScreenSharing)}
                      className="w-14 h-14 rounded-full"
                    >
                      <Share className="w-6 h-6" />
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setIsChatOpen(!isChatOpen)}
                      className="w-14 h-14 rounded-full"
                    >
                      <MessageSquare className="w-6 h-6" />
                    </Button>

                    <Button
                      variant="destructive"
                      size="lg"
                      onClick={endCall}
                      className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-600"
                    >
                      <PhoneOff className="w-6 h-6" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Chat Sidebar */}
              {isChatOpen && (
                <div className="lg:col-span-1">
                  <Card className="h-full border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center justify-between">
                        <span>Chat</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setIsChatOpen(false)}
                        >
                          ×
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 h-96 flex flex-col">
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {chatMessages.map((msg, index) => (
                          <div
                            key={index}
                            className={`text-sm ${
                              msg.sender === "system"
                                ? "text-center text-muted-foreground italic"
                                : msg.sender === "doctor"
                                  ? "text-left"
                                  : "text-right"
                            }`}
                          >
                            <div
                              className={`inline-block p-2 rounded-lg ${
                                msg.sender === "doctor"
                                  ? "bg-gray-100"
                                  : msg.sender === "patient"
                                    ? "bg-primary text-white"
                                    : ""
                              }`}
                            >
                              {msg.message}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 border-t">
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 px-3 py-2 border rounded-lg text-sm"
                          />
                          <Button size="sm">Send</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
