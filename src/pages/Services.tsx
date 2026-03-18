import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";

const allServices = [
  { id: "1", title: "Complete Home Electrical Wiring", provider: "Rajesh Kumar", category: "Electricians", rating: 4.8, reviewCount: 124, price: "₹500/hr", location: "Koramangala, Bangalore", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop" },
  { id: "2", title: "Mathematics & Science Tutor", provider: "Priya Sharma", category: "Tutoring", rating: 4.9, reviewCount: 89, price: "₹400/hr", location: "HSR Layout, Bangalore", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=250&fit=crop" },
  { id: "3", title: "Personal Fitness Training", provider: "Amit Patel", category: "Fitness", rating: 4.7, reviewCount: 67, price: "₹600/hr", location: "Indiranagar, Bangalore", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop" },
  { id: "4", title: "Interior Painting Services", provider: "Suresh Reddy", category: "Painting", rating: 4.6, reviewCount: 53, price: "₹350/hr", location: "Whitefield, Bangalore", image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&h=250&fit=crop" },
  { id: "5", title: "Plumbing & Pipe Repair", provider: "Vijay Singh", category: "Plumbing", rating: 4.5, reviewCount: 42, price: "₹450/hr", location: "Jayanagar, Bangalore", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=250&fit=crop" },
  { id: "6", title: "Laptop & Desktop Repair", provider: "Karthik M", category: "IT Support", rating: 4.8, reviewCount: 78, price: "₹300/hr", location: "MG Road, Bangalore", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=250&fit=crop" },
  { id: "7", title: "Hair Styling & Makeup", provider: "Meera Nair", category: "Salon & Spa", rating: 4.9, reviewCount: 112, price: "₹800/session", location: "JP Nagar, Bangalore", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=250&fit=crop" },
  { id: "8", title: "Home Appliance Repair", provider: "Ravi Kumar", category: "Home Repair", rating: 4.4, reviewCount: 35, price: "₹400/hr", location: "BTM Layout, Bangalore", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop" },
];

const categories = ["All", "Electricians", "Tutoring", "Fitness", "Painting", "Plumbing", "IT Support", "Salon & Spa", "Home Repair"];

const Services = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = allServices.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.provider.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground">Browse Services</h1>
        <p className="mt-2 text-muted-foreground">Find and book trusted professionals near you</p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search services or providers..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={activeCategory === cat ? "default" : "secondary"}
              className="cursor-pointer px-3 py-1.5 text-sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center text-muted-foreground">
            <p className="text-lg">No services found.</p>
            <p className="text-sm">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Services;
