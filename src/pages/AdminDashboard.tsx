import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Users,
  Package,
  CalendarDays,
  ShieldCheck,
  TrendingUp,
  Ban,
  CheckCircle,
  XCircle,
  User,
  Settings,
  LogOut,
  BarChart3,
} from "lucide-react";

const pendingProviders = [
  { id: "1", name: "Ananya R.", email: "ananya@email.com", service: "Yoga Trainer", date: "Mar 1, 2026" },
  { id: "2", name: "Vikram B.", email: "vikram@email.com", service: "Carpenter", date: "Mar 2, 2026" },
];

const recentBookings = [
  { id: "1", user: "Deepa S.", provider: "Rajesh Kumar", service: "Electrical Wiring", status: "Completed" },
  { id: "2", user: "Rohan K.", provider: "Priya Sharma", service: "Math Tutoring", status: "In Progress" },
  { id: "3", user: "Anita M.", provider: "Amit Patel", service: "Fitness Training", status: "Cancelled" },
];

const statusColor: Record<string, string> = {
  Completed: "bg-success/10 text-success",
  "In Progress": "bg-primary/10 text-primary",
  Cancelled: "bg-destructive/10 text-destructive",
};

const AdminDashboard = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-2">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="mt-3 font-semibold text-foreground">Admin Panel</h3>
            <p className="text-sm text-muted-foreground">admin@Community Service Hub.com</p>
            <Badge className="mt-2 bg-accent/10 text-accent">Admin</Badge>
          </div>
          <nav className="rounded-2xl border bg-card p-3 shadow-soft">
            {[
              { icon: BarChart3, label: "Overview", active: true },
              { icon: Users, label: "Users & Providers", active: false },
              { icon: CalendarDays, label: "All Bookings", active: false },
              { icon: Package, label: "Services", active: false },
              { icon: Ban, label: "Blocked Accounts", active: false },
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
          <h1 className="text-2xl font-bold text-foreground">Platform Overview</h1>
          <p className="mt-1 text-muted-foreground">Monitor all activity across Community Service Hub</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Users", value: "1,234", icon: Users, change: "+12%" },
              { label: "Providers", value: "186", icon: Package, change: "+8%" },
              { label: "Bookings", value: "3,421", icon: CalendarDays, change: "+23%" },
              { label: "Revenue", value: "₹2.4L", icon: TrendingUp, change: "+15%" },
            ].map((stat) => (
              <Card key={stat.label} className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-success">{stat.change}</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>

          <h2 className="mt-8 text-lg font-semibold text-foreground">Pending Provider Approvals</h2>
          <div className="mt-4 space-y-3">
            {pendingProviders.map((p) => (
              <Card key={p.id} className="flex items-center justify-between p-5">
                <div>
                  <h4 className="font-semibold text-foreground">{p.name}</h4>
                  <p className="text-sm text-muted-foreground">{p.email} · {p.service}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Applied: {p.date}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="gap-1 bg-success hover:bg-success/90 text-success-foreground">
                    <CheckCircle className="h-4 w-4" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="gap-1 text-destructive border-destructive/30 hover:bg-destructive/10">
                    <XCircle className="h-4 w-4" /> Reject
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <h2 className="mt-8 text-lg font-semibold text-foreground">Recent Bookings</h2>
          <div className="mt-4 space-y-3">
            {recentBookings.map((b) => (
              <Card key={b.id} className="flex items-center justify-between p-5">
                <div>
                  <h4 className="font-semibold text-foreground">{b.service}</h4>
                  <p className="text-sm text-muted-foreground">{b.user} → {b.provider}</p>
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

export default AdminDashboard;
