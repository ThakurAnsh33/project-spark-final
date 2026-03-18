import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CalendarDays,
  DollarSign,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Settings,
  LogOut,
  Plus,
} from "lucide-react";

const providerBookings = [
  { id: "1", service: "Electrical Wiring", customer: "Anita M.", date: "Mar 5, 2026", status: "Pending" },
  { id: "2", service: "Electrical Repair", customer: "Rohan K.", date: "Mar 7, 2026", status: "Accepted" },
  { id: "3", service: "Light Installation", customer: "Deepa S.", date: "Feb 28, 2026", status: "Completed" },
];

const statusColor: Record<string, string> = {
  Pending: "bg-warning/10 text-warning",
  Accepted: "bg-success/10 text-success",
  Completed: "bg-muted text-muted-foreground",
};

const ProviderDashboard = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-2">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-8 w-8" />
            </div>
            <h3 className="mt-3 font-semibold text-foreground">Rajesh Kumar</h3>
            <p className="text-sm text-muted-foreground">rajesh@provider.com</p>
            <Badge className="mt-2" variant="secondary">Provider</Badge>
          </div>
          <nav className="rounded-2xl border bg-card p-3 shadow-soft">
            {[
              { icon: CalendarDays, label: "Booking Requests", active: true },
              { icon: Package, label: "My Services", active: false },
              { icon: DollarSign, label: "Earnings", active: false },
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

        <main>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Provider Dashboard</h1>
              <p className="mt-1 text-muted-foreground">Manage your services and bookings</p>
            </div>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Add Service</Button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {[
              { label: "Total Bookings", value: "47", icon: CalendarDays },
              { label: "Pending", value: "3", icon: Clock },
              { label: "Completed", value: "38", icon: CheckCircle },
              { label: "Earnings", value: "₹24,500", icon: DollarSign },
            ].map((stat) => (
              <Card key={stat.label} className="flex items-center gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </Card>
            ))}
          </div>

          <h2 className="mt-8 text-lg font-semibold text-foreground">Recent Booking Requests</h2>
          <div className="mt-4 space-y-3">
            {providerBookings.map((b) => (
              <Card key={b.id} className="flex items-center justify-between p-5">
                <div>
                  <h4 className="font-semibold text-foreground">{b.service}</h4>
                  <p className="text-sm text-muted-foreground">Customer: {b.customer}</p>
                  <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />{b.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={statusColor[b.status]}>{b.status}</Badge>
                  {b.status === "Pending" && (
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-success hover:text-success">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
    <Footer />
  </div>
);

export default ProviderDashboard;
