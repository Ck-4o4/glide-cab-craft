import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Snowflake, Check } from "lucide-react";
import BookingFormModal from "./BookingFormModal";
import swiftDzireImg from "@/assets/swift-dzire.jpg";
import marutiErtigaImg from "@/assets/maruti-ertiga.jpg";
import kiaCarensImg from "@/assets/kia-carens.jpg";
import toyotaCrystaImg from "@/assets/toyota-crysta.jpg";
import forceTravellerImg from "@/assets/force-traveller.jpg";
import forceUrbaniaImg from "@/assets/force-urbania.jpg";

const vehicles = [
  {
    name: "Swift Dzire",
    type: "Sedan",
    image: swiftDzireImg,
    passengers: 4,
    luggage: 2,
    ac: true,
    price: "₹10/km",
    features: ["Fuel Efficient", "Compact & Agile", "Budget Friendly"],
    popular: false,
  },
  {
    name: "Maruti Ertiga",
    type: "MPV",
    image: marutiErtigaImg,
    passengers: 7,
    luggage: 3,
    ac: true,
    price: "₹13/km",
    features: ["Extra Legroom", "Family Friendly", "Spacious Interior"],
    popular: true,
  },
  {
    name: "Kia Carens",
    type: "Premium MPV",
    image: kiaCarensImg,
    passengers: 6,
    luggage: 3,
    ac: true,
    price: "₹14/km",
    features: ["Sunroof", "Ventilated Seats", "Premium Audio"],
    popular: false,
  },
  {
    name: "Toyota Crysta",
    type: "Luxury MPV",
    image: toyotaCrystaImg,
    passengers: 7,
    luggage: 5,
    ac: true,
    price: "₹20/km",
    features: ["Luxury Interiors", "Reclining Seats", "Premium Comfort"],
    popular: false,
  },
  {
    name: "Force Traveller",
    type: "Tempo Traveller",
    image: forceTravellerImg,
    passengers: 12,
    luggage: 8,
    ac: true,
    price: "₹29/km",
    features: ["Group Travel", "Ample Space", "Long Distance Ready"],
    popular: false,
  },
  {
    name: "Force Urbania",
    type: "Premium Van",
    image: forceUrbaniaImg,
    passengers: 17,
    luggage: 10,
    ac: true,
    price: "₹32/km",
    features: ["Large Groups", "Premium Seating", "Maximum Comfort"],
    popular: false,
  },
];

const Fleet = () => {
  const [activeVehicle, setActiveVehicle] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState("");

  const handleBookNow = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    setIsBookingOpen(true);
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              style={{ 
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
              onClick={() => setActiveVehicle(index)}
            >
              <div
                className={`relative bg-background rounded-2xl overflow-hidden border-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transform ${
                  activeVehicle === index
                    ? "border-primary shadow-2xl shadow-primary/20 -translate-y-2 scale-[1.02]"
                    : "border-transparent shadow-md hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-3 hover:scale-[1.03] hover:border-primary/40"
                }`}
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-accent/5 transition-all duration-500 rounded-2xl pointer-events-none" />
                
                {/* Popular Badge */}
                {vehicle.popular && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 gradient-primary rounded-full text-xs font-semibold text-secondary animate-pulse">
                    Most Popular
                  </div>
                )}

                {/* Vehicle Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  {/* Price Badge on Image */}
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-primary/90 backdrop-blur-sm rounded-full text-secondary font-bold text-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {vehicle.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider group-hover:tracking-widest transition-all duration-300">
                        {vehicle.type}
                      </p>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">{vehicle.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{vehicle.price}</p>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center gap-4 mb-4 text-muted-foreground">
                    <div className="flex items-center gap-1 group-hover:text-primary transition-colors duration-300">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{vehicle.passengers}</span>
                    </div>
                    <div className="flex items-center gap-1 group-hover:text-primary transition-colors duration-300">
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
                      <div 
                        key={i} 
                        className="flex items-center gap-2 text-sm text-muted-foreground transform transition-all duration-300"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      >
                        <Check className="w-4 h-4 text-accent-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                        <span className="group-hover:text-foreground transition-colors duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookNow(vehicle.name);
                    }}
                    className={`w-full font-semibold transition-all duration-500 transform group-hover:scale-[1.02] ${
                      activeVehicle === index
                        ? "gradient-primary text-secondary shadow-lg shadow-primary/30"
                        : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-secondary hover:shadow-lg hover:shadow-primary/20"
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

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedVehicle={selectedVehicle}
      />
    </section>
  );
};

export default Fleet;
