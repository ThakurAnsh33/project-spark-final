import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CalendarDays,
  Clock,
  Star,
  Bookmark,
  Settings,
  User,
  LogOut,
} from "lucide-react";

const bookings = [
  { id: "1", service: "Electrical Wiring", provider: "Rajesh Kumar", date: "Mar 5, 2026", time: "10:00 AM", status: "Confirmed" },
  { id: "2", service: "Math Tutoring", provider: "Priya Sharma", date: "Mar 8, 2026", time: "3:00 PM", status: "Pending" },
  { id: "3", service: "Home Painting", provider: "Suresh Reddy", date: "Feb 20, 2026", time: "9:00 AM", status: "Completed" },
];

const statusColor: Record<string, string> = {
  Confirmed: "bg-success/10 text-success",
  Pending: "bg-warning/10 text-warning",
  Completed: "bg-muted text-muted-foreground",
};

const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-2">
            <div className="rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <User className="h-8 w-8" />
              </div>
              <h3 className="mt-3 font-semibold text-foreground">John Doe</h3>
              <p className="text-sm text-muted-foreground">john@example.com</p>
              <Badge className="mt-2" variant="secondary">User</Badge>
            </div>
            <nav className="rounded-2xl border bg-card p-3 shadow-soft">
              {[
                { icon: CalendarDays, label: "My Bookings", active: true },
                { icon: Bookmark, label: "Saved Services", active: false },
                { icon: Star, label: "My Reviews", active: false },
                { icon: Settings, label: "Settings", active: false },
                { icon: LogOut, label: "Logout", active: false },
              ].map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors ${
                    item.active ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main */}
          <main>
            <h1 className="text-2xl font-bold text-foreground">My Bookings</h1>
            <p className="mt-1 text-muted-foreground">Manage your service bookings</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Total Bookings", value: "12", icon: CalendarDays },
                { label: "Upcoming", value: "2", icon: Clock },
                { label: "Reviews Given", value: "8", icon: Star },
              ].map((stat) => (
                <Card key={stat.label} className="flex items-center gap-4 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              {bookings.map((b) => (
                <Card key={b.id} className="flex items-center justify-between p-5">
                  <div>
                    <h4 className="font-semibold text-foreground">{b.service}</h4>
                    <p className="text-sm text-muted-foreground">by {b.provider}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />{b.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{b.time}</span>
                    </div>
                  </div>
                  <Badge className={statusColor[b.status]}>{b.status}</Badge>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserDashboard;
