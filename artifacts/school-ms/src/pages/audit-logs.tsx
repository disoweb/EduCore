import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Filter, Download, Activity, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_LOGS = [
  { id: 1, time: "26 Oct 2024, 14:30:12", user: "Admin User", role: "Super Admin", action: "CREATE", module: "Admissions", desc: "Approved admission application APP-2024-003", ip: "192.168.1.45", status: "success" },
  { id: 2, time: "26 Oct 2024, 14:15:00", user: "Bursar", role: "Bursar", action: "UPDATE", module: "Fees", desc: "Recorded payment of ₦150,000 for FEE-001", ip: "192.168.1.88", status: "success" },
  { id: 3, time: "26 Oct 2024, 13:45:22", user: "System", role: "System", action: "LOGIN", module: "Auth", desc: "Failed login attempt for user j.doe", ip: "41.220.12.5", status: "failed" },
  { id: 4, time: "26 Oct 2024, 12:10:05", user: "Mr. Ifeanyi Okonkwo", role: "Teacher", action: "UPDATE", module: "Grades", desc: "Updated continuous assessment scores for JSS 2 Physics", ip: "192.168.1.102", status: "success" },
  { id: 5, time: "26 Oct 2024, 11:05:40", user: "Admin User", role: "Super Admin", action: "DELETE", module: "Staff", desc: "Removed inactive staff record STF-099", ip: "192.168.1.45", status: "success" },
  { id: 6, time: "26 Oct 2024, 09:30:00", user: "Librarian", role: "Librarian", action: "CREATE", module: "Library", desc: "Added 50 new books to catalog", ip: "192.168.1.67", status: "success" },
];

export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");

  const getActionBadge = (action: string) => {
    switch(action) {
      case "CREATE": return "bg-secondary/10 text-secondary";
      case "UPDATE": return "bg-blue-100 text-blue-700";
      case "DELETE": return "bg-destructive/10 text-destructive";
      case "LOGIN": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Audit Logs" 
        description="Track all system activities, user actions, and security events."
        action={
          <button className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl font-medium transition-all border border-border shadow-sm">
            <Download className="h-4 w-4" /> Export Logs
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Logs", value: "1,847" },
          { label: "Today's Events", value: "124" },
          { label: "Failed Actions", value: "8" },
          { label: "Modules Tracked", value: "24" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className={cn("text-2xl font-bold mt-1", s.label.includes("Failed") ? "text-destructive" : "text-foreground")}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto custom-scrollbar pb-2 md:pb-0">
          <select className="bg-background border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shrink-0">
            <option>Action: All</option>
            <option>CREATE</option>
            <option>UPDATE</option>
            <option>DELETE</option>
            <option>LOGIN</option>
          </select>
          <select className="bg-background border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shrink-0">
            <option>Module: All</option>
            <option>Admissions</option>
            <option>Fees</option>
            <option>Grades</option>
            <option>Auth</option>
          </select>
          <select className="bg-background border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shrink-0">
            <option>Status: All</option>
            <option>Success</option>
            <option>Failed</option>
          </select>
        </div>
        
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search logs..." 
            className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Action & Module</th>
                <th className="px-6 py-4 w-1/3">Description</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_LOGS.filter(l => l.desc.toLowerCase().includes(searchTerm.toLowerCase())).map((log) => (
                <tr key={log.id} className="hover:bg-muted/30 transition-colors font-mono text-[13px]">
                  <td className="px-6 py-4 text-muted-foreground">{log.time}</td>
                  <td className="px-6 py-4 font-sans">
                    <div className="font-semibold text-foreground">{log.user}</div>
                    <div className="text-xs text-muted-foreground">{log.role}</div>
                  </td>
                  <td className="px-6 py-4 font-sans">
                    <div className="flex items-center gap-2">
                      <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold tracking-wider", getActionBadge(log.action))}>
                        {log.action}
                      </span>
                      <span className="font-medium text-muted-foreground">{log.module}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-sans text-foreground">{log.desc}</td>
                  <td className="px-6 py-4 text-muted-foreground flex items-center gap-1.5 h-full pt-6">
                    <Globe className="h-3 w-3" /> {log.ip}
                  </td>
                  <td className="px-6 py-4 font-sans">
                    {log.status === "success" ? (
                      <span className="flex items-center gap-1.5 text-secondary font-medium"><div className="w-2 h-2 rounded-full bg-secondary"></div> Success</span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-destructive font-medium"><div className="w-2 h-2 rounded-full bg-destructive"></div> Failed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground bg-muted/10">
          <span>Showing 1 to 6 of 1,847 logs</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-border rounded hover:bg-muted bg-background">Prev</button>
            <button className="px-3 py-1 bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 border border-border rounded hover:bg-muted bg-background">2</button>
            <button className="px-3 py-1 border border-border rounded hover:bg-muted bg-background">Next</button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
