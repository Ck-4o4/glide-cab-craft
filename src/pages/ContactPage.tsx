import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Joggers Park", "Jamnagar, Gujarat"],
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 72030 99935"],
    color: "bg-green-500/10 text-green-500",
    link: "tel:+917203099935",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@kanhacabs.com"],
    color: "bg-purple-500/10 text-purple-500",
    link: "mailto:info@kanhacabs.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["24/7 Service Available", "Support: 8AM - 10PM"],
    color: "bg-orange-500/10 text-orange-500",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 animate-fade-in">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            We'd Love to <span className="text-gradient">Hear From You</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-in">
            Have questions or need assistance? Our team is here to help you 24/7. 
            Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-8 relative">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-border hover:border-primary/30 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl ${info.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                  {info.title}
                </h3>
                {info.details.map((detail, i) => (
                  info.link ? (
                    <a key={i} href={info.link} className="block text-muted-foreground hover:text-primary transition-colors">
                      {detail}
                    </a>
                  ) : (
                    <p key={i} className="text-muted-foreground">
                      {detail}
                    </p>
                  )
                ))}
                <div className="absolute bottom-0 left-0 right-0 h-1 gradient-primary rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* WhatsApp CTA & Map */}
            <div className="space-y-8">
              {/* WhatsApp Card */}
              <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-3xl p-8 border border-green-500/20 animate-fade-in">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-green-500 flex items-center justify-center shrink-0 shadow-lg">
                    <MessageCircle className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-2xl mb-3">Quick Chat on WhatsApp</h3>
                    <p className="text-muted-foreground mb-6">
                      Get instant responses to your queries. Our team is available on WhatsApp for quick assistance and instant bookings.
                    </p>
                    <Button
                      asChild
                      size="lg"
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8"
                    >
                      <a href="https://api.whatsapp.com/send?phone=7203099935" target="_blank" rel="noopener noreferrer">
                        Chat Now
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Map/Location */}
              <div className="bg-card rounded-3xl p-8 shadow-lg border border-border animate-fade-in">
                <h3 className="font-bold text-2xl mb-6">Find Us</h3>
                <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.8367714073944!2d70.06891827596865!3d22.469903837999615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca82c91e5d5d%3A0xae49c9ed4f15e0fe!2sJoggers%20Park!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Kanha Cabs Location"
                  />
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Joggers Park, Jamnagar, Gujarat</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-3xl p-8 md:p-10 shadow-xl border border-border animate-fade-in">
              <h3 className="text-3xl font-bold mb-2">Send us a Message</h3>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="font-medium text-base">Full Name</Label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-14 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="font-medium text-base">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="h-14 text-base"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone" className="font-medium text-base">Phone Number</Label>
                  <Input
                    id="contact-phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-14 text-base"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="font-medium text-base">Message</Label>
                  <Textarea
                    id="contact-message"
                    placeholder="How can we help you? Tell us about your travel requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="text-base resize-none"
                  />
                </div>
                <Button type="submit" className="w-full gradient-primary text-secondary font-semibold py-7 text-lg group">
                  Send Message
                  <Send className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Need Immediate Assistance?
          </h2>
          <p className="text-secondary/80 text-lg mb-8 max-w-xl mx-auto">
            Call us directly for instant booking or emergency support. We're available 24/7.
          </p>
          <a href="tel:+917203099935">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-10 py-7 text-xl shadow-xl">
              <Phone className="w-6 h-6 mr-3" />
              +91 72030 99935
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
