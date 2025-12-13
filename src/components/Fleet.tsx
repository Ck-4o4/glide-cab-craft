import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Snowflake, Star, ChevronLeft, ChevronRight } from "lucide-react";

const vehicles = [
  {
    name: "Swift Sedan",
    type: "Economy",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 2,
    ac: true,
    price: "₹12/km",
    rating: 4.5,
    reviews: 128,
    features: ["GPS Tracking", "Clean & Sanitized", "Bottled Water"],
    popular: false,
  },
  {
    name: "Premium Sedan",
    type: "Comfort",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 3,
    ac: true,
    price: "₹18/km",
    rating: 4.8,
    reviews: 256,
    features: ["Leather Seats", "WiFi", "Phone Charger", "Premium Audio"],
    popular: true,
  },
  {
    name: "Luxury SUV",
    type: "Premium",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&auto=format&fit=crop",
    passengers: 6,
    luggage: 4,
    ac: true,
    price: "₹25/km",
    rating: 4.9,
    reviews: 189,
    features: ["Panoramic Roof", "Massage Seats", "Mini Bar", "Privacy Glass"],
    popular: false,
  },
  {
    name: "Family Van",
    type: "Spacious",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format&fit=crop",
    passengers: 7,
    luggage: 5,
    ac: true,
    price: "₹22/km",
    rating: 4.7,
    reviews: 145,
    features: ["Extra Legroom", "Entertainment System", "Child Seats Available"],
    popular: false,
  },
  {
    name: "Executive Car",
    type: "Business",
    image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 3,
    ac: true,
    price: "₹30/km",
    rating: 4.9,
    reviews: 98,
    features: ["Professional Driver", "Silent Cabin", "Newspaper & Magazine"],
    popular: false,
  },
  {
    name: "Compact Hatch",
    type: "Budget",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&auto=format&fit=crop",
    passengers: 4,
    luggage: 1,
    ac: true,
    price: "₹9/km",
    rating: 4.3,
    reviews: 312,
    features: ["Fuel Efficient", "City Friendly", "Quick Pickup"],
    popular: false,
  },
];

const Fleet = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? "fill-accent text-accent"
                : i < rating
                ? "fill-accent/50 text-accent"
                : "text-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    );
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
        <div className="text-center max-w-2xl mx-auto mb-12">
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

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal Scrollable Fleet */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[320px] snap-start group"
            >
              <div className="relative bg-background rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary/30 shadow-md hover:shadow-xl transition-all duration-500 h-full">
                {/* Popular Badge */}
                {vehicle.popular && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 gradient-primary rounded-full text-xs font-semibold text-primary-foreground">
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
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                        {vehicle.type}
                      </p>
                      <h3 className="text-lg font-bold">{vehicle.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{vehicle.price}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    {renderStars(vehicle.rating)}
                    <span className="text-sm font-semibold text-foreground">{vehicle.rating}</span>
                    <span className="text-sm text-muted-foreground">({vehicle.reviews} reviews)</span>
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
                      <div className="flex items-center gap-1 text-primary">
                        <Snowflake className="w-4 h-4" />
                        <span className="text-sm">AC</span>
                      </div>
                    )}
                  </div>

                  {/* Features Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {vehicle.features.slice(0, 2).map((feature, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs rounded-full bg-muted text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button
                    onClick={scrollToBooking}
                    className="w-full font-semibold gradient-primary text-primary-foreground transition-all duration-300 hover:scale-[1.02]"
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
