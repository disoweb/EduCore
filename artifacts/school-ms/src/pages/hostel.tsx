import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Building, Users, BedDouble, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ROOMS = [
  { id: "A101", block: "Block A (Boys)", type: "4-Bed Dorm", capacity: 4, occupied: 4, status: "Full" },
  { id: "A102", block: "Block A (Boys)", type: "4-Bed Dorm", capacity: 4, occupied: 2, status: "Partial" },
  { id: "A103", block: "Block A (Boys)", type: "2-Bed Room", capacity: 2, occupied: 0, status: "Available" },
  { id: "B201", block: "Block B (Girls)", type: "4-Bed Dorm", capacity: 4, occupied: 4, status: "Full" },
  { id: "B202", block: "Block B (Girls)", type: "4-Bed Dorm", capacity: 4, occupied: 3, status: "Partial" },
  { id: "B203", block: "Block B (Girls)", type: "2-Bed Room", capacity: 2, occupied: 1, status: "Partial" },
];

const MOCK_ALLOCATIONS = [
  { id: 1, student: "Adaeze Okonkwo", room: "B201", block: "Block B (Girls)", session: "2024/2025", date: "10 Sep 2024", feeStatus: "Paid", status: "Active" },
  { id: 2, student: "Emeka Nwosu", room: "A101", block: "Block A (Boys)", session: "2024/2025", date: "11 Sep 2024", feeStatus: "Paid", status: "Active" },
  { id: 3, student: "Fatima Abdullahi", room: "B202", block: "Block B (Girls)", session: "2024/2025", date: "12 Sep 2024", feeStatus: "Unpaid", status: "Pending" },
];

export default function Hostel() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"Rooms" | "Allocations">("Rooms");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAllocate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Room allocated successfully." });
    setIsModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Available": return "bg-secondary/10 text-secondary border-secondary/20";
      case "Partial": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Full": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Hostel Management" 
        description="Manage dormitory rooms, bed spaces, and student allocations."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md"
          >
            <Plus className="h-4 w-4" /> Allocate Room
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Rooms", value: "48" },
          { label: "Occupied Rooms", value: "38" },
          { label: "Available Rooms", value: "10" },
          { label: "Total Beds", value: "192" },
          { label: "Occupied Beds", value: "152" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-border">
        {["Rooms", "Allocations"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              "pb-2 text-sm font-medium transition-colors relative px-2",
              activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {activeTab === "Rooms" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_ROOMS.map((room) => (
            <div key={room.id} className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-border flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                    <Building className="h-4 w-4" /> {room.block}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Room {room.id}</h3>
                  <p className="text-sm text-muted-foreground">{room.type}</p>
                </div>
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", getStatusColor(room.status))}>
                  {room.status}
                </span>
              </div>
              <div className="p-5 bg-muted/20 flex-1">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground font-medium">Occupancy</span>
                  <span className="font-bold">{room.occupied} / {room.capacity}</span>
                </div>
                <div className="h-2.5 w-full bg-border rounded-full overflow-hidden mb-4">
                  <div 
                    className={cn("h-full rounded-full transition-all", 
                      room.status === "Full" ? "bg-destructive" : room.status === "Available" ? "bg-secondary" : "bg-amber-500"
                    )}
                    style={{ width: `${(room.occupied / room.capacity) * 100}%` }}
                  />
                </div>
                <div className="flex gap-2 mt-4">
                  {Array.from({ length: room.capacity }).map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "h-10 flex-1 rounded-lg border-2 flex items-center justify-center",
                        i < room.occupied ? "border-primary bg-primary/5 text-primary" : "border-dashed border-border bg-background text-muted"
                      )}
                    >
                      <BedDouble className="h-5 w-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Room & Block</th>
                  <th className="px-6 py-4">Session</th>
                  <th className="px-6 py-4">Check-in Date</th>
                  <th className="px-6 py-4">Fee Status</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ALLOCATIONS.map((alloc) => (
                  <tr key={alloc.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-semibold">{alloc.student}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold">Room {alloc.room}</div>
                      <div className="text-xs text-muted-foreground">{alloc.block}</div>
                    </td>
                    <td className="px-6 py-4">{alloc.session}</td>
                    <td className="px-6 py-4">{alloc.date}</td>
                    <td className="px-6 py-4">
                      <span className={cn("px-2 py-0.5 rounded text-xs font-medium", alloc.feeStatus === "Paid" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive")}>
                        {alloc.feeStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", alloc.status === "Active" ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700")}>
                        {alloc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-md rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Allocate Room</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAllocate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Student</label>
                <input required type="text" placeholder="Search student name or ID..." className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hostel Block</label>
                <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none">
                  <option>Block A (Boys)</option>
                  <option>Block B (Girls)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Room Number</label>
                <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none">
                  <option>A101 (2 beds available)</option>
                  <option>A103 (2 beds available)</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md">Confirm Allocation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
