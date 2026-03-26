import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Plus, Filter, Eye, X, CheckCircle, XCircle, MapPin, Phone, Calendar, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ADMISSIONS = [
  { id: "APP-2024-001", name: "Chibuzor Ani", appliedFor: "JSS 1", section: "Junior Secondary", branch: "Lekki", parentContact: "08012345678", date: "15 Oct 2024", status: "pending" },
  { id: "APP-2024-002", name: "Ngozi Adeleke", appliedFor: "Primary 1", section: "Primary", branch: "Victoria Island", parentContact: "08123456789", date: "14 Oct 2024", status: "interview" },
  { id: "APP-2024-003", name: "David Olatunji", appliedFor: "Nursery 1", section: "Nursery", branch: "Ikeja", parentContact: "07011223344", date: "12 Oct 2024", status: "approved" },
  { id: "APP-2024-004", name: "Sarah Okafor", appliedFor: "SSS 1", section: "Senior Secondary", branch: "Abuja", parentContact: "09088776655", date: "10 Oct 2024", status: "rejected" },
  { id: "APP-2024-005", name: "Michael Obi", appliedFor: "JSS 2", section: "Junior Secondary", branch: "Victoria Island", parentContact: "08055443322", date: "09 Oct 2024", status: "pending" },
  { id: "APP-2024-006", name: "Esther Mensah", appliedFor: "Primary 4", section: "Primary", branch: "Lekki", parentContact: "08144556677", date: "08 Oct 2024", status: "approved" },
];

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700", "bg-cyan-100 text-cyan-700",
];

const getStatusBadge = (status: string) => {
  switch(status) {
    case "pending": return "bg-amber-100 text-amber-700";
    case "interview": return "bg-blue-100 text-blue-700";
    case "approved": return "bg-secondary/10 text-secondary";
    case "rejected": return "bg-destructive/10 text-destructive";
    default: return "bg-muted text-muted-foreground";
  }
};

export default function Admissions() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [view, setView] = useState<ViewMode>("card");

  const handleRecordAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Application recorded successfully." });
    setIsModalOpen(false);
  };

  const filteredAdmissions = MOCK_ADMISSIONS.filter(app => {
    if (activeTab !== "All" && app.status.toLowerCase() !== activeTab.toLowerCase()) return false;
    return app.name.toLowerCase().includes(searchTerm.toLowerCase()) || app.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader
        title="Admissions"
        description="Manage new student applications and enrollment pipeline."
        action={
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Record Admission</span>
            <span className="sm:hidden">Add</span>
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Applications", value: "127" },
          { label: "Pending", value: "45" },
          { label: "Approved", value: "58" },
          { label: "Rejected", value: "24" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-xl md:text-2xl font-bold mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border overflow-x-auto whitespace-nowrap custom-scrollbar">
        {["All", "Pending", "Interview", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn("pb-2 text-sm font-medium transition-colors relative px-1 shrink-0", activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground")}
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
            placeholder="Search applicants or ID..."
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
          {filteredAdmissions.map((app, i) => (
            <div key={app.id} className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={cn("h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0", AVATAR_COLORS[i % AVATAR_COLORS.length])}>
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{app.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{app.id}</p>
                  </div>
                </div>
                <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium capitalize", getStatusBadge(app.status))}>
                  {app.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>{app.appliedFor} · <span className="italic">{app.section}</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{app.branch}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{app.parentContact}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{app.date}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-border">
                {app.status === "pending" && (
                  <>
                    <button
                      onClick={() => toast({ description: "Application approved." })}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20 transition-colors"
                    >
                      <CheckCircle className="h-3.5 w-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => toast({ description: "Application rejected.", variant: "destructive" })}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20 transition-colors"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Reject
                    </button>
                  </>
                )}
                <button className={cn("flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted transition-colors", app.status === "pending" ? "" : "flex-1")}>
                  <Eye className="h-3.5 w-3.5" /> View
                </button>
              </div>
            </div>
          ))}
          <p className="col-span-full text-center text-xs text-muted-foreground py-3">Showing {filteredAdmissions.length} of 127 applications</p>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Applicant</th>
                  <th className="px-5 py-3.5">Applied For</th>
                  <th className="px-5 py-3.5">Branch</th>
                  <th className="px-5 py-3.5">Parent Contact</th>
                  <th className="px-5 py-3.5">Date Applied</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredAdmissions.map((app) => (
                  <tr key={app.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="font-semibold">{app.name}</div>
                      <div className="text-muted-foreground text-xs font-mono">{app.id}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium">{app.appliedFor}</div>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">{app.section}</span>
                    </td>
                    <td className="px-5 py-4">{app.branch}</td>
                    <td className="px-5 py-4">{app.parentContact}</td>
                    <td className="px-5 py-4">{app.date}</td>
                    <td className="px-5 py-4">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium capitalize", getStatusBadge(app.status))}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {app.status === "pending" && (
                          <>
                            <button className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg transition-colors" title="Approve" onClick={() => toast({ description: "Application approved." })}>
                              <CheckCircle className="h-4 w-4" />
                            </button>
                            <button className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors" title="Reject" onClick={() => toast({ description: "Application rejected.", variant: "destructive" })}>
                              <XCircle className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"><Eye className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredAdmissions.length} of 127 entries</span>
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
              <h3 className="text-lg font-bold">Record New Admission</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleRecordAdmission} className="p-5 overflow-y-auto max-h-[75vh] custom-scrollbar space-y-5">
              <div>
                <h4 className="font-semibold mb-3 text-primary border-b border-border pb-1 text-sm">Applicant Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1">Full Name</label><input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                  <div><label className="block text-sm font-medium mb-1">Date of Birth</label><input required type="date" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Gender</label>
                    <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"><option>Male</option><option>Female</option></select>
                  </div>
                  <div><label className="block text-sm font-medium mb-1">Previous School (Optional)</label><input type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-primary border-b border-border pb-1 text-sm">Enrollment Info</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Applied For (Class)</label>
                    <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                      <option value="">Select Class</option><option>JSS 1</option><option>SSS 1</option><option>Primary 1</option><option>Nursery 1</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Section</label>
                    <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                      <option>Junior Secondary</option><option>Senior Secondary</option><option>Primary</option><option>Nursery</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Branch</label>
                    <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                      <option>Victoria Island</option><option>Lekki</option><option>Abuja</option><option>Ikeja</option>
                    </select>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-primary border-b border-border pb-1 text-sm">Parent/Guardian</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1">Parent Name</label><input required type="text" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                  <div><label className="block text-sm font-medium mb-1">Contact Phone</label><input required type="tel" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" /></div>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-sm">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
