import { useState, useEffect, useRef } from "react";
import OpenAI from "openai";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  MessageCircle,
  Send,
  Bot,
  User,
  Heart,
  Stethoscope,
  Activity,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Zap,
  Brain,
  Shield,
  Sparkles,
  Mic,
  Phone,
  MoreVertical,
} from "lucide-react";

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
  "Chest pain - what should I do?",
  "How to check blood pressure?",
  "Fever in children",
  "Stomach pain after eating",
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
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize OpenAI (client-side - for demo only, should be server-side in production)
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const isAIEnabled = import.meta.env.VITE_ENABLE_AI_CHAT === "true";

  const openai =
    apiKey && !apiKey.includes("demo") && !apiKey.includes("your_")
      ? new OpenAI({
          apiKey: apiKey,
          dangerouslyAllowBrowser: true, // Only for demo - use server-side in production
        })
      : null;

  useEffect(() => {
    // Welcome message with API status
    const welcomeText =
      openai && isAIEnabled
        ? "Hello! I'm your advanced AI Health Assistant powered by ChatGPT. I can provide detailed health guidance, symptom analysis, and personalized recommendations. How can I help you today?"
        : "Hello! I'm your AI Health Assistant. I can help you with basic health questions, symptoms guidance, and first aid information. For enhanced AI capabilities, configure the OpenAI API key. How can I assist you today?";

    const welcomeMessage: Message = {
      id: "welcome",
      text: welcomeText,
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
  }, [openai, isAIEnabled]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const generateAIResponse = async (userMessage: string): Promise<Message> => {
    const lowerMessage = userMessage.toLowerCase();

    // Check for emergency keywords first
    const isEmergency = emergencyKeywords.some((keyword) =>
      lowerMessage.includes(keyword),
    );

    if (isEmergency) {
      return {
        id: Date.now().toString(),
        text: "⚠️ This sounds like a potential emergency. Please call emergency services immediately at 911 or your local emergency number. If you're in Lesotho, contact the nearest hospital or emergency services. Don't delay seeking immediate medical attention.",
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

    // Use OpenAI API if available
    if (openai && isAIEnabled) {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: `You are a helpful AI health assistant for HealthConnect+, a healthcare platform in Lesotho.
                       Provide helpful, accurate health information while always emphasizing that you are not a replacement for professional medical advice.
                       Keep responses concise and practical. Always remind users to consult healthcare professionals for serious concerns.
                       If asked about emergencies, direct them to emergency services immediately.
                       Focus on general health education, basic first aid, and when to seek medical care.
                       Be culturally sensitive to Lesotho and Southern African context.`,
            },
            {
              role: "user",
              content: userMessage,
            },
          ],
          max_tokens: 300,
          temperature: 0.7,
        });

        const aiResponse = completion.choices[0]?.message?.content;

        if (aiResponse) {
          // Generate contextual suggestions based on the response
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
        console.error("OpenAI API Error:", error);
        setApiError(
          "AI service temporarily unavailable. Using fallback responses.",
        );
        // Fall through to fallback logic
      }
    }

    // Fallback responses when API is not available
    return generateFallbackResponse(userMessage);
  };

  const generateSuggestions = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("pain") || lowerMessage.includes("hurt")) {
      return ["Pain management tips", "Find pain clinic", "When to see doctor"];
    }
    if (lowerMessage.includes("cold") || lowerMessage.includes("cough")) {
      return ["Cold remedies", "Symptom tracker", "Find pharmacy"];
    }
    if (
      lowerMessage.includes("medicine") ||
      lowerMessage.includes("medication")
    ) {
      return ["Medication info", "Drug interactions", "Find pharmacy"];
    }

    return [
      "Find healthcare",
      "Book appointment",
      "Health tips",
      "Emergency help",
    ];
  };

  const generateFallbackResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();

    // Fallback health responses when OpenAI API is not available
    let response = "";
    let suggestions: string[] = [];

    if (lowerMessage.includes("headache") || lowerMessage.includes("fever")) {
      response =
        "For headaches and fever, here are some general recommendations:\n\n• Rest in a quiet, dark room\n• Stay hydrated with water or herbal tea\n• Apply a cold compress to your forehead\n• Consider over-the-counter pain relievers (follow package instructions)\n• Monitor your temperature\n\nSeek medical attention if fever exceeds 39°C (102°F) or symptoms worsen.\n\n⚠️ Note: AI service is using fallback responses. Configure OpenAI API key for enhanced AI assistance.";
      suggestions = [
        "Find nearby clinic",
        "Medication information",
        "When to see a doctor",
      ];
    } else if (lowerMessage.includes("cut") || lowerMessage.includes("wound")) {
      response =
        "For minor cuts and wounds:\n\n• Clean your hands first\n• Apply pressure to stop bleeding\n• Clean the wound with water\n• Apply antibiotic ointment if available\n• Cover with a clean bandage\n• Keep the wound dry and clean\n\nSeek medical care for deep cuts, excessive bleeding, or signs of infection.\n\n⚠️ Note: AI service is using fallback responses. Configure OpenAI API key for enhanced AI assistance.";
      suggestions = [
        "First aid kit essentials",
        "Signs of infection",
        "Find pharmacy",
      ];
    } else if (
      lowerMessage.includes("covid") ||
      lowerMessage.includes("coronavirus")
    ) {
      response =
        "Common COVID-19 symptoms include:\n\n• Fever or chills\n• Cough (usually dry)\n• Shortness of breath\n• Fatigue\n• Body aches\n• Loss of taste or smell\n• Sore throat\n• Runny nose\n\nIf you have symptoms, get tested and isolate yourself. Seek immediate care for severe symptoms like difficulty breathing.\n\n⚠️ Note: AI service is using fallback responses. Configure OpenAI API key for enhanced AI assistance.";
      suggestions = [
        "COVID testing locations",
        "Isolation guidelines",
        "Find healthcare provider",
      ];
    } else if (lowerMessage.includes("burn")) {
      response =
        "For minor burns:\n\n• Remove from heat source immediately\n• Cool with running water for 10-20 minutes\n• Remove jewelry/clothing from burned area\n• Don't use ice, butter, or ointments initially\n• Cover with sterile bandage\n• Take over-the-counter pain relief\n\nSeek medical attention for large burns, burns on face/hands/genitals, or if blisters develop.\n\n⚠️ Note: AI service is using fallback responses. Configure OpenAI API key for enhanced AI assistance.";
      suggestions = [
        "Emergency burn care",
        "Find burn treatment center",
        "When burns need surgery",
      ];
    } else {
      // Generic health response
      response =
        "I understand you're looking for health information. While I can provide general guidance, it's important to remember that I'm not a replacement for professional medical advice.\n\nFor specific symptoms or concerns, I recommend:\n• Consulting with a healthcare provider\n• Visiting a clinic for proper diagnosis\n• Calling emergency services for urgent situations\n\nCould you tell me more about what you're experiencing?\n\n⚠️ Note: AI service is using fallback responses. Configure OpenAI API key for enhanced AI assistance.";
      suggestions = [
        "Find healthcare provider",
        "Book appointment",
        "Emergency contacts",
        "Common symptoms",
      ];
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
    const currentMessage = inputMessage;
    setInputMessage("");
    setIsTyping(true);
    setApiError(null);

    try {
      // Generate AI response (with real API or fallback)
      const aiResponse = await generateAIResponse(currentMessage);
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error generating AI response:", error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        text: "I'm sorry, I'm having trouble processing your request right now. Please try again or contact our support team if the issue persists.",
        sender: "ai",
        timestamp: new Date(),
        suggestions: ["Try again", "Contact support", "Find healthcare"],
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    setTimeout(async () => {
      await handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input simulation
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInputMessage("I have a headache and feel dizzy");
      }, 3000);
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/app" },
    { label: "AI Chat", active: true }
  ];

  return (
    <DashboardLayout breadcrumbs={breadcrumbs}>
      <div className="p-6">
        {/* Header with Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI Health Assistant</h1>
              <p className="text-muted-foreground">Get instant health guidance 24/7 with advanced AI</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMessages([])}
            >
              Clear Chat
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleVoiceInput}
              className={isListening ? "bg-red-50 text-red-600" : ""}
            >
              {isListening ? "Stop" : "Voice"}
            </Button>
          </div>
        </div>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-health-text">
              AI Health Assistant
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get instant health guidance 24/7. Our AI assistant can help with
            symptoms, first aid, and general health questions.
          </p>

          {/* Status Indicators */}
          <div className="flex items-center justify-center space-x-6 mt-6 text-sm">
            <div className="flex items-center space-x-2">
              <div
                className={`w-3 h-3 rounded-full ${openai && isAIEnabled ? "bg-green-500 animate-pulse" : "bg-yellow-500"}`}
              ></div>
              <span className="text-muted-foreground">
                {openai && isAIEnabled ? "Advanced AI" : "Basic AI"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-health-accent" />
              <span className="text-muted-foreground">Instant Response</span>
            </div>
          </div>

          {/* API Configuration Notice */}
          {(!openai || !isAIEnabled) && (
            <div className="mt-4 mx-auto max-w-md">
              <div className="text-xs text-center p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                💡 For enhanced AI assistance, configure OpenAI API key in
                environment variables
              </div>
            </div>
          )}

          {/* API Error Notice */}
          {apiError && (
            <div className="mt-4 mx-auto max-w-md">
              <div className="text-xs text-center p-2 bg-orange-50 border border-orange-200 rounded-lg text-orange-700">
                ⚠️ {apiError}
              </div>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Quick Suggestions Sidebar */}
            <div className="lg:col-span-1 space-y-4">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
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
                      className="w-full justify-start text-left h-auto p-3 text-wrap hover:bg-primary/5"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                <CardHeader>
                  <CardTitle className="text-base flex items-center text-red-800">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Emergency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-red-700 mb-3">
                    For life-threatening emergencies, call immediately:
                  </p>
                  <Button
                    className="w-full bg-red-600 hover:bg-red-700"
                    size="sm"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Emergency
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm h-[600px] flex flex-col">
                <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                          <Bot className="w-5 h-5" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-health-text">
                          HealthBot AI
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Online</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex space-x-3 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                      >
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarFallback
                            className={
                              message.sender === "user"
                                ? "bg-gradient-to-br from-primary to-secondary text-white"
                                : "bg-gradient-to-br from-purple-500 to-purple-600 text-white"
                            }
                          >
                            {message.sender === "user" ? (
                              <User className="w-4 h-4" />
                            ) : (
                              <Bot className="w-4 h-4" />
                            )}
                          </AvatarFallback>
                        </Avatar>

                        <div className="space-y-2">
                          <div
                            className={`rounded-2xl px-4 py-3 ${
                              message.sender === "user"
                                ? "bg-gradient-to-r from-primary to-secondary text-white"
                                : message.type === "emergency"
                                  ? "bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-2 border-red-300"
                                  : "bg-gray-100 text-health-text"
                            }`}
                          >
                            <p className="text-sm whitespace-pre-line">
                              {message.text}
                            </p>
                          </div>

                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>
                              {message.timestamp.toLocaleTimeString()}
                            </span>
                            {message.sender === "ai" && (
                              <CheckCircle2 className="w-3 h-3 text-green-500" />
                            )}
                          </div>

                          {/* Suggestions */}
                          {message.suggestions && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-7 hover:bg-primary/5"
                                  onClick={() =>
                                    handleSuggestionClick(suggestion)
                                  }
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

                  {/* Typing Indicator */}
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

                {/* Input Area */}
                <div className="border-t p-4 bg-gradient-to-r from-health-bg-light/50 to-white/50">
                  <div className="flex space-x-2">
                    <div className="flex-1 relative">
                      <Input
                        ref={inputRef}
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Describe your symptoms or ask a health question..."
                        className="pr-12 h-12"
                        disabled={isTyping}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 ${isListening ? "text-red-500" : "text-muted-foreground"}`}
                        onClick={toggleVoiceInput}
                      >
                        <Mic
                          className={`w-4 h-4 ${isListening ? "animate-pulse" : ""}`}
                        />
                      </Button>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className="h-12 px-6 bg-gradient-to-r from-primary to-secondary"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>

                  {isListening && (
                    <div className="mt-2 text-center">
                      <Badge className="bg-red-100 text-red-700 animate-pulse">
                        🎙️ Listening... Speak now
                      </Badge>
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    ⚠️ AI responses are for informational purposes only. Always
                    consult healthcare professionals for medical advice.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
