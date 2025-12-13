import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Shield, Clock, MapPin } from "lucide-react";
import heroCar from "@/assets/hero-car.png";

const Hero = () => {
  const features = [
    { icon: Shield, title: "100% Safe", desc: "Verified Drivers" },
    { icon: Clock, title: "24/7 Service", desc: "Always Available" },
    { icon: MapPin, title: "All Cities", desc: "Wide Coverage" },
  ];

  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden pt-24 lg:pt-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-accent-foreground text-sm font-medium">Kanha Cabs - Your Trusted Travel Partner</span>
            </div>

            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up"
              style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
            >
              Comfortable &{" "}
              <span className="relative">
                <span className="text-gradient">Reliable</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 2 150 2 198 10" stroke="hsl(45 93% 47%)" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
              <br />
              Taxi Service
            </h1>

            <p 
              className="text-lg text-muted-foreground max-w-lg animate-slide-up"
              style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
            >
              Experience premium comfort with our verified drivers, transparent pricing, 
              and 24/7 support. Your safety and satisfaction are our top priorities on every journey.
            </p>

            <div 
              className="flex flex-wrap gap-4 animate-slide-up"
              style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}
            >
              <Button 
                onClick={scrollToBooking}
                size="lg" 
                className="gradient-primary text-secondary font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                Book Your Ride
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="font-semibold px-8 py-6 text-lg border-2 hover:bg-accent/10 transition-all duration-300 group"
                asChild
              >
                <a href="tel:+919876543210">
                  <Phone className="w-5 h-5 mr-2 text-accent-foreground" />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Features */}
            <div 
              className="flex flex-wrap gap-6 pt-8 animate-slide-up"
              style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Car Image */}
          <div 
            className="relative flex items-center justify-center animate-slide-in-right"
            style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl animate-pulse-glow" />
            </div>
            <img 
              src={heroCar} 
              alt="Premium Taxi Service" 
              className="relative z-10 w-full max-w-lg lg:max-w-xl animate-float drop-shadow-2xl"
            />
            
            {/* Floating badge */}
            <div className="absolute top-10 right-10 glass rounded-2xl p-4 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            
            {/* Another floating badge */}
            <div className="absolute bottom-20 left-0 glass rounded-2xl p-4 shadow-lg animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-sm">4.9★ Rating</p>
                  <p className="text-xs text-muted-foreground">Trusted Service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
