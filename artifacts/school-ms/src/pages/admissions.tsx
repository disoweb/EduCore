import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Edit, Trash, Eye, X, CheckCircle, XCircle } from "lucide-react";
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

export default function Admissions() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const handleRecordAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Application recorded successfully.",
    });
    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "pending": return "bg-amber-100 text-amber-700";
      case "interview": return "bg-blue-100 text-blue-700";
      case "approved": return "bg-secondary/10 text-secondary";
      case "rejected": return "bg-destructive/10 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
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
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Record Admission
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Applications", value: "127" },
          { label: "Pending", value: "45" },
          { label: "Approved", value: "58" },
          { label: "Rejected", value: "24" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border overflow-x-auto whitespace-nowrap custom-scrollbar">
        {["All", "Pending", "Interview", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "pb-2 text-sm font-medium transition-colors relative px-1",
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
            placeholder="Search applicants or ID..." 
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
                <th className="px-6 py-4">Applicant</th>
                <th className="px-6 py-4">Applied For</th>
                <th className="px-6 py-4">Branch</th>
                <th className="px-6 py-4">Parent Contact</th>
                <th className="px-6 py-4">Date Applied</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAdmissions.map((app) => (
                <tr key={app.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-foreground">{app.name}</div>
                    <div className="text-muted-foreground text-xs font-mono">{app.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{app.appliedFor}</div>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">
                      {app.section}
                    </span>
                  </td>
                  <td className="px-6 py-4">{app.branch}</td>
                  <td className="px-6 py-4">{app.parentContact}</td>
                  <td className="px-6 py-4">{app.date}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium capitalize",
                      getStatusBadge(app.status)
                    )}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {app.status === "pending" && (
                        <>
                          <button 
                            className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                            title="Approve"
                            onClick={() => toast({ description: "Application approved." })}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                          <button 
                            className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                            title="Reject"
                            onClick={() => toast({ description: "Application rejected.", variant: "destructive" })}
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Admission Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Record New Admission</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleRecordAdmission} className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-primary border-b pb-1">Applicant Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name</label>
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
                      <label className="block text-sm font-medium mb-1">Previous School (Optional)</label>
                      <input type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-primary border-b pb-1">Enrollment Info</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Applied For (Class)</label>
                      <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                        <option value="">Select Class</option>
                        <option>JSS 1</option>
                        <option>SSS 1</option>
                        <option>Primary 1</option>
                        <option>Nursery 1</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Section</label>
                      <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                        <option>Junior Secondary</option>
                        <option>Senior Secondary</option>
                        <option>Primary</option>
                        <option>Nursery</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Branch</label>
                      <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                        <option>Victoria Island</option>
                        <option>Lekki</option>
                        <option>Abuja</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-primary border-b pb-1">Parent/Guardian</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Parent Name</label>
                      <input required type="text" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Contact Phone</label>
                      <input required type="tel" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
