import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Shield, Clock, MapPin } from "lucide-react";
import swiftDzireImg from "@/assets/swift-dzire.jpg";
import toyotaCrystaImg from "@/assets/toyota-crysta.jpg";
import marutiErtigaImg from "@/assets/maruti-ertiga.jpg";
const Hero = () => {
  const features = [{
    icon: Shield,
    title: "100% Safe",
    desc: "Verified Drivers"
  }, {
    icon: Clock,
    title: "24/7 Service",
    desc: "Always Available"
  }, {
    icon: MapPin,
    title: "All Cities",
    desc: "Wide Coverage"
  }];
  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <section id="home" className="min-h-screen relative overflow-hidden pt-24 lg:pt-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 animate-fade-in" style={{
            animationDelay: "0.1s"
          }}>
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-accent-foreground text-sm font-medium">Kanha Cabs - Your Trusted Travel Partner</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up" style={{
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards"
          }}>
              Comfortable &{" "}
              <span className="relative">
                <span className="text-gradient">Reliable</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 2 150 2 198 10" stroke="hsl(45 93% 47%)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              Taxi Service
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-slide-up" style={{
            animationDelay: "0.4s",
            opacity: 0,
            animationFillMode: "forwards"
          }}>Experience premium comfort with our verified drivers, transparent pricing. Your safety and satisfaction are our top priorities on every journey.</p>

            <div className="flex flex-wrap gap-4 animate-slide-up" style={{
            animationDelay: "0.5s",
            opacity: 0,
            animationFillMode: "forwards"
          }}>
              <Button onClick={scrollToBooking} size="lg" className="gradient-primary text-secondary font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 group">
                Book Your Ride
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-500 group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="font-semibold px-8 py-6 text-lg border-2 hover:bg-accent/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group" asChild>
                <a href="tel:+917203099935">
                  <Phone className="w-5 h-5 mr-2 text-accent-foreground" />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-8 animate-slide-up" style={{
            animationDelay: "0.6s",
            opacity: 0,
            animationFillMode: "forwards"
          }}>
              {features.map((feature, index) => <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>)}
            </div>
          </div>

          {/* Right Content - Floating Cars */}
          <div className="relative flex items-center justify-center h-[500px] lg:h-[600px] animate-slide-in-right" style={{
          animationDelay: "0.3s",
          opacity: 0,
          animationFillMode: "forwards"
        }}>
            {/* Background glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl animate-pulse-glow" />
            </div>
            
            {/* Swift Dzire - Top Left */}
            <div className="absolute top-0 left-0 lg:left-4 z-20 animate-float" style={{ animationDelay: "0s" }}>
              <div className="relative group">
                <img 
                  src={swiftDzireImg} 
                  alt="Swift Dzire" 
                  className="w-48 lg:w-56 rounded-2xl shadow-2xl border-2 border-primary/20 transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-secondary text-xs font-bold rounded-full shadow-lg">
                  Swift Dzire
                </div>
              </div>
            </div>
            
            {/* Toyota Crysta - Center Right */}
            <div className="absolute top-1/2 -translate-y-1/2 right-0 lg:right-4 z-30 animate-float" style={{ animationDelay: "0.5s" }}>
              <div className="relative group">
                <img 
                  src={toyotaCrystaImg} 
                  alt="Toyota Crysta" 
                  className="w-56 lg:w-64 rounded-2xl shadow-2xl border-2 border-primary/20 transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-secondary text-xs font-bold rounded-full shadow-lg">
                  Toyota Crysta
                </div>
              </div>
            </div>
            
            {/* Maruti Ertiga - Bottom Left */}
            <div className="absolute bottom-0 left-8 lg:left-12 z-20 animate-float" style={{ animationDelay: "1s" }}>
              <div className="relative group">
                <img 
                  src={marutiErtigaImg} 
                  alt="Maruti Ertiga" 
                  className="w-52 lg:w-60 rounded-2xl shadow-2xl border-2 border-primary/20 transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-secondary text-xs font-bold rounded-full shadow-lg">
                  Maruti Ertiga
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute top-20 right-0 glass rounded-2xl p-4 shadow-lg animate-float z-10" style={{
            animationDelay: "1.5s"
          }}>
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            
            {/* Rating badge */}
            <div className="absolute bottom-24 right-8 glass rounded-2xl p-3 shadow-lg animate-float z-10" style={{
            animationDelay: "2s"
          }}>
              <p className="font-semibold text-sm">4.9★ Rating</p>
              <p className="text-xs text-muted-foreground">Trusted Service</p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;