import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Plus, Filter, Edit, Trash, Eye, X, Phone, MapPin, BookOpen, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_STUDENTS = [
  { id: "STU-2024-001", name: "Adaeze Okonkwo", class: "JSS 2", section: "Junior Secondary", branch: "Victoria Island", status: "Active", gender: "Female", parent: "Mr. Okonkwo", phone: "08012345678" },
  { id: "STU-2024-002", name: "Emeka Nwosu", class: "Primary 4", section: "Primary", branch: "Lekki", status: "Active", gender: "Male", parent: "Mrs. Nwosu", phone: "08123456789" },
  { id: "STU-2024-003", name: "Fatima Abdullahi", class: "SSS 1", section: "Senior Secondary", branch: "Abuja", status: "Active", gender: "Female", parent: "Alhaji Abdullahi", phone: "07011223344" },
  { id: "STU-2024-004", name: "Chidinma Eze", class: "Nursery 2", section: "Nursery", branch: "Ikeja", status: "Inactive", gender: "Female", parent: "Dr. Eze", phone: "09088776655" },
  { id: "STU-2024-005", name: "Oluwaseun Adebayo", class: "SSS 3", section: "Senior Secondary", branch: "Victoria Island", status: "Active", gender: "Male", parent: "Chief Adebayo", phone: "08055443322" },
  { id: "STU-2024-006", name: "Ifeoma Obi", class: "Primary 2", section: "Primary", branch: "Victoria Island", status: "Active", gender: "Female", parent: "Mrs. Obi", phone: "08033221100" },
  { id: "STU-2024-007", name: "Chukwuebuka Nze", class: "JSS 3", section: "Junior Secondary", branch: "Lekki", status: "Active", gender: "Male", parent: "Chief Nze", phone: "07022334455" },
  { id: "STU-2024-008", name: "Aisha Musa", class: "SSS 2", section: "Senior Secondary", branch: "Abuja", status: "Active", gender: "Female", parent: "Mr. Musa", phone: "08099887766" },
];

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700", "bg-cyan-100 text-cyan-700",
];

export default function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [view, setView] = useState<ViewMode>("card");
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = MOCK_STUDENTS.filter(s =>
    (s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.includes(searchTerm)) &&
    (branchFilter === "" || s.branch.toLowerCase().includes(branchFilter.toLowerCase()))
  );

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Student Enrolled", description: "New student has been successfully added." });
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
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Student</span>
            <span className="sm:hidden">Add</span>
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total", value: "1,245", color: "text-primary" },
          { label: "Active", value: "1,200", color: "text-secondary" },
          { label: "Inactive", value: "45", color: "text-destructive" },
          { label: "New Term", value: "84", color: "text-amber-600" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={cn("text-xl md:text-2xl font-bold mt-0.5", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search + Filters + ViewToggle */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or ID..."
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="flex-1 sm:flex-none bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All Branches</option>
            <option>Victoria Island</option>
            <option>Lekki</option>
            <option>Ikeja</option>
            <option>Abuja</option>
          </select>
          <button className="flex items-center gap-1.5 bg-card border border-border hover:bg-muted text-foreground px-3 py-2.5 rounded-xl transition-colors text-sm">
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <ViewToggle view={view} onChange={setView} />
        </div>
      </div>

      {/* Card / Grid View */}
      {view === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((student, i) => (
            <div key={student.id} className="bg-card border border-border rounded-xl p-4 shadow-sm active:scale-[0.99] transition-transform">
              <div className="flex items-center gap-3 mb-3">
                <div className={cn("h-11 w-11 rounded-full flex items-center justify-center font-bold text-base shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                  {student.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm truncate">{student.name}</p>
                    <span className={cn("shrink-0 px-2 py-0.5 rounded-full text-xs font-medium",
                      student.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive"
                    )}>
                      {student.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{student.id} · {student.gender}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{student.class} · {student.section.split(" ")[0]}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{student.branch}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{student.parent}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{student.phone}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted transition-colors">
                  <Eye className="h-3.5 w-3.5" /> View
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-primary/30 text-primary hover:bg-primary/5 transition-colors">
                  <Edit className="h-3.5 w-3.5" /> Edit
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-destructive/30 text-destructive hover:bg-destructive/5 transition-colors">
                  <Trash className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {filtered.length} of 1,245 students</p>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Student</th>
                  <th className="px-5 py-3.5 font-medium">ID / Gender</th>
                  <th className="px-5 py-3.5 font-medium">Class</th>
                  <th className="px-5 py-3.5 font-medium">Branch</th>
                  <th className="px-5 py-3.5 font-medium">Parent</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                  <th className="px-5 py-3.5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((student, i) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-semibold">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-xs">{student.id}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{student.gender}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium">{student.class}</div>
                      <div className="text-muted-foreground text-xs">{student.section}</div>
                    </td>
                    <td className="px-5 py-4 text-sm">{student.branch}</td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-sm">{student.parent}</div>
                      <div className="text-muted-foreground text-xs">{student.phone}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium",
                        student.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive"
                      )}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"><Eye className="h-4 w-4" /></button>
                        <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"><Edit className="h-4 w-4" /></button>
                        <button className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"><Trash className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filtered.length} of 1,245 entries</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">← Prev</button>
              <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs">1</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">2</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-card w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold">Enroll New Student</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleAddStudent} className="p-5 overflow-y-auto max-h-[75vh] custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {[
                  { label: "First Name", type: "text" },
                  { label: "Last Name", type: "text" },
                  { label: "Date of Birth", type: "date" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium mb-1">{f.label}</label>
                    <input required type={f.type} className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
                  </div>
                ))}
                {[
                  { label: "Gender", options: ["Male", "Female"] },
                  { label: "Branch", options: ["Victoria Island", "Lekki", "Ikeja", "Abuja"] },
                  { label: "Class", options: ["Nursery 1", "Nursery 2", "Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6", "JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"] },
                  { label: "Parent/Guardian Name", options: [] },
                  { label: "Parent Phone", options: [] },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium mb-1">{f.label}</label>
                    {f.options.length > 0 ? (
                      <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                        {f.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-sm">Enroll Student</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
