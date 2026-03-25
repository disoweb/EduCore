import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Eye, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_RECORDS = [
  { id: 1, student: "Adaeze Okonkwo", class: "JSS 2A", date: "26 Oct 2024", complaint: "Headache and mild fever", diagnosis: "Common cold", treatment: "Paracetamol prescribed, rested for 2 hours.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
  { id: 2, student: "Emeka Nwosu", class: "Primary 4", date: "25 Oct 2024", complaint: "Stomach ache", diagnosis: "Indigestion", treatment: "Antacid given. Parent notified.", status: "Recovered", nurse: "Mrs. H. Mohammed" },
  { id: 3, student: "Fatima Abdullahi", class: "SSS 1", date: "24 Oct 2024", complaint: "Sprained ankle during sports", diagnosis: "Mild sprain", treatment: "Ice pack applied, bandaged.", status: "Recovering", nurse: "Mrs. H. Mohammed" },
  { id: 4, student: "Chidinma Eze", class: "Nursery 2", date: "22 Oct 2024", complaint: "High fever and rash", diagnosis: "Suspected Measles", treatment: "Isolated immediately. Parents called to pick up.", status: "Referred", nurse: "Mrs. H. Mohammed" },
];

export default function Health() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSaveRecord = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Health record saved successfully." });
    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Recovered": return "bg-secondary/10 text-secondary";
      case "Recovering": return "bg-blue-100 text-blue-700";
      case "Referred": return "bg-amber-100 text-amber-700";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Health Clinic" 
        description="Manage student medical records, clinic visits, and health incidents."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md"
          >
            <Plus className="h-4 w-4" /> Record Visit
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Visits (Term)", value: "186" },
          { label: "Visits This Month", value: "28" },
          { label: "Referred Home/Hosp", value: "12" },
          { label: "Recovered", value: "168" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search student records..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl transition-colors">
            <Filter className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Visit Date</th>
                <th className="px-6 py-4">Complaint & Diagnosis</th>
                <th className="px-6 py-4 w-1/3">Treatment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Attending Nurse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_RECORDS.filter(r => r.student.toLowerCase().includes(searchTerm.toLowerCase())).map((record) => (
                <tr key={record.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold">{record.student}</div>
                    <div className="text-xs text-muted-foreground">{record.class}</div>
                  </td>
                  <td className="px-6 py-4 font-medium">{record.date}</td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-destructive mb-1 font-medium">C: {record.complaint}</div>
                    <div className="text-xs font-medium">D: {record.diagnosis}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{record.treatment}</td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider", getStatusBadge(record.status))}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{record.nurse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Record Clinic Visit</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveRecord} className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar space-y-5">
              
              <div>
                <label className="block text-sm font-medium mb-1">Student Search</label>
                <input required type="text" placeholder="Type student name..." className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Height (cm)</label>
                  <input type="number" className="w-full px-2 py-1.5 border border-border rounded-lg text-sm outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Weight (kg)</label>
                  <input type="number" className="w-full px-2 py-1.5 border border-border rounded-lg text-sm outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Temp (°C)</label>
                  <input type="number" step="0.1" className="w-full px-2 py-1.5 border border-border rounded-lg text-sm outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Presenting Complaint</label>
                <textarea required rows={2} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none"></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Diagnosis / Assessment</label>
                <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Treatment & Medication Given</label>
                <textarea required rows={3} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none"></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Status on Departure</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none">
                    <option>Recovered / Returned to Class</option>
                    <option>Recovering / Resting in Clinic</option>
                    <option>Referred / Sent Home</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Attending Staff</label>
                  <input required type="text" defaultValue="Mrs. H. Mohammed" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none bg-muted" readOnly />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
