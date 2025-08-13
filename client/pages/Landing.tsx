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
  Star,
  ChevronRight,
  Play,
  CheckCircle2,
  Zap,
  Phone,
  ArrowRight,
  Sparkles,
  Globe,
  Activity,
  Award,
  Clock,
  Users,
} from "lucide-react";

// Images
import heroImg from "../../images/download (3).webp";
import showcaseImg from "../../images/download (4).webp";

// Animation helper
function animateValue(start, end, duration, key, setAnimatedNumbers) {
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
}

export default function Landing() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedNumbers, setAnimatedNumbers] = useState({
    providers: 0,
    appointments: 0,
    districts: 0,
    satisfaction: 0,
  });

  const features = [
    {
      icon: MapPin,
      title: "Instant Access to Verified Healthcare",
      description:
        "Discover accredited clinics, hospitals, and pharmacies across all 10 districts of Lesotho with real-time GPS-enabled directions for your convenience.",
      gradient: "from-blue-500 to-blue-600",
      stats: "200+ Accredited Providers",
    },
    {
      icon: Calendar,
      title: "Streamlined Smart Booking",
      description:
        "Schedule medical appointments anytime with immediate confirmations and automated SMS reminders — ensuring you never miss a consultation.",
      gradient: "from-green-500 to-green-600",
      stats: "50K+ Appointments Managed",
    },
    {
      icon: MessageCircle,
      title: "Certified AI Medical Guidance",
      description:
        "Receive reliable health advice from our WHO-certified AI assistant, available in both Sesotho and English, accessible 24/7.",
      gradient: "from-purple-500 to-purple-600",
      stats: "99.2% Response Accuracy",
    },
    {
      icon: Video,
      title: "Secure Telemedicine Consultations",
      description:
        "Connect with licensed healthcare professionals via high-definition video calls — reducing travel time and costs while maintaining care quality.",
      gradient: "from-orange-500 to-orange-600",
      stats: "HD Quality Guaranteed",
    },
  ];

  const testimonials = [
    {
      name: "Mosa Tlali",
      role: "High School Teacher",
      location: "Maseru Urban",
      avatar: "MT",
      quote:
        "During a late-night emergency, HealthConnect+'s AI assistant guided me through first aid while connecting me to the nearest available doctor. This platform truly bridges healthcare gaps in our communities.",
      rating: 5,
    },
    {
      name: "Thabo Mokoena",
      role: "Agricultural Specialist",
      location: "Mafeteng District",
      avatar: "TM",
      quote:
        "As someone managing chronic conditions in a rural area, the medication delivery and virtual consultations have transformed my quality of life while saving me hours of travel each month.",
      rating: 5,
    },
    {
      name: "Dr. Palesa Ramohi",
      role: "General Practitioner & Public Health Specialist",
      location: "Roma Health Center",
      avatar: "PR",
      quote:
        "Implementing this platform in our practice has increased our patient reach by 40% while reducing no-show rates. The integrated records system improves our continuity of care significantly.",
      rating: 5,
    },
  ];

  const stats = [
    { label: "Healthcare Providers", value: 200, suffix: "+", icon: Heart },
    { label: "Appointments Booked", value: 50000, suffix: "+", icon: Calendar },
    { label: "Districts Covered", value: 10, suffix: "/10", icon: MapPin },
    { label: "Patient Satisfaction", value: 98, suffix: "%", icon: Star },
  ];

  const milestones = [
    {
      icon: Users,
      number: "50K+",
      title: "Active Users",
      description: "Trusting our platform for their healthcare needs",
    },
    {
      icon: Activity,
      number: "24/7",
      title: "Availability",
      description: "Round-the-clock access to healthcare services",
    },
    {
      icon: Award,
      number: "98%",
      title: "Success Rate",
      description: "Of appointments completed successfully",
    },
    {
      icon: Clock,
      number: "15min",
      title: "Average Response",
      description: "Time for urgent consultation requests",
    },
  ];

  // Animation effects
  useEffect(() => {
    setTimeout(() => animateValue(0, 200, 2000, "providers", setAnimatedNumbers), 500);
    setTimeout(() => animateValue(0, 50, 2000, "appointments", setAnimatedNumbers), 700);
    setTimeout(() => animateValue(0, 10, 2000, "districts", setAnimatedNumbers), 900);
    setTimeout(() => animateValue(0, 98, 2000, "satisfaction", setAnimatedNumbers), 1100);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light via-white to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/20 to-health-accent/20 rounded-full blur-3xl animate-float delay-2s"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-health-accent/10 to-primary/10 rounded-full blur-3xl animate-float delay-4s"></div>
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
                  Begin Your Health Transformation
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
                  🇱🇸 Lesotho's Leading Health Platform
                </Badge>

                <h1 className="text-4xl lg:text-6xl font-bold text-health-text leading-tight">
                  Seamlessly Connected Healthcare —
                  <br />
                  <span className="bg-gradient-to-r from-primary via-secondary to-health-accent bg-clip-text text-transparent animate-glow">
                    Anytime, Anywhere
                  </span>
                </h1>

                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Lesotho's most comprehensive digital health platform connecting
                  patients with trusted providers through innovative technology
                  and compassionate care.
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
                    Begin Your Health Transformation
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/5 transition-all duration-300 transform hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Platform Overview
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

            {/* Hero Visuals */}
            <div className="relative animate-slide-up">
              <div className="relative">
                <img
                  src={heroImg}
                  alt="Patient using HealthConnect app"
                  className="w-full h-[420px] object-cover rounded-3xl shadow-2xl border border-white/30"
                  loading="eager"
                />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
                <div className="absolute -top-6 -right-6 w-36 h-36 bg-gradient-to-br from-health-accent/20 to-primary/20 rounded-3xl blur-2xl" />
              </div>
              <div className="mt-6">
                <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                  <CardContent className="p-4 flex items-center gap-3">
                    <img
                      src={showcaseImg}
                      alt="Care team and facilities"
                      className="w-16 h-16 object-cover rounded-xl"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-sm font-semibold text-health-text">
                        Comprehensive care management
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Unified platform for all your healthcare needs
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
              Our Platform Provides an End-to-End Solution
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Combining innovative technology with compassionate care to transform
              healthcare delivery in Lesotho.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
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

      {/* Milestones Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-health-accent/10 text-health-accent border-health-accent/20 mb-4">
              Our Impact in Numbers
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Transforming Healthcare Nationwide
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Measurable results demonstrating our commitment to improving
              healthcare access across Lesotho.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 text-center transform hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-health-text mb-2">
                    {milestone.number}
                  </div>
                  <h3 className="text-lg font-semibold text-health-text mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {milestone.description}
                  </p>
                </div>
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
              Verified User Experiences
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
              Trusted by Patients & Professionals Nationwide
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
                  <div
                    key={testimonial.name}
                    className="w-full flex-shrink-0 px-4"
                  >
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
                            {testimonial.role} | {testimonial.location}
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
                  title={`Go to testimonial ${index + 1}`}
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
            className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-xl animate-float delay-2s"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl animate-float delay-4s"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="space-y-4">
              <Badge className="bg-white/20 text-white border-white/30 animate-pulse">
                <Sparkles className="w-3 h-3 mr-1" />
                Be Part of Lesotho's Digital Healthcare Evolution
              </Badge>

              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to Experience Healthcare Like Never Before?
              </h2>

              <p className="text-xl text-white/90 leading-relaxed">
                Join thousands of Basotho who have already transformed their
                healthcare experience through HealthConnect+. Experience seamless
                booking, AI-assisted health advice, and real-time access to
                trusted providers — all at your fingertips.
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
