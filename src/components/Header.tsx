import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, Car } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Our Fleet", href: "#fleet" },
    { name: "Book Now", href: "#booking" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "glass shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("#home")}>
          <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-md">
            <Car className="w-7 h-7 text-secondary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground font-serif">Swift Rides</h1>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Premium Travel</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-foreground/80 hover:text-primary font-medium transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+919876543210" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            <span className="font-semibold">+91 98765 43210</span>
          </a>
          <Button
            onClick={() => scrollToSection("#booking")}
            className="gradient-primary text-secondary font-semibold px-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Book a Ride
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 glass shadow-lg transition-all duration-500 ease-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-foreground hover:text-primary font-medium py-2 text-left transition-colors"
            >
              {link.name}
            </button>
          ))}
          <a href="tel:+919876543210" className="flex items-center gap-2 text-foreground py-2">
            <Phone className="w-4 h-4" />
            <span className="font-semibold">+91 98765 43210</span>
          </a>
          <Button
            onClick={() => scrollToSection("#booking")}
            className="gradient-primary text-secondary font-semibold w-full"
          >
            Book a Ride
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
