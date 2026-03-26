import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Plus, Filter, Edit, Trash, Eye, X, Mail, Phone, MapPin, Briefcase } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_STAFF = [
  { id: "STF-201", name: "Mr. Ifeanyi Okonkwo", role: "HOD Sciences", department: "Sciences", branch: "Victoria Island", subjects: ["Physics", "Chemistry"], status: "Active", gender: "Male", phone: "08011223344", email: "i.okonkwo@educore.edu.ng" },
  { id: "STF-202", name: "Mrs. Blessing Okoro", role: "Teacher", department: "Languages", branch: "Lekki", subjects: ["English", "Literature"], status: "Active", gender: "Female", phone: "08122334455", email: "b.okoro@educore.edu.ng" },
  { id: "STF-203", name: "Mrs. Amina Yusuf", role: "Admin Officer", department: "Administration", branch: "Abuja", subjects: [], status: "Active", gender: "Female", phone: "07033445566", email: "a.yusuf@educore.edu.ng" },
  { id: "STF-204", name: "Mr. Emeka Chukwu", role: "Bursar", department: "Finance", branch: "Victoria Island", subjects: [], status: "On Leave", gender: "Male", phone: "09044556677", email: "e.chukwu@educore.edu.ng" },
  { id: "STF-205", name: "Mrs. Grace Osei", role: "Teacher", department: "Early Childhood", branch: "Ikeja", subjects: ["Basic Science", "Numeracy"], status: "Active", gender: "Female", phone: "08055667788", email: "g.osei@educore.edu.ng" },
  { id: "STF-206", name: "Mr. John Akpan", role: "IT Coordinator", department: "ICT", branch: "Victoria Island", subjects: ["Computer Studies"], status: "Active", gender: "Male", phone: "08166778899", email: "j.akpan@educore.edu.ng" },
  { id: "STF-207", name: "Mr. Segun Adewale", role: "Teacher", department: "Social Sciences", branch: "Lekki", subjects: ["Economics", "Government"], status: "Active", gender: "Male", phone: "07077889900", email: "s.adewale@educore.edu.ng" },
  { id: "STF-208", name: "Mrs. Hadiza Mohammed", role: "School Nurse", department: "Health", branch: "Abuja", subjects: [], status: "Active", gender: "Female", phone: "09088990011", email: "h.mohammed@educore.edu.ng" },
];

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700", "bg-cyan-100 text-cyan-700",
];

export default function Staff() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [view, setView] = useState<ViewMode>("card");

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Staff member added successfully." });
    setIsModalOpen(false);
  };

  const filteredStaff = MOCK_STAFF.filter(staff => {
    if (activeTab === "Teaching" && staff.subjects.length === 0) return false;
    if (activeTab === "Non-Teaching" && staff.subjects.length > 0) return false;
    return staff.name.toLowerCase().includes(searchTerm.toLowerCase()) || staff.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader
        title="Staff Directory"
        description="Manage teaching and non-teaching staff across all branches."
        action={
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Staff</span>
            <span className="sm:hidden">Add</span>
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Staff", value: "216" },
          { label: "Teaching", value: "145" },
          { label: "Non-Teaching", value: "71" },
          { label: "On Leave", value: "8" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xl md:text-2xl font-bold mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border">
        {["All", "Teaching", "Non-Teaching"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn("pb-2 text-sm font-medium transition-colors relative", activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground")}
          >
            {tab}
            {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search staff by name or ID..."
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="">All Branches</option>
            <option>Victoria Island</option>
            <option>Lekki</option>
            <option>Abuja</option>
            <option>Ikeja</option>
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
          {filteredStaff.map((staff, i) => {
            const initials = staff.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '').charAt(0);
            return (
              <div key={staff.id} className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={cn("h-11 w-11 rounded-full flex items-center justify-center font-bold text-base shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                      {initials}
                    </div>
                    <div>
                      <p className="font-semibold text-sm leading-tight">{staff.name}</p>
                      <p className="text-xs text-muted-foreground">{staff.id} · {staff.gender}</p>
                    </div>
                  </div>
                  <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium", staff.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700")}>
                    {staff.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                    <span>{staff.role} · {staff.department}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{staff.branch}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{staff.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{staff.phone}</span>
                  </div>
                </div>

                {staff.subjects.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {staff.subjects.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-primary/5 text-primary rounded text-xs border border-primary/20">{s}</span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 pt-2 border-t border-border">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted transition-colors">
                    <Eye className="h-3.5 w-3.5" /> View
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-primary/30 text-primary hover:bg-primary/5 transition-colors">
                    <Edit className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-destructive/30 text-destructive hover:bg-destructive/5 transition-colors">
                    <Trash className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            );
          })}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {filteredStaff.length} of 216 staff</p>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Staff Member</th>
                  <th className="px-5 py-3.5">ID / Gender</th>
                  <th className="px-5 py-3.5">Role & Dept</th>
                  <th className="px-5 py-3.5">Branch</th>
                  <th className="px-5 py-3.5">Subjects</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredStaff.map((staff, i) => (
                  <tr key={staff.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                          {staff.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '').charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold block">{staff.name}</span>
                          <span className="text-xs text-muted-foreground">{staff.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-xs">{staff.id}</div>
                      <div className="text-muted-foreground text-xs">{staff.gender}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium">{staff.role}</div>
                      <div className="text-muted-foreground text-xs">{staff.department}</div>
                    </td>
                    <td className="px-5 py-4 text-sm">{staff.branch}</td>
                    <td className="px-5 py-4">
                      {staff.subjects.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {staff.subjects.map(sub => (
                            <span key={sub} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">{sub}</span>
                          ))}
                        </div>
                      ) : <span className="text-muted-foreground text-xs italic">—</span>}
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", staff.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700")}>
                        {staff.status}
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
            <span>Showing {filteredStaff.length} of 216 staff</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">← Prev</button>
              <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs">1</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-card w-full sm:max-w-2xl rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold">Add New Staff</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleAddStaff} className="p-5 overflow-y-auto max-h-[75vh] custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div><label className="block text-sm font-medium mb-1">First Name</label><input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Last Name</label><input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Email</label><input required type="email" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Phone</label><input required type="tel" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                <div>
                  <label className="block text-sm font-medium mb-1">Role</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option value="">Select Role</option>
                    <option>Teacher</option><option>HOD Sciences</option><option>Admin Officer</option><option>Bursar</option><option>Librarian</option><option>School Nurse</option><option>IT Coordinator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option value="">Select Department</option>
                    <option>Sciences</option><option>Languages</option><option>Social Sciences</option><option>Administration</option><option>Finance</option><option>Health</option><option>ICT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option>Victoria Island</option><option>Lekki</option><option>Abuja</option><option>Ikeja</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gender</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option>Male</option><option>Female</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-sm">Add Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
