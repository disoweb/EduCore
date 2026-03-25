import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, MoreVertical, Edit, Trash, Eye, X } from "lucide-react";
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

export default function Staff() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Staff member added successfully.",
    });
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
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Add Staff
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Staff", value: "216" },
          { label: "Teaching", value: "145" },
          { label: "Non-Teaching", value: "71" },
          { label: "On Leave", value: "8" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border">
        {["All", "Teaching", "Non-Teaching"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "pb-2 text-sm font-medium transition-colors relative",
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
            placeholder="Search staff by name or ID..." 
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
            <option value="abuja">Abuja</option>
          </select>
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
                <th className="px-6 py-4">Staff Member</th>
                <th className="px-6 py-4">ID / Gender</th>
                <th className="px-6 py-4">Role & Dept</th>
                <th className="px-6 py-4">Branch</th>
                <th className="px-6 py-4">Subjects</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {staff.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '').charAt(0)}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground block">{staff.name}</span>
                        <span className="text-xs text-muted-foreground">{staff.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{staff.id}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{staff.gender}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{staff.role}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{staff.department}</div>
                  </td>
                  <td className="px-6 py-4">{staff.branch}</td>
                  <td className="px-6 py-4">
                    {staff.subjects.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {staff.subjects.map(sub => (
                          <span key={sub} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">{sub}</span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-xs italic">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      staff.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-amber-100 text-amber-700"
                    )}>
                      {staff.status}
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
      </div>

      {/* Add Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Add New Staff</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddStaff} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input required type="email" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input required type="tel" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Role</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="">Select Role</option>
                    <option>Teacher</option>
                    <option>HOD Sciences</option>
                    <option>Admin Officer</option>
                    <option>Bursar</option>
                    <option>Librarian</option>
                    <option>School Nurse</option>
                    <option>IT Coordinator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="">Select Department</option>
                    <option>Sciences</option>
                    <option>Languages</option>
                    <option>Social Sciences</option>
                    <option>Administration</option>
                    <option>Finance</option>
                    <option>Health</option>
                    <option>ICT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Victoria Island</option>
                    <option>Lekki</option>
                    <option>Abuja</option>
                    <option>Ikeja</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gender</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Add Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
