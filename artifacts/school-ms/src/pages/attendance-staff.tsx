import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ATTENDANCE = [
  { id: "STF-201", name: "Mr. Ifeanyi Okonkwo", role: "HOD Sciences", department: "Sciences", checkIn: "07:15 AM", checkOut: "-", status: "Present", remark: "On Time" },
  { id: "STF-202", name: "Mrs. Blessing Okoro", role: "Teacher", department: "Languages", checkIn: "07:30 AM", checkOut: "-", status: "Present", remark: "On Time" },
  { id: "STF-203", name: "Mrs. Amina Yusuf", role: "Admin Officer", department: "Administration", checkIn: "08:15 AM", checkOut: "-", status: "Late", remark: "Traffic delay" },
  { id: "STF-204", name: "Mr. Emeka Chukwu", role: "Bursar", department: "Finance", checkIn: "-", checkOut: "-", status: "On Leave", remark: "Annual Leave" },
  { id: "STF-205", name: "Mrs. Grace Osei", role: "Teacher", department: "Early Childhood", checkIn: "07:10 AM", checkOut: "-", status: "Present", remark: "On Time" },
  { id: "STF-206", name: "Mr. John Akpan", role: "IT Coordinator", department: "ICT", checkIn: "-", checkOut: "-", status: "Absent", remark: "Sick" },
  { id: "STF-207", name: "Mr. Segun Adewale", role: "Teacher", department: "Social Sciences", checkIn: "07:25 AM", checkOut: "-", status: "Present", remark: "On Time" },
  { id: "STF-208", name: "Mrs. Hadiza Mohammed", role: "School Nurse", department: "Health", checkIn: "07:05 AM", checkOut: "-", status: "Present", remark: "On Time" },
];

export default function StaffAttendance() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleMarkAllPresent = () => {
    toast({
      title: "Success",
      description: "Marked remaining unmarked staff as present.",
    });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Present": return "bg-secondary/10 text-secondary";
      case "Absent": return "bg-destructive/10 text-destructive";
      case "Late": return "bg-amber-100 text-amber-700";
      case "On Leave": return "bg-blue-100 text-blue-700";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Staff Attendance" 
        description="Monitor daily staff check-ins, absences, and leave."
        action={
          <button 
            onClick={handleMarkAllPresent}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <CheckCircle2 className="h-4 w-4" /> Quick Mark
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Stats Column */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 h-fit">
          {[
            { label: "Present Today", value: "198", color: "text-secondary" },
            { label: "Absent", value: "12", color: "text-destructive" },
            { label: "Late", value: "6", color: "text-amber-500" },
            { label: "On Leave", value: "8", color: "text-blue-500" },
          ].map((s, i) => (
            <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-center">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className={cn("text-3xl font-bold font-display mt-1", s.color)}>{s.value}</p>
            </div>
          ))}
        </div>
        
        {/* Placeholder Chart */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-sm font-semibold self-start mb-4">Today's Overview</h3>
          <div className="relative w-32 h-32 rounded-full border-8 border-muted flex items-center justify-center">
            {/* Fake Donut Segments using conic-gradient for effect */}
            <div 
              className="absolute inset-[-8px] rounded-full" 
              style={{
                background: `conic-gradient(
                  #16a34a 0% 85%, 
                  #eab308 85% 90%, 
                  #ef4444 90% 95%, 
                  #3b82f6 95% 100%
                )`
              }} 
            />
            <div className="absolute inset-1 bg-card rounded-full z-10"></div>
            <div className="z-20 text-center">
              <span className="text-2xl font-bold font-display">85%</span>
              <span className="block text-xs text-muted-foreground">Present</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="date" 
              className="pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm w-40"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>Victoria Island</option>
            <option>Lekki</option>
            <option>Abuja</option>
          </select>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search staff..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Staff Member</th>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_ATTENDANCE.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((staff) => (
                <tr key={staff.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                        {staff.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '').charAt(0)}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground block">{staff.name}</span>
                        <span className="text-xs text-muted-foreground">{staff.role}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-muted-foreground text-xs">{staff.id}</td>
                  <td className="px-6 py-4">{staff.department}</td>
                  <td className="px-6 py-4 font-medium">{staff.checkIn}</td>
                  <td className="px-6 py-4 text-muted-foreground">{staff.checkOut}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      getStatusBadge(staff.status)
                    )}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground italic">{staff.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
