import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Search,
  Zap,
  Paintbrush,
  BookOpen,
  Dumbbell,
  Wrench as WrenchIcon,
  Monitor,
  Scissors,
  ArrowRight,
  Shield,
  Clock,
  Star,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import ServiceCard from "@/components/ServiceCard";

const categories = [
  { icon: Zap, title: "Electricians", count: 48, to: "/services?cat=electricians" },
  { icon: WrenchIcon, title: "Plumbing", count: 35, to: "/services?cat=plumbing" },
  { icon: Paintbrush, title: "Painters", count: 29, to: "/services?cat=painting" },
  { icon: BookOpen, title: "Tutors", count: 62, to: "/services?cat=tutoring" },
  { icon: Dumbbell, title: "Fitness", count: 41, to: "/services?cat=fitness" },
  { icon: Monitor, title: "IT Support", count: 53, to: "/services?cat=it" },
  { icon: Scissors, title: "Salon & Spa", count: 37, to: "/services?cat=salon" },
  { icon: WrenchIcon, title: "Home Repair", count: 44, to: "/services?cat=repair" },
];

const featuredServices = [
  {
    id: "1",
    title: "Complete Home Electrical Wiring",
    provider: "Kuldeep",
    category: "Electricians",
    rating: 4.8,
    reviewCount: 124,
    price: "₹700/hr",
    location: "Rajendra nagar, Orai(Uttar Pradesh)",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop",
  },
  {
    id: "2",
    title: "Mathematics & Science Tutor",
    provider: "Gaya Prasad Rathore",
    category: "Tutoring",
    rating: 4.9,
    reviewCount: 89,
    price: "₹500/hr",
    location: "Shanti nagar, Orai(Uttar Pradesh)",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=250&fit=crop",
  },
  {
    id: "3",
    title: "Personal Fitness Training",
    provider: "Devvaa",
    category: "Fitness",
    rating: 4.7,
    reviewCount: 67,
    price: "₹600/hr",
    location: "Tailor Road, Orai(Uttar Pradesh)",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop",
  },
  {
    id: "4",
    title: "Interior Painting Services",
    provider: "Deepu",
    category: "Painting",
    rating: 4.6,
    reviewCount: 53,
    price: "₹350/hr",
    location: "Rajmarg Road, Orai(Uttar Pradesh)",
    image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&h=250&fit=crop",
  },
];

const steps = [
  {
    icon: Search,
    title: "Search Services",
    description: "Browse through hundreds of local service providers by category or keyword.",
  },
  {
    icon: CheckCircle,
    title: "Book & Confirm",
    description: "Pick your preferred provider, select a time slot, and confirm your booking.",
  },
  {
    icon: Star,
    title: "Rate & Review",
    description: "After the service, rate your experience and help the community.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(172_60%_50%/0.3),transparent_50%)]" />
        <div className="container relative mx-auto px-4 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-6xl">
              Find Trusted Local{" "}
              <span className="text-accent">Service Pros</span>{" "}
              Near You
            </h1>
            <p className="mt-5 text-lg text-primary-foreground/80 md:text-xl">
              Connect with verified electricians, tutors, fitness trainers, and more in your community. Book instantly, pay securely.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 px-6 text-base">
                  Browse Services <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-6 text-base">
                  Become a Provider
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Verified Providers
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Instant Booking
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                4.8★ Average
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">Browse by Category</h2>
          <p className="mt-3 text-muted-foreground">Find the right professional for any job</p>
        </motion.div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <CategoryCard {...cat} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="gradient-warm py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">Featured Services</h2>
              <p className="mt-3 text-muted-foreground">Top-rated professionals in your area</p>
            </div>
            <Link to="/services" className="hidden text-sm font-medium text-primary hover:underline md:block">
              View all →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">How It Works</h2>
          <p className="mt-3 text-muted-foreground">Get started in three simple steps</p>
        </motion.div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <step.icon className="h-8 w-8" />
              </div>
              <div className="mx-auto mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                {i + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero">
        <div className="container mx-auto px-4 py-16 text-center md:py-20">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mt-3 text-primary-foreground/80 text-lg">
            Join thousands of happy customers and trusted service providers
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8">
                Sign Up Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
