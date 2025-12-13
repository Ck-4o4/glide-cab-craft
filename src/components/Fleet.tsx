import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Snowflake, Check } from "lucide-react";

const vehicles = [
  {
    name: "Maruti Swift",
    type: "Hatchback",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 2,
    ac: true,
    price: "₹10/km",
    features: ["GPS Tracking", "Clean & Sanitized", "Bottled Water"],
    popular: false,
  },
  {
    name: "Maruti Ertiga",
    type: "MPV",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop",
    passengers: 7,
    luggage: 3,
    ac: true,
    price: "₹14/km",
    features: ["Extra Legroom", "WiFi", "Phone Charger", "Family Friendly"],
    popular: true,
  },
  {
    name: "Toyota Innova",
    type: "Premium MPV",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop",
    passengers: 7,
    luggage: 4,
    ac: true,
    price: "₹18/km",
    features: ["Premium Comfort", "Entertainment System", "Captain Seats"],
    popular: false,
  },
  {
    name: "Maruti Dzire",
    type: "Sedan",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 3,
    ac: true,
    price: "₹12/km",
    features: ["Spacious Boot", "Comfortable Seats", "Clean Interior"],
    popular: false,
  },
  {
    name: "Kia Carens",
    type: "Premium MPV",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&auto=format&fit=crop",
    passengers: 6,
    luggage: 3,
    ac: true,
    price: "₹16/km",
    features: ["Sunroof", "Ventilated Seats", "Premium Audio"],
    popular: false,
  },
  {
    name: "Toyota Crysta",
    type: "Luxury MPV",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=600&auto=format&fit=crop",
    passengers: 7,
    luggage: 5,
    ac: true,
    price: "₹22/km",
    features: ["Luxury Interiors", "Reclining Seats", "Mini Bar", "Privacy Glass"],
    popular: false,
  },
];

const Fleet = () => {
  const [activeVehicle, setActiveVehicle] = useState(1);

  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="fleet" className="py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Fleet
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Choose Your <span className="text-gradient">Perfect Ride</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From budget-friendly sedans to luxury SUVs, we have the perfect vehicle for every occasion.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer transition-all duration-500 ${
                activeVehicle === index ? "lg:-translate-y-4" : ""
              }`}
              onClick={() => setActiveVehicle(index)}
            >
              <div
                className={`relative bg-background rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
                  activeVehicle === index
                    ? "border-primary shadow-xl"
                    : "border-transparent hover:border-primary/30 shadow-md hover:shadow-lg"
                }`}
              >
                {/* Popular Badge */}
                {vehicle.popular && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 gradient-primary rounded-full text-xs font-semibold text-secondary">
                    Most Popular
                  </div>
                )}

                {/* Vehicle Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                        {vehicle.type}
                      </p>
                      <h3 className="text-xl font-bold">{vehicle.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{vehicle.price}</p>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center gap-4 mb-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{vehicle.passengers}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-sm">{vehicle.luggage}</span>
                    </div>
                    {vehicle.ac && (
                      <div className="flex items-center gap-1">
                        <Snowflake className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">AC</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {vehicle.features.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-accent-foreground" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={scrollToBooking}
                    className={`w-full font-semibold transition-all duration-300 ${
                      activeVehicle === index
                        ? "gradient-primary text-secondary"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    }`}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
