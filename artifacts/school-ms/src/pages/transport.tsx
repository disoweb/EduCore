import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Plus, MapPin, Users, Clock, Bus, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_ROUTES = [
  { id: "R01", name: "Island Route 1", points: "Lekki Phase 1 → VI", stops: "Admiralty Way, Ikoyi, Akin Adesola", driver: "Mr. Sunday", phone: "08012345678", amTime: "06:30 AM", pmTime: "03:30 PM", students: 28, status: "Active" },
  { id: "R02", name: "Mainland Route A", points: "Ikeja → VI", stops: "Allen Ave, Maryland, Third Mainland", driver: "Mr. Kazeem", phone: "08123456789", amTime: "06:00 AM", pmTime: "04:00 PM", students: 45, status: "Active" },
  { id: "R03", name: "Ajah Route", points: "Ajah → Lekki", stops: "VGC, Ikate, Chisco", driver: "Mr. Chuks", phone: "07011223344", amTime: "06:45 AM", pmTime: "03:15 PM", students: 32, status: "Active" },
];

const MOCK_FLEET = [
  { id: 1, plate: "LND 234 XA", model: "Toyota Coaster (30-Seater)", driver: "Mr. Sunday", route: "R01", serviced: "12 Oct 2024", status: "Active" },
  { id: 2, plate: "KJA 567 YB", model: "Ford HiAce (18-Seater)", driver: "Mr. Kazeem", route: "R02", serviced: "05 Oct 2024", status: "Active" },
  { id: 3, plate: "EKY 890 ZC", model: "Toyota Coaster (30-Seater)", driver: "Mr. Chuks", route: "R03", serviced: "20 Sep 2024", status: "Maintenance" },
];

export default function Transport() {
  const [activeTab, setActiveTab] = useState<"Routes" | "Fleet">("Routes");
  const [routeView, setRouteView] = useState<ViewMode>("card");
  const [fleetView, setFleetView] = useState<ViewMode>("card");

  return (
    <AppLayout>
      <PageHeader
        title="Transport Management"
        description="Manage school bus routes, fleet maintenance, and student assignments."
        action={
          <button className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{activeTab === "Routes" ? "Add Route" : "Add Vehicle"}</span>
            <span className="sm:hidden">Add</span>
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Routes", value: "8" },
          { label: "Active Buses", value: "6" },
          { label: "Students on Bus", value: "312" },
          { label: "In Maintenance", value: "1" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xl md:text-2xl font-bold mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs + Toggle */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex gap-4 border-b border-border flex-1">
          {["Routes", "Fleet"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn("pb-2 text-sm font-medium transition-colors relative px-1", activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground")}
            >
              {tab}
              {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />}
            </button>
          ))}
        </div>
        {activeTab === "Routes" ? (
          <ViewToggle view={routeView} onChange={setRouteView} />
        ) : (
          <ViewToggle view={fleetView} onChange={setFleetView} />
        )}
      </div>

      {/* ROUTES - CARD */}
      {activeTab === "Routes" && routeView === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_ROUTES.map((route) => (
            <div key={route.id} className="bg-card border border-border rounded-xl shadow-sm p-4 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold">{route.name}</h3>
                    <span className="px-2 py-0.5 bg-muted rounded text-[10px] font-mono font-medium">{route.id}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="h-3 w-3" /> {route.points}</p>
                </div>
                <span className="px-2.5 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">{route.status}</span>
              </div>
              <div className="text-xs space-y-2 mb-4 flex-1">
                <div><span className="text-muted-foreground block">Major Stops</span><span className="font-medium">{route.stops}</span></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="text-muted-foreground block">Morning Pickup</span><span className="font-medium flex items-center gap-1"><Clock className="h-3 w-3" /> {route.amTime}</span></div>
                  <div><span className="text-muted-foreground block">Afternoon Drop</span><span className="font-medium flex items-center gap-1"><Clock className="h-3 w-3" /> {route.pmTime}</span></div>
                </div>
                <div><span className="text-muted-foreground block">Driver</span><span className="font-medium">{route.driver} ({route.phone})</span></div>
              </div>
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm font-medium">
                  <Users className="h-4 w-4 text-muted-foreground" /> {route.students} Students
                </div>
                <button className="text-xs text-primary hover:underline font-medium">View Manifest</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ROUTES - TABLE */}
      {activeTab === "Routes" && routeView === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Route</th>
                  <th className="px-5 py-3.5">Coverage</th>
                  <th className="px-5 py-3.5">Driver</th>
                  <th className="px-5 py-3.5">Morning / Afternoon</th>
                  <th className="px-5 py-3.5">Students</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ROUTES.map((route) => (
                  <tr key={route.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-bold">{route.name}</div>
                      <div className="text-xs font-mono text-muted-foreground">{route.id}</div>
                    </td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">{route.points}</td>
                    <td className="px-5 py-4">
                      <div className="font-medium">{route.driver}</div>
                      <div className="text-xs text-muted-foreground">{route.phone}</div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <div className="flex items-center gap-1"><Clock className="h-3 w-3 text-muted-foreground" /> {route.amTime}</div>
                      <div className="flex items-center gap-1 mt-1"><Clock className="h-3 w-3 text-muted-foreground" /> {route.pmTime}</div>
                    </td>
                    <td className="px-5 py-4 font-semibold">{route.students}</td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">{route.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FLEET - CARD */}
      {activeTab === "Fleet" && fleetView === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_FLEET.map((vehicle) => (
            <div key={vehicle.id} className={cn("bg-card border rounded-xl p-4 shadow-sm flex flex-col gap-3", vehicle.status === "Maintenance" ? "border-amber-200" : "border-border")}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center shrink-0", vehicle.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700")}>
                    <Bus className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold font-mono text-sm">{vehicle.plate}</p>
                    <p className="text-xs text-muted-foreground">{vehicle.model}</p>
                  </div>
                </div>
                <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium", vehicle.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700")}>
                  {vehicle.status}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 shrink-0" /><span>Driver: <span className="font-medium text-foreground">{vehicle.driver}</span></span></div>
                <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 shrink-0" /><span>Route: <span className="font-medium text-foreground">{vehicle.route}</span></span></div>
                <div className="flex items-center gap-1.5"><Wrench className="h-3.5 w-3.5 shrink-0" /><span>Last Serviced: {vehicle.serviced}</span></div>
              </div>
            </div>
          ))}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {MOCK_FLEET.length} vehicles</p>
        </div>
      )}

      {/* FLEET - TABLE */}
      {activeTab === "Fleet" && fleetView === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Plate Number</th>
                  <th className="px-5 py-3.5">Vehicle Model</th>
                  <th className="px-5 py-3.5">Driver</th>
                  <th className="px-5 py-3.5">Assigned Route</th>
                  <th className="px-5 py-3.5">Last Serviced</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_FLEET.map((vehicle) => (
                  <tr key={vehicle.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4 font-mono font-bold">{vehicle.plate}</td>
                    <td className="px-5 py-4">{vehicle.model}</td>
                    <td className="px-5 py-4">{vehicle.driver}</td>
                    <td className="px-5 py-4 font-medium">{vehicle.route}</td>
                    <td className="px-5 py-4 text-muted-foreground">{vehicle.serviced}</td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", vehicle.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700")}>
                        {vehicle.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
