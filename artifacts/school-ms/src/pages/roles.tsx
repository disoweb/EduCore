import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShieldCheck, Users, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ROLES = [
  { id: 1, name: "Super Admin", type: "System", users: 3, desc: "Full access to all system features, settings, and branches.", permissions: ["all"] },
  { id: 2, name: "Branch Principal", type: "System", users: 4, desc: "Manage academic and administrative operations for a specific branch.", permissions: ["students.view", "staff.view", "reports.manage", "exams.manage"] },
  { id: 3, name: "Teacher", type: "System", users: 145, desc: "Access to assigned classes, subjects, grading, and attendance.", permissions: ["classes.view", "grades.manage", "attendance.manage"] },
  { id: 4, name: "Bursar", type: "System", users: 8, desc: "Manage fees, payments, and financial reports.", permissions: ["fees.manage", "reports.view"] },
  { id: 5, name: "Parent", type: "System", users: 2400, desc: "View their child's grades, attendance, and pay fees.", permissions: ["student.own.view", "fees.pay"] },
  { id: 6, name: "Librarian", type: "Custom", users: 5, desc: "Manage library catalog and book issuing.", permissions: ["library.manage"] },
  { id: 7, name: "Front Desk", type: "Custom", users: 10, desc: "Manage visitor logs and general inquiries.", permissions: ["visitors.manage"] },
];

export default function Roles() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<any>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Permissions updated successfully." });
    setIsModalOpen(false);
    setSelectedRole(null);
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Roles & Permissions" 
        description="Manage system access control and user roles."
        action={
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md">
            <Plus className="h-4 w-4" /> Create Custom Role
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Roles", value: "7" },
          { label: "System Roles", value: "5" },
          { label: "Custom Roles", value: "2" },
          { label: "Total Users", value: "3,854" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_ROLES.map((role) => (
          <div key={role.id} className="bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground leading-none">{role.name}</h3>
                  <span className="text-xs text-muted-foreground mt-1 block flex items-center gap-1">
                    <Users className="h-3 w-3" /> {role.users} users
                  </span>
                </div>
              </div>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                role.type === "System" ? "bg-muted text-muted-foreground" : "bg-secondary/10 text-secondary"
              )}>
                {role.type}
              </span>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4 flex-1">
              {role.desc}
            </p>
            
            <div className="mb-6">
              <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase">Permissions</div>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map(p => (
                  <span key={p} className="px-2 py-0.5 bg-background border border-border rounded text-xs font-mono">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setSelectedRole(role); setIsModalOpen(true); }}
              className="w-full py-2 bg-muted hover:bg-muted/80 text-foreground font-medium rounded-lg text-sm transition-colors border border-border"
            >
              Edit Permissions
            </button>
          </div>
        ))}
      </div>

      {isModalOpen && selectedRole && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-border flex justify-between items-center bg-muted/20">
              <div>
                <h3 className="text-xl font-bold">Edit Role: {selectedRole.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">Configure access permissions across modules.</p>
              </div>
              <button onClick={() => { setIsModalOpen(false); setSelectedRole(null); }} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="flex-1 overflow-hidden flex flex-col">
              <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                
                {selectedRole.type === "System" && selectedRole.name === "Super Admin" ? (
                  <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex gap-3">
                    <ShieldCheck className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">The Super Admin system role has implicit access to all modules. Permissions cannot be restricted.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Mock Permission Matrix */}
                    {[
                      { module: "Students", perms: ["View", "Create", "Edit", "Delete"] },
                      { module: "Staff", perms: ["View", "Create", "Edit", "Delete"] },
                      { module: "Academics (Classes/Subjects)", perms: ["View", "Manage"] },
                      { module: "Fees & Finance", perms: ["View Reports", "Record Payments", "Configure Fees"] },
                      { module: "Examinations", perms: ["View", "Schedule", "Input Grades", "Publish Results"] },
                    ].map((mod, idx) => (
                      <div key={idx}>
                        <h4 className="font-bold text-foreground mb-3 pb-1 border-b border-border">{mod.module}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {mod.perms.map(p => (
                            <label key={p} className="flex items-center gap-2 cursor-pointer group p-2 rounded-lg border border-border bg-background hover:bg-muted/50 transition-colors">
                              <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20" defaultChecked={Math.random() > 0.5} />
                              <span className="text-sm font-medium group-hover:text-primary transition-colors">{p}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
              <div className="p-6 border-t border-border flex justify-end gap-3 bg-muted/20">
                <button type="button" onClick={() => { setIsModalOpen(false); setSelectedRole(null); }} className="px-5 py-2.5 rounded-xl border border-border font-medium bg-card hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" disabled={selectedRole.name === "Super Admin"} className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
