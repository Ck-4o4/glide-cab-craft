import { useEffect, useRef, useState } from "react";
import { Plane, Building2, PartyPopper, Briefcase, Car, Heart } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Reliable pickup and drop-off services to all major airports. Never miss a flight with our punctual service.",
    features: ["Flight tracking", "Meet & greet", "Luggage assistance"],
  },
  {
    icon: Building2,
    title: "Corporate Travel",
    description: "Professional transportation solutions for businesses. Impress clients with our premium fleet.",
    features: ["Priority booking", "Monthly billing", "Dedicated account manager"],
  },
  {
    icon: PartyPopper,
    title: "Event Transportation",
    description: "Make your special occasions memorable with our chauffeur services for weddings and events.",
    features: ["Decorated vehicles", "Red carpet service", "Flexible packages"],
  },
  {
    icon: Briefcase,
    title: "City Tours",
    description: "Explore the city with our knowledgeable drivers who double as local guides.",
    features: ["Customized routes", "Photo stops", "Local insights"],
  },
  {
    icon: Car,
    title: "Outstation Trips",
    description: "Travel to nearby cities and destinations comfortably with our long-distance services.",
    features: ["Multi-day packages", "Rest stops", "Flexible itineraries"],
  },
  {
    icon: Heart,
    title: "Marriage Rentals",
    description: "Make your wedding day unforgettable with our premium decorated vehicles and professional chauffeurs.",
    features: ["Decorated vehicles", "Professional chauffeurs", "Customized packages"],
  },
];

const Services = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute("data-index") || "0");
            setVisibleCards((prev) => [...new Set([...prev, cardIndex])]);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll(".service-card");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Premium Transportation <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From airport pickups to city tours, we've got all your travel needs covered with our diverse range of services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              data-index={index}
              className={`service-card group relative bg-card rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] border border-border hover:border-primary/30 hover:-translate-y-3 ${
                visibleCards.includes(index) ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <service.icon className="w-7 h-7 text-secondary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-500">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover accent */}
              <div className="absolute inset-x-0 bottom-0 h-1 gradient-primary rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
