import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Plus, Building, BedDouble, X, User, Calendar, CreditCard } from "lucide-react";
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
  { id: 4, student: "Oluwaseun Adebayo", room: "A102", block: "Block A (Boys)", session: "2024/2025", date: "13 Sep 2024", feeStatus: "Paid", status: "Active" },
  { id: 5, student: "Ifeoma Obi", room: "B203", block: "Block B (Girls)", session: "2024/2025", date: "14 Sep 2024", feeStatus: "Paid", status: "Active" },
];

const getStatusColor = (status: string) => {
  switch(status) {
    case "Available": return "bg-secondary/10 text-secondary border-secondary/20";
    case "Partial": return "bg-amber-100 text-amber-700 border-amber-200";
    case "Full": return "bg-destructive/10 text-destructive border-destructive/20";
    default: return "bg-muted text-muted-foreground";
  }
};

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
];

export default function Hostel() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"Rooms" | "Allocations">("Rooms");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roomView, setRoomView] = useState<ViewMode>("card");
  const [allocView, setAllocView] = useState<ViewMode>("card");

  const handleAllocate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Room allocated successfully." });
    setIsModalOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Hostel Management"
        description="Manage dormitory rooms, bed spaces, and student allocations."
        action={
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Allocate Room</span>
            <span className="sm:hidden">Allocate</span>
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5">
        {[
          { label: "Total Rooms", value: "48" },
          { label: "Occupied", value: "38" },
          { label: "Available", value: "10" },
          { label: "Total Beds", value: "192" },
          { label: "Occupied Beds", value: "152" },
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
          {["Rooms", "Allocations"].map((tab) => (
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
        {activeTab === "Rooms" ? (
          <ViewToggle view={roomView} onChange={setRoomView} />
        ) : (
          <ViewToggle view={allocView} onChange={setAllocView} />
        )}
      </div>

      {/* ROOMS TAB */}
      {activeTab === "Rooms" && roomView === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_ROOMS.map((room) => (
            <div key={room.id} className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 border-b border-border flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1">
                    <Building className="h-3.5 w-3.5" /> {room.block}
                  </div>
                  <h3 className="text-xl font-bold">Room {room.id}</h3>
                  <p className="text-xs text-muted-foreground">{room.type}</p>
                </div>
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", getStatusColor(room.status))}>
                  {room.status}
                </span>
              </div>
              <div className="p-4 bg-muted/20 flex-1">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground font-medium">Occupancy</span>
                  <span className="font-bold">{room.occupied} / {room.capacity}</span>
                </div>
                <div className="h-2 w-full bg-border rounded-full overflow-hidden mb-4">
                  <div
                    className={cn("h-full rounded-full transition-all", room.status === "Full" ? "bg-destructive" : room.status === "Available" ? "bg-secondary" : "bg-amber-500")}
                    style={{ width: `${(room.occupied / room.capacity) * 100}%` }}
                  />
                </div>
                <div className="flex gap-2">
                  {Array.from({ length: room.capacity }).map((_, i) => (
                    <div
                      key={i}
                      className={cn("h-9 flex-1 rounded-lg border-2 flex items-center justify-center", i < room.occupied ? "border-primary bg-primary/5 text-primary" : "border-dashed border-border bg-background text-muted")}
                    >
                      <BedDouble className="h-4 w-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "Rooms" && roomView === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Room</th>
                  <th className="px-5 py-3.5">Block</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Occupancy</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ROOMS.map((room) => (
                  <tr key={room.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4 font-bold">Room {room.id}</td>
                    <td className="px-5 py-4 text-sm">{room.block}</td>
                    <td className="px-5 py-4 text-sm">{room.type}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full", room.status === "Full" ? "bg-destructive" : room.status === "Available" ? "bg-secondary" : "bg-amber-500")} style={{ width: `${(room.occupied / room.capacity) * 100}%` }} />
                        </div>
                        <span className="text-xs font-medium">{room.occupied}/{room.capacity}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", getStatusColor(room.status))}>
                        {room.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ALLOCATIONS TAB */}
      {activeTab === "Allocations" && allocView === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MOCK_ALLOCATIONS.map((alloc, i) => (
            <div key={alloc.id} className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={cn("h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                    {alloc.student.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{alloc.student}</p>
                    <p className="text-xs font-bold text-primary">Room {alloc.room}</p>
                  </div>
                </div>
                <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium", alloc.status === "Active" ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700")}>
                  {alloc.status}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><Building className="h-3.5 w-3.5 shrink-0" /><span>{alloc.block}</span></div>
                <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 shrink-0" /><span>Check-in: {alloc.date}</span></div>
                <div className="flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5 shrink-0" />
                  <span className={alloc.feeStatus === "Paid" ? "text-secondary font-medium" : "text-destructive font-medium"}>
                    Fee: {alloc.feeStatus}
                  </span>
                </div>
              </div>
            </div>
          ))}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {MOCK_ALLOCATIONS.length} allocations</p>
        </div>
      )}

      {activeTab === "Allocations" && allocView === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Room & Block</th>
                  <th className="px-5 py-3.5">Session</th>
                  <th className="px-5 py-3.5">Check-in Date</th>
                  <th className="px-5 py-3.5">Fee Status</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ALLOCATIONS.map((alloc) => (
                  <tr key={alloc.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4 font-semibold">{alloc.student}</td>
                    <td className="px-5 py-4">
                      <div className="font-bold">Room {alloc.room}</div>
                      <div className="text-xs text-muted-foreground">{alloc.block}</div>
                    </td>
                    <td className="px-5 py-4">{alloc.session}</td>
                    <td className="px-5 py-4">{alloc.date}</td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2 py-0.5 rounded text-xs font-medium", alloc.feeStatus === "Paid" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive")}>
                        {alloc.feeStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4">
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

      {/* Allocate Room Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold">Allocate Room</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleAllocate} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Select Student</label><input required type="text" placeholder="Search student name or ID..." className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm" /></div>
              <div>
                <label className="block text-sm font-medium mb-1">Hostel Block</label>
                <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm">
                  <option>Block A (Boys)</option><option>Block B (Girls)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Room Number</label>
                <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm">
                  <option>A102 (2 beds available)</option><option>A103 (2 beds available)</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md text-sm">Confirm Allocation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
