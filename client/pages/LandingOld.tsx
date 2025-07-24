import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  MapPin,
  Calendar,
  MessageCircle,
  Video,
  Shield,
  Users,
  Star,
  ChevronRight,
  Play,
  CheckCircle2,
  Zap,
  Activity,
  Phone,
  ArrowRight,
  Sparkles,
  Globe,
  Award,
  Clock,
  TrendingUp,
} from "lucide-react";

export default function Landing() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentHealthSection, setCurrentHealthSection] = useState(0);
  const [animatedNumbers, setAnimatedNumbers] = useState({
    providers: 0,
    appointments: 0,
    districts: 0,
    satisfaction: 0,
  });

  const features = [
    {
      icon: MapPin,
      title: "Find Healthcare Instantly",
      description:
        "Locate clinics, hospitals, and pharmacies across all 10 districts of Lesotho with real-time GPS directions.",
      gradient: "from-blue-500 to-blue-600",
      stats: "200+ Verified Providers",
    },
    {
      icon: Calendar,
      title: "Smart Booking System",
      description:
        "Book appointments 24/7 with instant confirmations and automated reminders via SMS.",
      gradient: "from-green-500 to-green-600",
      stats: "50K+ Appointments Booked",
    },
    {
      icon: MessageCircle,
      title: "AI Health Assistant",
      description:
        "Get instant medical guidance from our WHO-certified AI chatbot, available in Sesotho and English.",
      gradient: "from-purple-500 to-purple-600",
      stats: "99.2% Accuracy Rate",
    },
    {
      icon: Video,
      title: "Telemedicine Platform",
      description:
        "Connect with doctors via HD video calls, reducing travel time and healthcare costs.",
      gradient: "from-orange-500 to-orange-600",
      stats: "HD Quality Guaranteed",
    },
  ];

  const testimonials = [
    {
      name: "Mosa Tlali",
      role: "Teacher",
      location: "Maseru",
      avatar: "MT",
      quote:
        "HealthConnect+ saved my life. I was able to get emergency help within minutes through their AI assistant and connect with a doctor immediately.",
      rating: 5,
    },
    {
      name: "Thabo Mokoena",
      role: "Farmer",
      location: "Mafeteng",
      avatar: "TM",
      quote:
        "Living in a rural area, accessing healthcare was always difficult. Now I can consult with doctors from home and get my medications delivered.",
      rating: 5,
    },
    {
      name: "Dr. Palesa Ramohi",
      role: "General Practitioner",
      location: "Roma",
      avatar: "PR",
      quote:
        "This platform revolutionized how I serve my patients. I can now reach people in remote areas and provide better healthcare access.",
      rating: 5,
    },
  ];

  const healthSections = [
    {
      title: "Men's Health",
      subtitle: "Comprehensive healthcare for men",
      image: "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F87bc0275011a4c80b6ab160b151eb674?format=webp&width=800",
      features: ["Preventive Care", "Diagnostic Services", "Specialized Treatment", "Health Monitoring"]
    },
    {
      title: "Public Health",
      subtitle: "Technology-driven healthcare solutions",
      image: "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F58eb73730ddb4f999c58e73a43723da0?format=webp&width=800",
      features: ["Digital Health Records", "Telemedicine", "Health Analytics", "Remote Monitoring"]
    },
    {
      title: "National Public Health",
      subtitle: "Community health initiatives",
      image: "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F10030e5b4d8949f9a127c477196db538?format=webp&width=800",
      features: ["Health Education", "Disease Prevention", "Community Outreach", "Health Promotion"]
    }
  ];

  const stats = [
    { label: "Healthcare Providers", value: 200, suffix: "+", icon: Heart },
    { label: "Appointments Booked", value: 50000, suffix: "+", icon: Calendar },
    { label: "Districts Covered", value: 10, suffix: "/10", icon: MapPin },
    { label: "Patient Satisfaction", value: 98, suffix: "%", icon: Star },
  ];

  // Animate numbers on mount
  useEffect(() => {
    const animateValue = (
      start: number,
      end: number,
      duration: number,
      key: string,
    ) => {
      const startTime = Date.now();
      const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (end - start) * progress);

        setAnimatedNumbers((prev) => ({ ...prev, [key]: current }));

        if (progress === 1) {
          clearInterval(timer);
        }
      }, 16);
    };

    // Start animations with delays
    setTimeout(() => animateValue(0, 200, 2000, "providers"), 500);
    setTimeout(() => animateValue(0, 50, 2000, "appointments"), 700);
    setTimeout(() => animateValue(0, 10, 2000, "districts"), 900);
    setTimeout(() => animateValue(0, 98, 2000, "satisfaction"), 1100);
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate health sections
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHealthSection((prev) => (prev + 1) % healthSections.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light via-white to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/20 to-health-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-health-accent/10 to-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Navigation */}
      <header className="relative z-50 bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center animate-pulse">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                HealthConnect+
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-health-text hover:text-primary transition-colors font-medium"
              >
                Sign In
              </Link>
              <Button
                asChild
                className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Link to="/register">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-6">
                <Badge className="bg-primary/10 text-primary border-primary/20 animate-bounce">
                  🇱🇸 Trusted by 50,000+ Basotho
                </Badge>

                <h1 className="text-4xl lg:text-6xl font-bold text-health-text leading-tight">
                  Your Health,
                  <br />
                  <span className="bg-gradient-to-r from-primary via-secondary to-health-accent bg-clip-text text-transparent animate-glow">
                    Connected
                  </span>
                  <br />
                  Everywhere
                </h1>

                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  The most advanced healthcare platform in Lesotho. Find
                  providers, book appointments, get AI assistance, and consult
                  with doctors - all from your phone.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-gradient-to-r from-primary to-secondary text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-pulse"
                >
                  <Link to="/register">
                    <Zap className="w-5 h-5 mr-2" />
                    Start Your Health Journey
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/5 transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>

              {/* Animated Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  const getValue = () => {
                    switch (stat.label) {
                      case "Healthcare Providers":
                        return animatedNumbers.providers;
                      case "Appointments Booked":
                        return animatedNumbers.appointments;
                      case "Districts Covered":
                        return animatedNumbers.districts;
                      case "Patient Satisfaction":
                        return animatedNumbers.satisfaction;
                      default:
                        return 0;
                    }
                  };

                  return (
                    <div
                      key={index}
                      className="text-center transform hover:scale-110 transition-transform duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-primary">
                        {getValue()}
                        {stat.suffix}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Feature Showcase */}
            <div className="relative animate-slide-up">
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="absolute top-4 right-4 flex space-x-1">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-health-text mb-2">
                      Experience HealthConnect+
                    </h3>
                    <div className="flex justify-center space-x-1 mb-4">
                      {features.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            currentFeature === index
                              ? "bg-primary w-8"
                              : "bg-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl transform hover:scale-105 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${features[currentFeature].gradient} rounded-xl flex items-center justify-center animate-pulse`}
                        >
                          {(() => {
                            const Icon = features[currentFeature].icon;
                            return <Icon className="w-6 h-6 text-white" />;
                          })()}
                        </div>
                        <div>
                          <h4 className="font-semibold text-health-text">
                            {features[currentFeature].title}
                          </h4>
                          <Badge variant="secondary" className="text-xs">
                            {features[currentFeature].stats}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {features[currentFeature].description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-secondary/10 text-secondary border-secondary/20 mb-4">
              Comprehensive Healthcare Solution
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Everything You Need for Better Health
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From finding the right doctor to getting instant health advice -
              we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group border-0 bg-white/70 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-health-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {feature.description}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {feature.stats}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-health-accent/10 text-health-accent border-health-accent/20 mb-4">
              Real Stories from Real People
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Transforming Lives Across Lesotho
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentTestimonial * 100}%)`,
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <Card className="bg-gradient-to-br from-white/90 to-gray-50/90 backdrop-blur-sm border-0 shadow-2xl">
                      <CardContent className="p-12 text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl animate-bounce">
                          {testimonial.avatar}
                        </div>

                        <div className="flex justify-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-6 h-6 text-health-accent fill-current"
                            />
                          ))}
                        </div>

                        <blockquote className="text-lg text-muted-foreground mb-6 italic leading-relaxed">
                          "{testimonial.quote}"
                        </blockquote>

                        <div>
                          <div className="font-semibold text-health-text text-lg">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </div>
                          <div className="text-sm text-primary">
                            {testimonial.location}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentTestimonial === index
                      ? "bg-primary w-8"
                      : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-health-accent text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-float"></div>
          <div
            className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="space-y-4">
              <Badge className="bg-white/20 text-white border-white/30 animate-pulse">
                <Sparkles className="w-3 h-3 mr-1" />
                Join the Healthcare Revolution
              </Badge>

              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Experience Healthcare Like Never Before?
              </h2>

              <p className="text-xl text-white/90 leading-relaxed">
                Join thousands of Basotho who have already transformed their
                healthcare experience with HealthConnect+. Your health journey
                starts with a single click.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-white text-primary hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Link to="/register">
                  <Heart className="w-5 h-5 mr-2 animate-pulse" />
                  Create Free Account
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/30 text-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
              >
                <Link to="/login">
                  Already have an account? Sign In
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-white/80 pt-8">
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Free to join
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <Shield className="w-4 h-4 mr-2" />
                Secure & private
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform">
                <Globe className="w-4 h-4 mr-2" />
                Available nationwide
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Heart className="w-6 h-6 text-primary" fill="currentColor" />
                <span className="font-bold text-lg">HealthConnect+</span>
              </div>
              <p className="text-gray-400 text-sm">
                Revolutionizing healthcare access across Lesotho with
                technology, compassion, and innovation.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Find Healthcare</li>
                <li>Book Appointments</li>
                <li>AI Assistant</li>
                <li>Video Consultations</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  +266 2234 5678
                </div>
                <div>support@healthconnect.ls</div>
                <div>Maseru, Lesotho</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              &copy; 2024 HealthConnect+. All rights reserved. Made with ❤️ for
              the people of Lesotho.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
