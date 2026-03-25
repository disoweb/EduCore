import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Plus, MapPin, Users, Mail, Phone, Edit, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MOCK_BRANCHES = [
  { id: 1, name: "Victoria Island Main Campus", code: "VI-01", city: "Victoria Island", state: "Lagos", principal: "Dr. Jane Doe", students: 1250, staff: 95, sections: ["Nursery", "Primary", "JSS", "SSS"], phone: "08011223344", email: "vi@heritage.edu.ng" },
  { id: 2, name: "Lekki Phase 1 Branch", code: "LEK-02", city: "Lekki", state: "Lagos", principal: "Mr. Samuel Peters", students: 850, staff: 65, sections: ["Nursery", "Primary", "JSS"], phone: "08122334455", email: "lekki@heritage.edu.ng" },
  { id: 3, name: "Abuja Asokoro Branch", code: "ABJ-03", city: "Asokoro", state: "FCT", principal: "Mrs. Aisha Bello", students: 645, staff: 55, sections: ["Nursery", "Primary", "JSS", "SSS"], phone: "07033445566", email: "abuja@heritage.edu.ng" },
  { id: 4, name: "Ikeja GRA Campus", code: "IKJ-04", city: "Ikeja", state: "Lagos", principal: "Dr. Femi Oladele", students: 420, staff: 40, sections: ["Nursery", "Primary"], phone: "09044556677", email: "ikeja@heritage.edu.ng" },
];

export default function Branches() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Branch created successfully." });
    setIsModalOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader 
        title="School Branches" 
        description="Manage multi-campus operations and overview."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md"
          >
            <Plus className="h-4 w-4" /> Add Branch
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Branches", value: "4" },
          { label: "Active", value: "4" },
          { label: "Total Students", value: "3,165" },
          { label: "Total Staff", value: "255" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_BRANCHES.map((branch) => (
          <div key={branch.id} className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col relative group">
            <div className="h-3 w-full bg-primary absolute top-0 left-0"></div>
            <div className="p-6 pt-8 border-b border-border">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{branch.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {branch.city}, {branch.state}
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-muted rounded-md text-xs font-mono font-medium">{branch.code}</span>
              </div>
              <p className="text-sm font-medium mt-4">Principal: <span className="text-foreground">{branch.principal}</span></p>
            </div>
            
            <div className="p-6 bg-muted/10 grid grid-cols-2 gap-4 flex-1">
              <div className="bg-background border border-border p-4 rounded-xl text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold font-display">{branch.students}</p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
              <div className="bg-background border border-border p-4 rounded-xl text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-secondary" />
                <p className="text-2xl font-bold font-display">{branch.staff}</p>
                <p className="text-xs text-muted-foreground">Staff Members</p>
              </div>
              
              <div className="col-span-2 pt-2">
                <p className="text-xs text-muted-foreground mb-2">Sections Offered</p>
                <div className="flex flex-wrap gap-1.5">
                  {branch.sections.map(sec => (
                    <span key={sec} className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs font-medium">
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-border bg-card flex items-center justify-between">
              <div className="flex gap-3 text-muted-foreground">
                <button className="hover:text-primary transition-colors tooltip-trigger" title={branch.phone}><Phone className="h-4 w-4" /></button>
                <button className="hover:text-primary transition-colors tooltip-trigger" title={branch.email}><Mail className="h-4 w-4" /></button>
              </div>
              <div className="flex gap-2">
                <button className="p-2 border border-border rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition-colors"><Edit className="h-4 w-4" /></button>
                <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-sm">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Add New Branch</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddBranch} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Branch Name</label>
                <input required type="text" placeholder="e.g. Surulere Campus" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Branch Code</label>
                  <input required type="text" placeholder="e.g. SUR-05" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Principal / Head</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">City</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">State</label>
                  <input required type="text" defaultValue="Lagos" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md">Create Branch</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
