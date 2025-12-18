import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Snowflake, Check, Phone, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingFormModal from "@/components/BookingFormModal";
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
    description: "Compact and fuel-efficient sedan perfect for city rides and short trips. Ideal for budget-conscious travelers.",
    features: ["Fuel Efficient", "Compact & Agile", "Budget Friendly", "Easy Parking", "Smooth Ride"],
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
    description: "Perfect for family trips with ample space and comfort. The Ertiga offers a smooth ride with excellent fuel efficiency.",
    features: ["Extra Legroom", "Family Friendly", "Spacious Interior", "USB Charging", "Comfortable Seats"],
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
    description: "Modern premium MPV with advanced features and superior comfort. Ideal for those who want style and functionality.",
    features: ["Sunroof", "Ventilated Seats", "Premium Audio", "Wireless Charging", "360° Camera"],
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
    description: "The epitome of luxury travel. Premium interiors with captain seats provide an unmatched travel experience.",
    features: ["Luxury Interiors", "Reclining Seats", "Premium Comfort", "Entertainment System", "Privacy Glass"],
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
    description: "Perfect for group travel and pilgrimages. Spacious seating with ample luggage space for long journeys.",
    features: ["Group Travel", "Ample Space", "Long Distance Ready", "Pushback Seats", "Overhead Storage"],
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
    description: "Ultimate choice for large groups. Premium seating and maximum comfort for corporate events and large family gatherings.",
    features: ["Large Groups", "Premium Seating", "Maximum Comfort", "Individual AC Vents", "Reading Lights"],
    popular: false,
  },
];

const FleetPage = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingVehicle, setBookingVehicle] = useState("");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll(".fleet-card");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const handleBookNow = (vehicleName: string) => {
    setBookingVehicle(vehicleName);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 animate-fade-in">
            Our Premium Fleet
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Choose Your <span className="text-gradient">Perfect Ride</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8 animate-fade-in">
            From compact MPVs to luxury vans, we have the perfect vehicle for every journey. 
            All our vehicles are well-maintained, sanitized, and driven by professional chauffeurs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
            <a href="tel:+917203099935">
              <Button className="gradient-primary text-secondary font-semibold px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <Phone className="w-5 h-5 mr-2" />
                Call to Book: +91 72030 99935
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section ref={sectionRef} className="py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid gap-8">
            {vehicles.map((vehicle, index) => (
              <div
                key={index}
                data-index={index}
                className={`fleet-card group relative bg-card rounded-3xl overflow-hidden border-2 transition-all duration-700 ${
                  visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${
                  selectedVehicle === index
                    ? "border-primary shadow-2xl"
                    : "border-transparent hover:border-primary/30 shadow-lg hover:shadow-xl"
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedVehicle(selectedVehicle === index ? null : index)}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 md:h-96 overflow-hidden">
                    {vehicle.popular && (
                      <div className="absolute top-4 left-4 z-10 px-4 py-2 gradient-primary rounded-full text-sm font-semibold text-secondary">
                        Most Popular
                      </div>
                    )}
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent md:bg-gradient-to-l" />
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <div className="mb-4">
                      <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
                        {vehicle.type}
                      </p>
                      <h2 className="text-3xl md:text-4xl font-bold mb-2">{vehicle.name}</h2>
                      <p className="text-4xl font-bold text-primary">{vehicle.price}</p>
                    </div>

                    <p className="text-muted-foreground mb-6">{vehicle.description}</p>

                    {/* Specs */}
                    <div className="flex items-center gap-6 mb-6">
                      <div className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-xl">
                        <Users className="w-5 h-5 text-primary" />
                        <span className="font-semibold">{vehicle.passengers} Seats</span>
                      </div>
                      <div className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-xl">
                        <Briefcase className="w-5 h-5 text-primary" />
                        <span className="font-semibold">{vehicle.luggage} Bags</span>
                      </div>
                      {vehicle.ac && (
                        <div className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-xl">
                          <Snowflake className="w-5 h-5 text-blue-500" />
                          <span className="font-semibold">AC</span>
                        </div>
                      )}
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {vehicle.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-muted-foreground">
                          <Check className="w-5 h-5 text-primary shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookNow(vehicle.name);
                        }}
                        className="flex-1 gradient-primary text-secondary font-semibold py-6 text-lg group/btn"
                      >
                        Book Now
                        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                      <a href="https://api.whatsapp.com/send?phone=7203099935" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="py-6 px-6 border-primary text-primary hover:bg-primary hover:text-secondary">
                          WhatsApp
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Ready to Book Your Ride?
          </h2>
          <p className="text-secondary/80 text-lg mb-8 max-w-xl mx-auto">
            Call us now or send a WhatsApp message to book your preferred vehicle instantly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+917203099935">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8 py-6 text-lg">
                <Phone className="w-5 h-5 mr-2" />
                +91 72030 99935
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedVehicle={bookingVehicle}
      />
    </div>
  );
};

export default FleetPage;
