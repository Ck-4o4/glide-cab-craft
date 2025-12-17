import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar, MapPin, User, Phone, Mail, Car, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVehicle?: string;
}

const vehicles = [
  { name: "Maruti Ertiga", price: "₹13/km" },
  { name: "Kia Carens", price: "₹14/km" },
  { name: "Toyota Crysta", price: "₹20/km" },
  { name: "Force Traveller", price: "₹29/km" },
  { name: "Force Urbania", price: "₹32/km" },
];

const BookingFormModal = ({ isOpen, onClose, selectedVehicle }: BookingFormModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    vehicle: selectedVehicle || "",
    passengers: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-booking-email", {
        body: formData,
      });

      if (error) throw error;

      if (!data?.ok) {
        const description = data?.needsDomainVerification
          ? "Email sending is blocked until you verify your sending domain in Resend. After verification, set RESEND_FROM_EMAIL to your domain email."
          : "Email service couldn't send right now. Please try again or contact us on WhatsApp.";

        toast({
          title: "Booking request not emailed yet",
          description,
        });

        return;
      }

      toast({
        title: "Booking Request Sent!",
        description: "We'll contact you within 30 minutes to confirm your booking.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        pickup: "",
        dropoff: "",
        date: "",
        time: "",
        vehicle: "",
        passengers: "",
        message: "",
      });
      onClose();
    } catch (error) {
      console.error("Error sending booking:", error);
      toast({
        title: "Booking request failed",
        description: "Please try again, or contact us on WhatsApp for faster response.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Car className="w-6 h-6 text-primary" />
            Book Your Ride
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Personal Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="booking-name">Full Name *</Label>
                <Input
                  id="booking-name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => updateFormData("name", e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="booking-phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="booking-phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                    required
                    className="h-12 pl-10"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-email">Email (Optional)</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="booking-email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  className="h-12 pl-10"
                />
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Trip Details
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="booking-pickup">Pickup Location *</Label>
                <Input
                  id="booking-pickup"
                  placeholder="Enter pickup address"
                  value={formData.pickup}
                  onChange={(e) => updateFormData("pickup", e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="booking-dropoff">Drop-off Location *</Label>
                <Input
                  id="booking-dropoff"
                  placeholder="Enter destination"
                  value={formData.dropoff}
                  onChange={(e) => updateFormData("dropoff", e.target.value)}
                  required
                  className="h-12"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="booking-date">Travel Date *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="booking-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateFormData("date", e.target.value)}
                    required
                    className="h-12 pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="booking-time">Pickup Time *</Label>
                <Input
                  id="booking-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateFormData("time", e.target.value)}
                  required
                  className="h-12"
                />
              </div>
            </div>
          </div>

          {/* Vehicle Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Car className="w-5 h-5 text-primary" />
              Vehicle Preference
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="booking-vehicle">Select Vehicle *</Label>
                <Select
                  value={formData.vehicle}
                  onValueChange={(value) => updateFormData("vehicle", value)}
                  required
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Choose a vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((v) => (
                      <SelectItem key={v.name} value={v.name}>
                        {v.name} - {v.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="booking-passengers">Number of Passengers</Label>
                <Select
                  value={formData.passengers}
                  onValueChange={(value) => updateFormData("passengers", value)}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select passengers" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((n) => (
                      <SelectItem key={n} value={n.toString()}>
                        {n} {n === 1 ? "Passenger" : "Passengers"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="booking-message">Additional Notes</Label>
            <Textarea
              id="booking-message"
              placeholder="Any special requirements? (e.g., extra stops, luggage info)"
              value={formData.message}
              onChange={(e) => updateFormData("message", e.target.value)}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-12"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 gradient-primary text-secondary font-semibold h-12"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Submit Booking
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingFormModal;
