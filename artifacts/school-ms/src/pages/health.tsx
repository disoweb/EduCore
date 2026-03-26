import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Plus, Filter, Eye, X, Calendar, User, Stethoscope, Pill } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_RECORDS = [
  { id: 1, student: "Adaeze Okonkwo", class: "JSS 2A", date: "26 Oct 2024", complaint: "Headache and mild fever", diagnosis: "Common cold", treatment: "Paracetamol prescribed, rested for 2 hours.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
  { id: 2, student: "Emeka Nwosu", class: "Primary 4", date: "25 Oct 2024", complaint: "Stomach ache", diagnosis: "Indigestion", treatment: "Antacid given. Parent notified.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
  { id: 3, student: "Fatima Abdullahi", class: "SSS 1", date: "24 Oct 2024", complaint: "Sprained ankle during sports", diagnosis: "Mild sprain", treatment: "Ice pack applied, bandaged.", status: "Recovering", nurse: "Mrs. H. Mohammed" },
  { id: 4, student: "Chidinma Eze", class: "Nursery 2", date: "22 Oct 2024", complaint: "High fever and rash", diagnosis: "Suspected Measles", treatment: "Isolated immediately. Parents called to pick up.", status: "Referred", nurse: "Mrs. H. Mohammed" },
  { id: 5, student: "Oluwaseun Adebayo", class: "SSS 3", date: "21 Oct 2024", complaint: "Chest pain during PE", diagnosis: "Muscle strain", treatment: "Rest advised. Parents informed.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
  { id: 6, student: "Ifeoma Obi", class: "Primary 2", date: "20 Oct 2024", complaint: "Dizziness and nausea", diagnosis: "Dehydration", treatment: "Oral rehydration salts given, rested in clinic.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
];

const getStatusBadge = (status: string) => {
  switch(status) {
    case "Recovered": return "bg-secondary/10 text-secondary";
    case "Recovering": return "bg-blue-100 text-blue-700";
    case "Referred": return "bg-amber-100 text-amber-700";
    default: return "bg-muted text-muted-foreground";
  }
};

export default function Health() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState<ViewMode>("card");

  const handleSaveRecord = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Health record saved successfully." });
    setIsModalOpen(false);
  };

  const filtered = MOCK_RECORDS.filter(r => r.student.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <AppLayout>
      <PageHeader
        title="Health Clinic"
        description="Manage student medical records, clinic visits, and health incidents."
        action={
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Record Visit</span>
            <span className="sm:hidden">Record</span>
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Visits (Term)", value: "186" },
          { label: "Visits This Month", value: "28" },
          { label: "Referred Home/Hosp", value: "12" },
          { label: "Recovered", value: "168" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xl md:text-2xl font-bold mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search student records..."
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-1.5 bg-card border border-border hover:bg-muted text-foreground px-3 py-2.5 rounded-xl transition-colors text-sm">
          <Filter className="h-4 w-4" />
          <span className="hidden sm:inline">Filter</span>
        </button>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* Card / Grid View */}
      {view === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((record) => (
            <div key={record.id} className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm">{record.student}</p>
                  <p className="text-xs text-muted-foreground">{record.class}</p>
                </div>
                <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider", getStatusBadge(record.status))}>
                  {record.status}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0 mt-0.5 text-muted-foreground" />
                  <span className="text-muted-foreground">{record.date}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Stethoscope className="h-3.5 w-3.5 shrink-0 mt-0.5 text-destructive" />
                  <span><span className="font-medium text-destructive">C:</span> {record.complaint}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Eye className="h-3.5 w-3.5 shrink-0 mt-0.5 text-blue-500" />
                  <span><span className="font-medium text-blue-600">D:</span> {record.diagnosis}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Pill className="h-3.5 w-3.5 shrink-0 mt-0.5 text-secondary" />
                  <span className="text-muted-foreground leading-relaxed">{record.treatment}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 pt-2 border-t border-border">
                <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-xs text-muted-foreground">{record.nurse}</span>
              </div>
            </div>
          ))}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {filtered.length} of 186 records this term</p>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Visit Date</th>
                  <th className="px-5 py-3.5">Complaint & Diagnosis</th>
                  <th className="px-5 py-3.5 w-1/3">Treatment</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Attending Nurse</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((record) => (
                  <tr key={record.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold">{record.student}</div>
                      <div className="text-xs text-muted-foreground">{record.class}</div>
                    </td>
                    <td className="px-5 py-4 font-medium">{record.date}</td>
                    <td className="px-5 py-4">
                      <div className="text-xs text-destructive mb-1 font-medium">C: {record.complaint}</div>
                      <div className="text-xs font-medium">D: {record.diagnosis}</div>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground text-sm">{record.treatment}</td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider", getStatusBadge(record.status))}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground text-sm">{record.nurse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filtered.length} of 186 records this term</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">← Prev</button>
              <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs">1</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-card w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold">Record Clinic Visit</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSaveRecord} className="p-5 overflow-y-auto max-h-[75vh] custom-scrollbar space-y-4">
              <div><label className="block text-sm font-medium mb-1">Student Search</label><input required type="text" placeholder="Type student name..." className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm" /></div>
              <div className="grid grid-cols-3 gap-3 p-4 bg-muted/30 rounded-xl border border-border">
                <div><label className="block text-xs font-medium text-muted-foreground mb-1">Height (cm)</label><input type="number" className="w-full px-2 py-2 border border-border rounded-lg text-sm outline-none" /></div>
                <div><label className="block text-xs font-medium text-muted-foreground mb-1">Weight (kg)</label><input type="number" className="w-full px-2 py-2 border border-border rounded-lg text-sm outline-none" /></div>
                <div><label className="block text-xs font-medium text-muted-foreground mb-1">Temp (°C)</label><input type="number" step="0.1" className="w-full px-2 py-2 border border-border rounded-lg text-sm outline-none" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Presenting Complaint</label><textarea required rows={2} className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none text-sm"></textarea></div>
              <div><label className="block text-sm font-medium mb-1">Diagnosis / Assessment</label><input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Treatment & Medication Given</label><textarea required rows={3} className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none text-sm"></textarea></div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Status on Departure</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm">
                    <option>Recovered / Returned to Class</option><option>Recovering / Resting in Clinic</option><option>Referred / Sent Home</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Attending Staff</label><input required type="text" defaultValue="Mrs. H. Mohammed" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none bg-muted text-sm" readOnly /></div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md text-sm">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
