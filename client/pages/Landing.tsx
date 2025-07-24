import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OpenStreetMap } from "@/components/OpenStreetMap";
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
        "Locate clinics, hospitals, and pharmacies across all 10 districts of Lesotho using OpenStreetMap with real-time GPS directions centered on Maseru.",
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
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F87bc0275011a4c80b6ab160b151eb674?format=webp&width=800",
      features: [
        "Preventive Care",
        "Diagnostic Services",
        "Specialized Treatment",
        "Health Monitoring",
      ],
    },
    {
      title: "Public Health",
      subtitle: "Technology-driven healthcare solutions",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F58eb73730ddb4f999c58e73a43723da0?format=webp&width=800",
      features: [
        "Digital Health Records",
        "Telemedicine",
        "Health Analytics",
        "Remote Monitoring",
      ],
    },
    {
      title: "National Public Health",
      subtitle: "Community health initiatives",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F7b32f578521d41aebc1d74102196f4ba%2F10030e5b4d8949f9a127c477196db538?format=webp&width=800",
      features: [
        "Health Education",
        "Disease Prevention",
        "Community Outreach",
        "Health Promotion",
      ],
    },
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

      {/* Creative Hero Section with Healthcare Images */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Main Hero Content */}
          <div className="relative">
            {/* Background Healthcare Image */}
            <div className="absolute inset-0 z-0">
              <div className="relative h-full">
                <img
                  src={healthSections[currentHealthSection].image}
                  alt={healthSections[currentHealthSection].title}
                  className="w-full h-full object-cover rounded-3xl opacity-30 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-secondary/80 rounded-3xl"></div>
              </div>
            </div>

            {/* Hero Content Overlay */}
            <div className="relative z-10 py-20 lg:py-32">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-fade-in">
                  <div className="space-y-6">
                    <Badge className="bg-white/90 text-primary border-primary/20 animate-bounce backdrop-blur-sm">
                      🇱🇸 Trusted by 50,000+ Basotho
                    </Badge>

                    <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                      Your Health,
                      <br />
                      <span className="bg-gradient-to-r from-yellow-300 via-white to-blue-300 bg-clip-text text-transparent animate-glow">
                        Connected
                      </span>
                      <br />
                      Everywhere
                    </h1>

                    <p className="text-xl text-white/90 leading-relaxed max-w-lg drop-shadow-md">
                      The most advanced healthcare platform in Lesotho. Find
                      providers, book appointments, get AI assistance, and
                      consult with doctors - all from your phone.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      asChild
                      className="bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-pulse"
                    >
                      <Link to="/register">
                        <Zap className="w-5 h-5 mr-2" />
                        Start Your Health Journey
                      </Link>
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white/50 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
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
                          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-2">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="text-2xl font-bold text-white drop-shadow-md">
                            {getValue()}
                            {stat.suffix}
                          </div>
                          <div className="text-sm text-white/80">
                            {stat.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rotating Health Section Info */}
                <div className="lg:ml-auto">
                  <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 max-w-md animate-slide-up">
                    <CardContent className="p-8">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto animate-pulse">
                          <Heart className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-primary">
                          {healthSections[currentHealthSection].title}
                        </h3>
                        <p className="text-muted-foreground">
                          {healthSections[currentHealthSection].subtitle}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {healthSections[currentHealthSection].features.map(
                            (feature, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="text-xs"
                              >
                                {feature}
                              </Badge>
                            ),
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Section Indicators */}
      <section className="py-8 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            {healthSections.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentHealthSection
                    ? "bg-primary scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                onClick={() => setCurrentHealthSection(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Healthcare Services */}
      <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-health-text mb-6">
              Revolutionary Healthcare
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}
                Features
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the future of healthcare with our AI-powered platform
              designed specifically for Lesotho's unique healthcare needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={healthSections[1].image} // Public Health image
                  alt="Healthcare Technology"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    Digital Health Revolution
                  </h3>
                  <p className="text-white/90">
                    Transforming healthcare delivery across Lesotho
                  </p>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={index}
                    className={`border-0 shadow-lg transition-all duration-500 transform hover:scale-105 ${
                      index === currentFeature
                        ? "bg-gradient-to-r from-primary/5 to-secondary/5 ring-2 ring-primary/20"
                        : ""
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-health-text mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-muted-foreground mb-3">
                            {feature.description}
                          </p>
                          <Badge variant="secondary" className="text-xs">
                            {feature.stats}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Community Health Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 via-secondary/5 to-health-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Community Health Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-5xl font-bold text-health-text mb-6">
                  Building Healthier
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {" "}
                    Communities
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  Join our mission to create a healthier Lesotho through
                  innovative technology, community engagement, and accessible
                  healthcare for all.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-health-text mb-2">
                    Community Outreach
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Reaching rural communities with mobile health services
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-health-text mb-2">
                    Health Education
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Empowering citizens with health knowledge and prevention
                  </p>
                </div>
              </div>
            </div>

            {/* National Public Health Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={healthSections[2].image} // National Public Health image
                  alt="National Public Health"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 right-6 text-white text-right">
                  <h3 className="text-2xl font-bold mb-2">
                    National Health Week
                  </h3>
                  <p className="text-white/90">
                    Promoting wellness across all communities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-health-text mb-6">
              Healthcare
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}
                Near You
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore healthcare providers across Lesotho with our interactive
              OpenStreetMap integration, centered on Maseru with real-time
              availability.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="border-0 shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <OpenStreetMap
                  providers={[
                    {
                      id: 1,
                      name: "Queen 'Mamohato Memorial Hospital",
                      type: "Hospital",
                      distance: "2.3 km",
                      rating: 4.8,
                      reviews: 156,
                      services: ["Emergency Care", "Surgery", "ICU"],
                      openHours: "24/7",
                      phone: "+266 2232 3000",
                      address: "Maseru, Lesotho",
                      status: "Open" as const,
                      icon: Heart,
                      coordinates: { x: 45, y: 35 },
                      waitTime: "15 mins",
                      verified: true,
                      isEmergency: true,
                      is24x7: true,
                      covidTesting: true,
                      travelTimes: {
                        walking: "28 min",
                        cycling: "12 min",
                        driving: "8 min",
                      },
                      priceRange: "$$$" as const,
                      lastUpdated: "2 min ago",
                    },
                    {
                      id: 2,
                      name: "Pioneer Pharmacy",
                      type: "Pharmacy",
                      distance: "0.9 km",
                      rating: 4.7,
                      reviews: 78,
                      services: ["Prescription Drugs", "OTC Medicine"],
                      openHours: "8:00 AM - 8:00 PM",
                      phone: "+266 2233 1234",
                      address: "Pioneer Mall, Maseru",
                      status: "Open" as const,
                      icon: Heart,
                      coordinates: { x: 55, y: 45 },
                      waitTime: "5 mins",
                      verified: true,
                      isEmergency: false,
                      is24x7: false,
                      covidTesting: false,
                      travelTimes: {
                        walking: "11 min",
                        cycling: "4 min",
                        driving: "3 min",
                      },
                      priceRange: "$" as const,
                      lastUpdated: "30 sec ago",
                    },
                  ]}
                  center={{ lat: -29.626, lng: 28.247 }}
                  zoom={11}
                  height="500px"
                />
              </CardContent>
            </Card>

            <div className="text-center mt-8">
              <Link to="/find-healthcare">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Explore Full Map
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-primary/5 via-secondary/5 to-health-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-health-text mb-6">
              Real Stories from
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {" "}
                Our Users
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover how HealthConnect+ is transforming lives across Lesotho
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardContent className="p-12">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-white">
                      {testimonials[currentTestimonial].avatar}
                    </span>
                  </div>

                  <blockquote className="text-2xl font-medium text-health-text mb-6 leading-relaxed">
                    "{testimonials[currentTestimonial].quote}"
                  </blockquote>

                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  <div className="text-center">
                    <div className="font-semibold text-health-text">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-muted-foreground">
                      {testimonials[currentTestimonial].role} •{" "}
                      {testimonials[currentTestimonial].location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-primary scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary via-secondary to-health-accent">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Health Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of Basotho who have already discovered better
              healthcare. Start your journey to better health today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Link to="/register">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Started Free
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-health-text text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" fill="currentColor" />
                </div>
                <span className="font-bold text-xl">HealthConnect+</span>
              </div>
              <p className="text-white/80">
                Transforming healthcare access across Lesotho with innovative
                technology and compassionate care.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Patients</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <Link
                    to="/find-healthcare"
                    className="hover:text-white transition-colors"
                  >
                    Find Providers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-white transition-colors"
                  >
                    Book Appointments
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ai-chat"
                    className="hover:text-white transition-colors"
                  >
                    AI Health Assistant
                  </Link>
                </li>
                <li>
                  <Link
                    to="/emergency"
                    className="hover:text-white transition-colors"
                  >
                    Emergency Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Providers</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <Link
                    to="/provider"
                    className="hover:text-white transition-colors"
                  >
                    Provider Portal
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-white transition-colors"
                  >
                    Join Network
                  </Link>
                </li>
                <li>
                  <Link
                    to="/telemedicine"
                    className="hover:text-white transition-colors"
                  >
                    Telemedicine
                  </Link>
                </li>
                <li>
                  <Link
                    to="/analytics"
                    className="hover:text-white transition-colors"
                  >
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <Link
                    to="/help"
                    className="hover:text-white transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/60">
            <p>
              &copy; 2024 HealthConnect+. Proudly serving Lesotho's healthcare
              needs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
