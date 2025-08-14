import { useState, useEffect, useRef } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User, Mic, Phone, MoreVertical, AlertTriangle, Sparkles } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "text" | "suggestions" | "emergency";
  suggestions?: string[];
}

const quickSuggestions = [
  "I have a headache and fever",
  "How to treat a minor cut?",
  "What are COVID-19 symptoms?",
  "I need first aid for burns",
];

const emergencyKeywords = [
  "chest pain",
  "heart attack",
  "stroke",
  "breathing",
  "unconscious",
  "bleeding",
  "severe pain",
  "emergency",
  "urgent",
  "911",
  "ambulance",
];

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      text: "Hello! I'm your AI Health Assistant. I can help you with basic health questions, symptoms guidance, and first aid information. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
      type: "suggestions",
      suggestions: [
        "Check symptoms",
        "First aid help",
        "Medication info",
        "Emergency guidance",
      ],
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const generateAIResponse = async (userMessage: string): Promise<Message> => {
    const lowerMessage = userMessage.toLowerCase();
    const isEmergency = emergencyKeywords.some((keyword) =>
      lowerMessage.includes(keyword),
    );

    if (isEmergency) {
      return {
        id: Date.now().toString(),
        text: "⚠️ This sounds like a potential emergency. Please call emergency services immediately at 911 or your local emergency number.",
        sender: "ai",
        timestamp: new Date(),
        type: "emergency",
        suggestions: [
          "Find nearest emergency room",
          "Call emergency services",
          "First aid guidance",
        ],
      };
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{
            role: "user",
            content: userMessage
          }]
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const aiResponse = data.response;

      if (aiResponse) {
        const suggestions = generateSuggestions(userMessage);
        return {
          id: Date.now().toString(),
          text: aiResponse,
          sender: "ai",
          timestamp: new Date(),
          type: "text",
          suggestions: suggestions,
        };
      }
    } catch (error) {
      console.error("API Error:", error);
      setApiError("AI service temporarily unavailable. Using fallback responses.");
      return generateFallbackResponse(userMessage);
    }
  };

  const generateSuggestions = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes("pain")) {
      return ["Pain management tips", "Find pain clinic", "When to see doctor"];
    }
    if (lowerMessage.includes("cold")) {
      return ["Cold remedies", "Symptom tracker", "Find pharmacy"];
    }
    if (lowerMessage.includes("medicine")) {
      return ["Medication info", "Drug interactions", "Find pharmacy"];
    }
    return ["Find healthcare", "Book appointment", "Health tips"];
  };

  const generateFallbackResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response = "";
    let suggestions: string[] = [];

    if (lowerMessage.includes("headache")) {
      response = "For headaches, rest in a quiet room and stay hydrated...";
      suggestions = ["Find nearby clinic", "Medication information"];
    } else {
      response = "I understand you're looking for health information...";
      suggestions = ["Find healthcare provider", "Book appointment"];
    }

    return {
      id: Date.now().toString(),
      text: response,
      sender: "ai",
      timestamp: new Date(),
      type: "suggestions",
      suggestions,
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString() + "_user",
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);
    setApiError(null);

    try {
      const aiResponse = await generateAIResponse(inputMessage);
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        text: "I'm sorry, I'm having trouble processing your request.",
        sender: "ai",
        timestamp: new Date(),
        suggestions: ["Try again", "Contact support"],
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    setTimeout(handleSendMessage, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInputMessage("I have a headache and feel dizzy");
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      <PageHeader
        title="AI Health Assistant"
        subtitle="Get instant health guidance 24/7"
        showBackButton={true}
        backTo="/app"
      />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 space-y-4">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-base flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-health-accent" />
                    Quick Help
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {quickSuggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-left h-auto p-3 text-wrap"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center text-red-800">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Emergency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-red-600 hover:bg-red-700" size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Emergency
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="border-0 shadow-xl h-[600px] flex flex-col">
                <CardHeader className="border-b">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <Bot className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">HealthBot AI</h3>
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>Online</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`flex space-x-3 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className={message.sender === "user" ? "bg-gradient-to-br from-primary to-secondary text-white" : "bg-gradient-to-br from-purple-500 to-purple-600 text-white"}>
                            {message.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                          </AvatarFallback>
                        </Avatar>

                        <div className="space-y-2">
                          <div className={`rounded-2xl px-4 py-3 ${message.sender === "user" ? "bg-gradient-to-r from-primary to-secondary text-white" : message.type === "emergency" ? "bg-red-100 text-red-800" : "bg-gray-100"}`}>
                            <p className="text-sm whitespace-pre-line">{message.text}</p>
                          </div>

                          {message.suggestions && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-7"
                                  onClick={() => handleSuggestionClick(suggestion)}
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex space-x-3 max-w-[80%]">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                            <Bot className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-gray-100 rounded-2xl px-4 py-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <div className="flex-1 relative">
                      <Input
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Describe your symptoms..."
                        className="pr-12 h-12"
                        disabled={isTyping}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 ${isListening ? "text-red-500" : ""}`}
                        onClick={toggleVoiceInput}
                      >
                        <Mic className={`w-4 h-4 ${isListening ? "animate-pulse" : ""}`} />
                      </Button>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className="h-12 px-6 bg-gradient-to-r from-primary to-secondary"
                    >
                      Send
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
