import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  CheckCircle2
} from "lucide-react";

export default function Index() {
  const features = [
    {
      icon: MapPin,
      title: "Find Healthcare Near You",
      description: "Locate clinics, hospitals, and pharmacies across Lesotho with real-time directions and distance calculations.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Calendar,
      title: "Book Appointments",
      description: "Schedule appointments with healthcare providers easily. View available slots and get instant confirmations.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: MessageCircle,
      title: "AI Health Assistant",
      description: "Get instant answers to health questions from our AI-powered chatbot, available 24/7 for basic medical guidance.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Video,
      title: "Video Consultations",
      description: "Connect with doctors through secure video calls for remote consultations and follow-up appointments.",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const stats = [
    { number: "200+", label: "Healthcare Providers" },
    { number: "50K+", label: "Appointments Booked" },
    { number: "10+", label: "Districts Covered" },
    { number: "24/7", label: "AI Support" }
  ];

  const testimonials = [
    {
      name: "Mosa Tlali",
      location: "Maseru",
      rating: 5,
      comment: "HealthConnect+ made it so easy to find a clinic near me and book an appointment. The AI assistant helped me understand my symptoms before my visit."
    },
    {
      name: "Thabo Mokoena", 
      location: "Mafeteng",
      rating: 5,
      comment: "Video consultations saved me a 3-hour trip to Maseru. The doctor was professional and the video quality was excellent."
    },
    {
      name: "Dr. Palesa Ramohi",
      location: "Roma",
      rating: 5,
      comment: "As a healthcare provider, this platform helps me manage appointments efficiently and reach more patients across rural areas."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-health-bg-light to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-2">
                <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
                  🇱🇸 Serving All of Lesotho
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-health-text leading-tight">
                  Your Gateway to{" "}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Quality Healthcare
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Find, book, and connect with healthcare providers across Lesotho. 
                  Get instant medical guidance with AI assistance and video consultations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all" asChild>
                  <Link to="/find">
                    <MapPin className="w-5 h-5 mr-2" />
                    Find Healthcare Now
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5" asChild>
                  <Link to="/video">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-3">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm">Find Nearby</h3>
                      <p className="text-xs text-muted-foreground mt-1">200+ locations</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm">Book Instantly</h3>
                      <p className="text-xs text-muted-foreground mt-1">Real-time slots</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm">AI Assistant</h3>
                      <p className="text-xs text-muted-foreground mt-1">24/7 support</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Video className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm">Video Calls</h3>
                      <p className="text-xs text-muted-foreground mt-1">Secure consultations</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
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
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50">
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-health-text mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-health-bg-light to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 mb-4">
              How It Works
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Healthcare Made Simple
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get the care you need in just a few easy steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-health-text mb-3">Find & Choose</h3>
              <p className="text-muted-foreground">Search for healthcare providers near you and view their services, ratings, and availability.</p>
              <ChevronRight className="w-6 h-6 text-primary mx-auto mt-4 md:hidden" />
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-health-text mb-3">Book & Confirm</h3>
              <p className="text-muted-foreground">Select your preferred time slot and book your appointment instantly with real-time confirmation.</p>
              <ChevronRight className="w-6 h-6 text-secondary mx-auto mt-4 md:hidden" />
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-health-text mb-3">Connect & Care</h3>
              <p className="text-muted-foreground">Meet your healthcare provider in person or via video call. Get AI assistance anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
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

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-white to-gray-50/50 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-health-accent fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-health-text">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Transform Your Healthcare Experience?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Join thousands of people across Lesotho who are already using HealthConnect+ to access quality healthcare services easily and efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-lg" asChild>
                <Link to="/register">
                  <Heart className="w-5 h-5 mr-2" />
                  Get Started Free
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                <Link to="/find">
                  <MapPin className="w-5 h-5 mr-2" />
                  Find Healthcare Now
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-center space-x-8 text-sm text-white/80">
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Free to use
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Secure & private
              </div>
              <div className="flex items-center">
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
