import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Calendar, Clock, Car, ArrowRight, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { number: 1, title: "Location", icon: MapPin },
  { number: 2, title: "Schedule", icon: Calendar },
  { number: 3, title: "Vehicle", icon: Car },
  { number: 4, title: "Confirm", icon: CheckCircle2 },
];

const BookingForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    vehicle: "",
    name: "",
    phone: "",
    email: "",
  });
  const { toast } = useToast();

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    toast({
      title: "Booking Confirmed!",
      description: "We'll send you a confirmation shortly. Thank you for choosing Swift Rides!",
    });
    setCurrentStep(1);
    setFormData({
      pickup: "",
      dropoff: "",
      date: "",
      time: "",
      vehicle: "",
      name: "",
      phone: "",
      email: "",
    });
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="booking" className="py-24 gradient-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-4">
            Easy Booking
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-secondary-foreground">
            Book Your Ride in <span className="text-gradient">Minutes</span>
          </h2>
          <p className="text-secondary-foreground/70 text-lg">
            Simple 4-step booking process. No hidden charges, transparent pricing.
          </p>
        </div>

        {/* Booking Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-2xl overflow-hidden">
            {/* Progress Steps */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                        currentStep >= step.number
                          ? "gradient-primary text-secondary shadow-lg"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div className="hidden md:block">
                      <p className="text-xs text-muted-foreground">Step {step.number}</p>
                      <p className={`font-semibold ${currentStep >= step.number ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`hidden md:block w-20 h-1 mx-4 rounded-full transition-all duration-500 ${
                        currentStep > step.number ? "gradient-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form Content */}
            <div className="p-8">
              {/* Step 1: Location */}
              <div className={`space-y-6 transition-all duration-500 ${currentStep === 1 ? "block" : "hidden"}`}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="pickup" className="text-foreground font-medium">Pickup Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="pickup"
                        placeholder="Enter pickup address"
                        value={formData.pickup}
                        onChange={(e) => updateFormData("pickup", e.target.value)}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dropoff" className="text-foreground font-medium">Drop-off Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                      <Input
                        id="dropoff"
                        placeholder="Enter drop-off address"
                        value={formData.dropoff}
                        onChange={(e) => updateFormData("dropoff", e.target.value)}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Schedule */}
              <div className={`space-y-6 transition-all duration-500 ${currentStep === 2 ? "block" : "hidden"}`}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-foreground font-medium">Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => updateFormData("date", e.target.value)}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-foreground font-medium">Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => updateFormData("time", e.target.value)}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Vehicle */}
              <div className={`space-y-6 transition-all duration-500 ${currentStep === 3 ? "block" : "hidden"}`}>
                <div className="space-y-2">
                  <Label htmlFor="vehicle" className="text-foreground font-medium">Select Vehicle</Label>
                  <Select value={formData.vehicle} onValueChange={(value) => updateFormData("vehicle", value)}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Choose your vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="swift-sedan">Swift Sedan - ₹12/km</SelectItem>
                      <SelectItem value="premium-sedan">Premium Sedan - ₹18/km</SelectItem>
                      <SelectItem value="luxury-suv">Luxury SUV - ₹25/km</SelectItem>
                      <SelectItem value="family-van">Family Van - ₹22/km</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Step 4: Confirm */}
              <div className={`space-y-6 transition-all duration-500 ${currentStep === 4 ? "block" : "hidden"}`}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground font-medium">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-foreground font-medium">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className="px-6"
                >
                  Previous
                </Button>
                {currentStep < 4 ? (
                  <Button
                    onClick={handleNext}
                    className="gradient-primary text-secondary px-8 font-semibold group"
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="gradient-primary text-secondary px-8 font-semibold"
                  >
                    Confirm Booking
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
