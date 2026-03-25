import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, MoreVertical, Edit, Trash, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Mock Data
const MOCK_STUDENTS = [
  { id: "STU-2024-001", name: "Adaeze Okonkwo", class: "JSS 2", section: "Junior Secondary", branch: "Victoria Island", status: "Active", gender: "Female", parent: "Mr. Okonkwo", phone: "08012345678" },
  { id: "STU-2024-002", name: "Emeka Nwosu", class: "Primary 4", section: "Primary", branch: "Lekki", status: "Active", gender: "Male", parent: "Mrs. Nwosu", phone: "08123456789" },
  { id: "STU-2024-003", name: "Fatima Abdullahi", class: "SSS 1", section: "Senior Secondary", branch: "Abuja", status: "Active", gender: "Female", parent: "Alhaji Abdullahi", phone: "07011223344" },
  { id: "STU-2024-004", name: "Chidinma Eze", class: "Nursery 2", section: "Nursery", branch: "Ikeja", status: "Inactive", gender: "Female", parent: "Dr. Eze", phone: "09088776655" },
  { id: "STU-2024-005", name: "Oluwaseun Adebayo", class: "SSS 3", section: "Senior Secondary", branch: "Victoria Island", status: "Active", gender: "Male", parent: "Chief Adebayo", phone: "08055443322" },
];

export default function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Student enrolled successfully.",
    });
    setIsModalOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Students Directory" 
        description="Manage student enrollments, profiles, and records."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Add Student
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Students", value: "1,245" },
          { label: "Active", value: "1,200" },
          { label: "Inactive", value: "45" },
          { label: "New This Term", value: "84" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search students by name or ID..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="">All Branches</option>
            <option value="vi">Victoria Island</option>
            <option value="lekki">Lekki</option>
          </select>
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="">All Classes</option>
            <option value="jss1">JSS 1</option>
            <option value="sss1">SSS 1</option>
          </select>
          <button className="flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl transition-colors">
            <Filter className="h-4 w-4" /> <span className="hidden sm:inline">More Filters</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">ID / Gender</th>
                <th className="px-6 py-4">Class / Section</th>
                <th className="px-6 py-4">Branch</th>
                <th className="px-6 py-4">Parent Info</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_STUDENTS.map((student) => (
                <tr key={student.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-foreground">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{student.id}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{student.gender}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{student.class}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{student.section}</div>
                  </td>
                  <td className="px-6 py-4">{student.branch}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{student.parent}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{student.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      student.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive"
                    )}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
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
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing 1 to 5 of 1,245 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-border rounded hover:bg-muted">Prev</button>
            <button className="px-3 py-1 bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 border border-border rounded hover:bg-muted">2</button>
            <button className="px-3 py-1 border border-border rounded hover:bg-muted">Next</button>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Enroll New Student</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddStudent} className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date of Birth</label>
                  <input required type="date" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gender</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Victoria Island</option>
                    <option>Lekki</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Class</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>JSS 1</option>
                    <option>JSS 2</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Enroll Student</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
