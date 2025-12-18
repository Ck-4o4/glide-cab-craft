import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Calculator, Car, MapPin } from "lucide-react";

import swiftDzire from "@/assets/swift-dzire.jpg";
import marutiErtiga from "@/assets/maruti-ertiga.jpg";
import kiaCarens from "@/assets/kia-carens.jpg";
import toyotaCrysta from "@/assets/toyota-crysta.jpg";
import forceTraveller from "@/assets/force-traveller.jpg";
import forceUrbania from "@/assets/force-urbania.jpg";

const vehicles = [
  { name: "Maruti Swift Dzire", pricePerKm: 10, capacity: "4 Passengers", image: swiftDzire },
  { name: "Maruti Ertiga", pricePerKm: 13, capacity: "6 Passengers", image: marutiErtiga },
  { name: "Kia Carens", pricePerKm: 14, capacity: "6 Passengers", image: kiaCarens },
  { name: "Toyota Crysta", pricePerKm: 20, capacity: "6 Passengers", image: toyotaCrysta },
  { name: "Force Traveller", pricePerKm: 29, capacity: "12 Passengers", image: forceTraveller },
  { name: "Force Urbania", pricePerKm: 32, capacity: "12 Passengers", image: forceUrbania },
];

const PricingCalculatorPage = () => {
  const [distance, setDistance] = useState<string>("");
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);

  const calculatedPrice = selectedVehicle !== null && distance
    ? vehicles[selectedVehicle].pricePerKm * parseFloat(distance)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Calculator className="w-4 h-4" />
              <span className="text-sm font-medium">Trip Cost Estimator</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">
              Pricing <span className="text-gradient">Calculator</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Estimate your trip cost by selecting a vehicle and entering the distance
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vehicle Selection */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif flex items-center gap-2">
                <Car className="w-6 h-6 text-primary" />
                Select Vehicle
              </h2>
              <div className="grid gap-4">
                {vehicles.map((vehicle, index) => (
                  <Card
                    key={vehicle.name}
                    onClick={() => setSelectedVehicle(index)}
                    className={`p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      selectedVehicle === index
                        ? "ring-2 ring-primary bg-primary/5"
                        : "hover:bg-muted/50"
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-20 h-14 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{vehicle.name}</h3>
                        <p className="text-sm text-muted-foreground">{vehicle.capacity}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-primary">₹{vehicle.pricePerKm}</span>
                        <span className="text-sm text-muted-foreground">/km</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Distance & Result */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold font-serif flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-primary" />
                  Enter Distance
                </h2>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="Enter distance in kilometers"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    className="text-lg py-6 pr-16"
                    min="0"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                    km
                  </span>
                </div>
              </div>

              {/* Result Card */}
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h3 className="text-lg font-medium text-muted-foreground mb-2">Estimated Trip Cost</h3>
                <div className="text-5xl font-bold text-gradient mb-4">
                  ₹{calculatedPrice.toLocaleString('en-IN')}
                </div>
                {selectedVehicle !== null && distance && (
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Vehicle: {vehicles[selectedVehicle].name}</p>
                    <p>Distance: {distance} km × ₹{vehicles[selectedVehicle].pricePerKm}/km</p>
                  </div>
                )}
                {(!selectedVehicle && selectedVehicle !== 0) && (
                  <p className="text-sm text-muted-foreground">Please select a vehicle</p>
                )}
                {!distance && (
                  <p className="text-sm text-muted-foreground">Please enter distance</p>
                )}
              </Card>

              <Button
                onClick={() => window.open(`https://api.whatsapp.com/send?phone=917203099935&text=Hi, I'd like to book a ${selectedVehicle !== null ? vehicles[selectedVehicle].name : 'vehicle'} for ${distance || '___'} km. Estimated cost: ₹${calculatedPrice}`, '_blank')}
                className="w-full gradient-primary text-secondary font-semibold py-6 text-lg hover:scale-105 transition-transform"
                disabled={selectedVehicle === null || !distance}
              >
                Book This Trip on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PricingCalculatorPage;
