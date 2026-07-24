import { Button } from "@/components/ui/button";
import { Heart, MapPin, Clock, Phone } from "lucide-react";
import { useState } from "react";

/**
 * Peace Cafe - Aesthetic Landing Page
 * Design: Serene Minimalism with Organic Warmth
 * Color Palette: Warm sage green, burnt sienna, cream, deep charcoal
 * Typography: Playfair Display (serif) + Poppins (sans-serif)
 */

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: "coffee" | "juice";
}

const menuItems: MenuItem[] = [
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Silky microfoam, perfectly balanced espresso",
    price: "$4.50",
    image: "/manus-storage/cappuccino_c3fb930d.png",
    category: "coffee",
  },
  {
    id: "flat-white",
    name: "Flat White",
    description: "Velvety smooth, rich and creamy",
    price: "$4.75",
    image: "/manus-storage/flat-white_19f3ff3e.png",
    category: "coffee",
  },
  {
    id: "chai-latte",
    name: "Chai Latte",
    description: "Spiced, warming, aromatic blend",
    price: "$4.25",
    image: "/manus-storage/chai-latte_2abfc997.png",
    category: "coffee",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description: "Earthy, energizing, hand-whisked",
    price: "$5.00",
    image: "/manus-storage/matcha-latte_6148da97.png",
    category: "coffee",
  },
  {
    id: "citrus-sunrise",
    name: "Citrus Sunrise",
    description: "Orange, lemon, ginger - fresh & bright",
    price: "$5.50",
    image: "/manus-storage/citrus-sunrise_9a38731c.png",
    category: "juice",
  },
  {
    id: "berry-bliss",
    name: "Berry Bliss",
    description: "Mixed berries, acai - antioxidant rich",
    price: "$5.75",
    image: "/manus-storage/berry-bliss_78261f43.png",
    category: "juice",
  },
  {
    id: "tropical-green",
    name: "Tropical Green",
    description: "Mango, pineapple, spinach - detox blend",
    price: "$5.50",
    image: "/manus-storage/tropical-green_8df5755e.png",
    category: "juice",
  },
  {
    id: "pomegranate-glow",
    name: "Pomegranate Glow",
    description: "Pomegranate, beet, apple - luxurious",
    price: "$6.00",
    image: "/manus-storage/pomegranate-glow_31b38b69.png",
    category: "juice",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<"coffee" | "juice" | "all">("all");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/peace-cafe-logo_2b20ada0.png"
              alt="Peace Cafe"
              className="w-10 h-10"
            />
            <span className="text-xl font-bold text-primary">Peace</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-foreground hover:text-primary transition-colors">
              Our Rituals
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Visit Us
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Reserve
            </a>
          </div>
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full"
          >
            Reserve
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-12 md:pb-24 relative overflow-hidden">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Hero Image */}
          <div className="relative h-96 md:h-full md:min-h-screen flex items-center justify-center order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 rounded-3xl" />
            <img
              src="/manus-storage/hero-cafe_25e1f6d2.png"
              alt="Peace Cafe Interior"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>

          {/* Hero Text */}
          <div className="space-y-6 order-1 md:order-2">
            <div className="inline-block px-4 py-2 bg-secondary rounded-full">
              <span className="text-sm text-foreground font-medium">✨ A Sanctuary for Ritual</span>
            </div>
            <h1 className="text-5xl md:text-6xl leading-tight">
              Slow your mornings
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
              Every drink is hand-crafted with intention. From the first sip to the last, each moment is an invitation to pause, breathe, and reconnect with yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
              >
                Explore Our Rituals
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary/5 rounded-full"
              >
                Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Wave */}
      <div className="relative h-24 bg-gradient-to-b from-background to-secondary">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="currentColor"
            className="text-secondary"
          />
        </svg>
      </div>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4">Curated Rituals</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Each drink is a moment of intention. Hand-pulled espresso, spiced warmth, and vibrant fresh juices—every sip invites you to slow down.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center gap-4 mb-16 flex-wrap">
            {["all", "coffee", "juice"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as "coffee" | "juice" | "all")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-white text-foreground border border-border hover:border-primary"
                }`}
              >
                {cat === "all" ? "All" : cat === "coffee" ? "Coffee & Chai" : "Fresh Juices"}
              </button>
            ))}
          </div>

          {/* Menu Grid - Staggered Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 auto-rows-max">
            {filteredItems.map((item, index) => {
              const staggerClass = index % 4 === 0 ? "md:mt-0" : index % 4 === 1 ? "md:mt-8" : index % 4 === 2 ? "md:mt-16" : "md:mt-24";
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`group cursor-pointer ${staggerClass}`}
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.08}s both`,
                  }}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    {/* Image Container */}
                    <div className="relative h-72 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-foreground/70 mt-2 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <span className="text-lg font-semibold text-primary">{item.price}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-primary hover:bg-primary/10 text-xs"
                        >
                          Reserve
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Open Daily</h3>
              <p className="text-foreground/70">
                7:00 AM - 7:00 PM<br />
                Closed Mondays
              </p>
            </div>
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Find Us</h3>
              <p className="text-foreground/70">
                123 Peaceful Street<br />
                Serenity City, SC 12345
              </p>
            </div>
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Get in Touch</h3>
              <p className="text-foreground/70">
                (555) 123-4567<br />
                hello@peacecafe.com
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary">
        <div className="container max-w-2xl text-center space-y-8">
          <div>
            <h2 className="text-4xl mb-4">Reserve a Moment</h2>
            <p className="text-lg text-foreground/70">
              Whether it's a quiet morning ritual or an afternoon escape, we invite you to join us. Every visit is a chance to pause and reconnect.
            </p>
          </div>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
          >
            Reserve a Table
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-secondary to-primary/20 border-t border-border py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/manus-storage/peace-cafe-logo_2b20ada0.png"
                  alt="Peace Cafe"
                  className="w-10 h-10"
                />
                <span className="font-bold text-xl text-primary">Peace</span>
              </div>
              <p className="text-foreground/70 leading-relaxed">A sanctuary for mindful rituals. Every visit is a moment to slow down and reconnect.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Rituals</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#menu" className="hover:text-primary transition-colors">
                    Coffee & Chai
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-primary transition-colors">
                    Fresh Juices
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Visit</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    Hours & Location
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors">
                    Reserve a Moment
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-foreground/60">
            <p>&copy; 2026 Peace Cafe. Crafted with intention and care.</p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (prefers-reduced-motion: no-preference) {
          .group {
            animation: fadeInUp 0.6s ease-out;
          }
        }
      `}</style>
    </div>
  );
}
