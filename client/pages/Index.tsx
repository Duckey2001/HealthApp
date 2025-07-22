import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import {
  MapPin,
  Calendar,
  MessageCircle,
  Video,
  Users,
  Clock,
  Shield,
  Heart,
  Smartphone,
  Star,
  ChevronRight,
  Play,
  CheckCircle2,
  Activity,
  TrendingUp,
  Zap
} from "lucide-react";

export default function Index() {
  const [currentStat, setCurrentStat] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const fullText = "Your Gateway to Quality Healthcare";
  
  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [typedText, fullText]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: MapPin,
      title: "Find Healthcare Near You",
      description: "Locate clinics, hospitals, and pharmacies across Lesotho with real-time directions and distance calculations.",
      color: "from-blue-500 to-blue-600",
      gradient: "bg-gradient-to-br from-blue-50 to-blue-100",
      stats: "200+ locations mapped"
    },
    {
      icon: Calendar,
      title: "Smart Appointment Booking",
      description: "AI-powered scheduling that finds the best time slots based on your preferences and provider availability.",
      color: "from-green-500 to-green-600",
      gradient: "bg-gradient-to-br from-green-50 to-green-100",
      stats: "50K+ appointments booked"
    },
    {
      icon: MessageCircle,
      title: "AI Health Assistant",
      description: "Get instant answers to health questions from our AI-powered chatbot, available 24/7 for basic medical guidance.",
      color: "from-purple-500 to-purple-600",
      gradient: "bg-gradient-to-br from-purple-50 to-purple-100",
      stats: "99.2% accuracy rate"
    },
    {
      icon: Video,
      title: "Secure Video Consultations",
      description: "Connect with doctors through encrypted video calls for remote consultations and follow-up appointments.",
      color: "from-orange-500 to-orange-600",
      gradient: "bg-gradient-to-br from-orange-50 to-orange-100",
      stats: "HD quality guaranteed"
    }
  ];

  const animatedStats = [
    { number: "200+", label: "Healthcare Providers", icon: Heart },
    { number: "50K+", label: "Appointments Booked", icon: Calendar },
    { number: "10+", label: "Districts Covered", icon: MapPin },
    { number: "24/7", label: "AI Support", icon: Activity }
  ];

  const testimonials = [
    {
      name: "Mosa Tlali",
      location: "Maseru",
      rating: 5,
      comment: "HealthConnect+ made it so easy to find a clinic near me and book an appointment. The AI assistant helped me understand my symptoms before my visit.",
      avatar: "MT",
      profession: "Teacher"
    },
    {
      name: "Thabo Mokoena", 
      location: "Mafeteng",
      rating: 5,
      comment: "Video consultations saved me a 3-hour trip to Maseru. The doctor was professional and the video quality was excellent.",
      avatar: "TM",
      profession: "Farmer"
    },
    {
      name: "Dr. Palesa Ramohi",
      location: "Roma",
      rating: 5,
      comment: "As a healthcare provider, this platform helps me manage appointments efficiently and reach more patients across rural areas.",
      avatar: "PR",
      profession: "Doctor"
    }
  ];

  const healthTips = [
    "💧 Drink at least 8 glasses of water daily",
    "🥗 Eat 5 servings of fruits and vegetables",
    "🚶 Walk for 30 minutes every day",
    "😴 Get 7-9 hours of quality sleep",
    "🧘 Practice mindfulness for mental health"
  ];

  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/10 to-health-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-health-accent/5 to-primary/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-health-bg-light to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-2">
                <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 animate-bounce">
                  🇱🇸 Serving All of Lesotho
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-health-text leading-tight min-h-[120px]">
                  <span className="inline-block">
                    {typedText}
                    <span className="animate-pulse">|</span>
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
                    in Lesotho
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in">
                  Find, book, and connect with healthcare providers across Lesotho. 
                  Get instant medical guidance with AI assistance and video consultations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-bounce"
                  asChild
                >
                  <Link to="/find">
                    <MapPin className="w-5 h-5 mr-2 animate-pulse" />
                    Find Healthcare Now
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary/20 hover:bg-primary/5 transition-all transform hover:scale-105" 
                  asChild
                >
                  <Link to="/video">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </Link>
                </Button>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {animatedStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={index} 
                      className={`text-center transform transition-all duration-500 ${
                        currentStat === index ? 'scale-110' : 'scale-100'
                      }`}
                    >
                      <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        currentStat === index 
                          ? 'bg-gradient-to-r from-primary to-secondary text-white' 
                          : 'bg-primary/10 text-primary'
                      } transition-all duration-500`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="text-2xl font-bold text-primary">{stat.number}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Health Tip Carousel */}
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4 border border-primary/10">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-health-accent animate-pulse" />
                  <span className="text-sm font-medium text-health-text">Daily Health Tip:</span>
                </div>
                <p className="text-health-text mt-1 transition-all duration-500">
                  {healthTips[currentTip]}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <Card 
                        key={index}
                        className={`bg-white/80 backdrop-blur-sm border-0 shadow-lg transition-all duration-300 transform ${
                          hoveredFeature === index ? 'scale-105 shadow-xl' : 'hover:scale-102'
                        }`}
                        onMouseEnter={() => setHoveredFeature(index)}
                        onMouseLeave={() => setHoveredFeature(null)}
                      >
                        <CardContent className="p-6 text-center">
                          <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mx-auto mb-3 transition-all duration-300 ${
                            hoveredFeature === index ? 'animate-pulse' : ''
                          }`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="font-semibold text-sm">{feature.title.split(' ')[0]}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{feature.stats}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 animate-bounce">
              Core Features
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Everything You Need for Healthcare Access
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform brings modern healthcare technology to every corner of Lesotho.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className={`group hover:shadow-xl transition-all duration-300 border-0 cursor-pointer transform hover:scale-105 ${feature.gradient}`}
                  onMouseEnter={() => setHoveredFeature(index)}
                  onMouseLeave={() => setHoveredFeature(null)}
                >
                  <CardContent className="p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-health-text mb-3 relative z-10">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4 relative z-10">
                      {feature.description}
                    </p>
                    <div className="relative z-10">
                      <Badge variant="outline" className="text-xs">
                        {feature.stats}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive How It Works */}
      <section className="py-20 bg-gradient-to-br from-health-bg-light to-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 mb-4 animate-pulse">
              How It Works
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Healthcare Made Simple
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get the care you need in just a few easy steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "Find & Choose", desc: "Search for healthcare providers near you and view their services, ratings, and availability.", color: "from-primary to-primary/80" },
              { title: "Book & Confirm", desc: "Select your preferred time slot and book your appointment instantly with real-time confirmation.", color: "from-secondary to-secondary/80" },
              { title: "Connect & Care", desc: "Meet your healthcare provider in person or via video call. Get AI assistance anytime.", color: "from-purple-500 to-purple-600" }
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-health-text mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
                {index < 2 && (
                  <ChevronRight className="w-6 h-6 text-primary mx-auto mt-4 md:hidden animate-bounce" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials with Auto-Carousel */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-health-accent/10 text-health-accent border-health-accent/20 mb-4">
              Testimonials
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Trusted by Thousands Across Lesotho
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what our users and healthcare providers are saying about HealthConnect+.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <Card className="bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-xl mx-auto max-w-2xl">
                      <CardContent className="p-12 text-center">
                        <div className="flex items-center justify-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-6 h-6 text-health-accent fill-current" />
                          ))}
                        </div>
                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
                          "{testimonial.comment}"
                        </p>
                        <div className="flex items-center justify-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mr-4 text-white font-bold text-lg">
                            {testimonial.avatar}
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-health-text text-lg">{testimonial.name}</div>
                            <div className="text-sm text-muted-foreground">{testimonial.profession}</div>
                            <div className="text-sm text-primary">{testimonial.location}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentTestimonial === index ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-xl animate-pulse delay-1000"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold animate-fade-in">
              Ready to Transform Your Healthcare Experience?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Join thousands of people across Lesotho who are already using HealthConnect+ to access quality healthcare services easily and efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 shadow-lg transform hover:scale-105 transition-all" 
                asChild
              >
                <Link to="/register">
                  <Heart className="w-5 h-5 mr-2 animate-pulse" />
                  Get Started Free
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 transform hover:scale-105 transition-all" 
                asChild
              >
                <Link to="/find">
                  <MapPin className="w-5 h-5 mr-2" />
                  Find Healthcare Now
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-center space-x-8 text-sm text-white/80">
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Free to use
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Secure & private
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                24/7 AI support
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
