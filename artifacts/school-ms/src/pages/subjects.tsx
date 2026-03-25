import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, X, Edit, Trash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_SUBJECTS = [
  { id: "SUB-001", name: "English Language", code: "ENG101", section: "All", classes: "All Classes", teacher: "Multiple", type: "Core" },
  { id: "SUB-002", name: "Mathematics", code: "MTH101", section: "All", classes: "All Classes", teacher: "Multiple", type: "Core" },
  { id: "SUB-003", name: "Physics", code: "PHY301", section: "SSS", classes: "SSS 1, SSS 2, SSS 3", teacher: "Mr. Ifeanyi Okonkwo", type: "Elective" },
  { id: "SUB-004", name: "Chemistry", code: "CHM301", section: "SSS", classes: "SSS 1, SSS 2, SSS 3", teacher: "Mrs. Blessing Okoro", type: "Elective" },
  { id: "SUB-005", name: "Basic Science", code: "BSC201", section: "JSS", classes: "JSS 1, JSS 2, JSS 3", teacher: "Mr. Segun Adewale", type: "Core" },
  { id: "SUB-006", name: "Civic Education", code: "CIV101", section: "Primary, JSS, SSS", classes: "Primary 1 - SSS 3", teacher: "Multiple", type: "Core" },
  { id: "SUB-007", name: "Computer Studies", code: "ICT201", section: "All", classes: "All Classes", teacher: "Mr. John Akpan", type: "Core" },
  { id: "SUB-008", name: "Further Mathematics", code: "FMT301", section: "SSS", classes: "SSS 1, SSS 2, SSS 3", teacher: "Dr. Emmanuel Nwachukwu", type: "Elective" },
  { id: "SUB-009", name: "Phonics", code: "PHN001", section: "Nursery", classes: "Nursery 1, Nursery 2", teacher: "Mrs. Grace Osei", type: "Core" },
];

export default function Subjects() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Subject added successfully.",
    });
    setIsModalOpen(false);
  };

  const filteredSubjects = MOCK_SUBJECTS.filter(sub => {
    if (activeTab !== "All" && !sub.section.includes(activeTab) && sub.section !== "All") return false;
    return sub.name.toLowerCase().includes(searchTerm.toLowerCase()) || sub.code.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader 
        title="Subjects Curriculum" 
        description="Manage curriculum subjects, codes, and assign to classes."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Add Subject
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Subjects", value: "48" },
          { label: "Core Subjects", value: "18" },
          { label: "Elective", value: "30" },
          { label: "WAEC Aligned", value: "35" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border overflow-x-auto whitespace-nowrap custom-scrollbar">
        {["All", "Nursery", "Primary", "JSS", "SSS"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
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

      {/* Toolbar */}
      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search subjects or code..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl transition-colors">
            <Filter className="h-4 w-4" /> <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Subject Name</th>
                <th className="px-6 py-4">Code</th>
                <th className="px-6 py-4">Section</th>
                <th className="px-6 py-4">Classes Applicable</th>
                <th className="px-6 py-4">Teacher Assigned</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredSubjects.map((sub) => (
                <tr key={sub.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4 font-semibold text-foreground">{sub.name}</td>
                  <td className="px-6 py-4 font-mono text-muted-foreground">{sub.code}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {sub.section}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{sub.classes}</td>
                  <td className="px-6 py-4">{sub.teacher}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      sub.type === "Core" ? "bg-secondary/10 text-secondary" : "bg-purple-100 text-purple-700"
                    )}>
                      {sub.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subject Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Add New Subject</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubject} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Subject Name</label>
                  <input required type="text" placeholder="e.g. Mathematics" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subject Code</label>
                  <input required type="text" placeholder="e.g. MTH101" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Core</option>
                    <option>Elective</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Section(s) Applicable</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>All Sections</option>
                    <option>Nursery</option>
                    <option>Primary</option>
                    <option>JSS</option>
                    <option>SSS</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Default Teacher (Optional)</label>
                  <select className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="">Select Teacher</option>
                    <option>Mr. Ifeanyi Okonkwo</option>
                    <option>Mrs. Blessing Okoro</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Save Subject</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
