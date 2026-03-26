import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ViewToggle, ViewMode } from "@/components/ui/ViewToggle";
import { Search, Download, Globe, Clock, User, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_LOGS = [
  { id: 1, time: "26 Oct 2024, 14:30:12", user: "Admin User", role: "Super Admin", action: "CREATE", module: "Admissions", desc: "Approved admission application APP-2024-003", ip: "192.168.1.45", status: "success" },
  { id: 2, time: "26 Oct 2024, 14:15:00", user: "Bursar", role: "Bursar", action: "UPDATE", module: "Fees", desc: "Recorded payment of ₦150,000 for FEE-001", ip: "192.168.1.88", status: "success" },
  { id: 3, time: "26 Oct 2024, 13:45:22", user: "System", role: "System", action: "LOGIN", module: "Auth", desc: "Failed login attempt for user j.doe", ip: "41.220.12.5", status: "failed" },
  { id: 4, time: "26 Oct 2024, 12:10:05", user: "Mr. Ifeanyi Okonkwo", role: "Teacher", action: "UPDATE", module: "Grades", desc: "Updated continuous assessment scores for JSS 2 Physics", ip: "192.168.1.102", status: "success" },
  { id: 5, time: "26 Oct 2024, 11:05:40", user: "Admin User", role: "Super Admin", action: "DELETE", module: "Staff", desc: "Removed inactive staff record STF-099", ip: "192.168.1.45", status: "success" },
  { id: 6, time: "26 Oct 2024, 09:30:00", user: "Librarian", role: "Librarian", action: "CREATE", module: "Library", desc: "Added 50 new books to catalog", ip: "192.168.1.67", status: "success" },
  { id: 7, time: "25 Oct 2024, 16:45:11", user: "Mrs. Blessing Okoro", role: "Teacher", action: "UPDATE", module: "Report Cards", desc: "Submitted report card for SSS 1B for First Term", ip: "192.168.1.55", status: "success" },
  { id: 8, time: "25 Oct 2024, 15:22:33", user: "System", role: "System", action: "LOGIN", module: "Auth", desc: "Unauthorized access attempt from external IP", ip: "105.112.8.91", status: "failed" },
];

const ACTION_BADGE: Record<string, string> = {
  CREATE: "bg-secondary/10 text-secondary",
  UPDATE: "bg-blue-100 text-blue-700",
  DELETE: "bg-destructive/10 text-destructive",
  LOGIN: "bg-muted text-muted-foreground",
};

const ACTION_INITIALS: Record<string, string> = {
  CREATE: "C+",
  UPDATE: "U~",
  DELETE: "D−",
  LOGIN: "L→",
};

export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [view, setView] = useState<ViewMode>("card");

  const filtered = MOCK_LOGS.filter(l => {
    const matchSearch = l.desc.toLowerCase().includes(searchTerm.toLowerCase()) || l.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchAction = actionFilter === "All" || l.action === actionFilter;
    const matchStatus = statusFilter === "All" || l.status === statusFilter;
    return matchSearch && matchAction && matchStatus;
  });

  return (
    <AppLayout>
      <PageHeader
        title="Audit Logs"
        description="Track all system activities, user actions, and security events."
        action={
          <button className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-xl text-sm font-medium border border-border shadow-sm transition-colors">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export Logs</span>
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Logs", value: "1,847" },
          { label: "Today's Events", value: "124" },
          { label: "Failed Actions", value: "8", alert: true },
          { label: "Modules Tracked", value: "24" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-3 md:p-4 rounded-xl border border-border shadow-sm">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={cn("text-xl md:text-2xl font-bold mt-0.5", s.alert ? "text-destructive" : "text-foreground")}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search logs by user or description..."
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select
            value={actionFilter}
            onChange={e => setActionFilter(e.target.value)}
            className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="All">All Actions</option>
            <option>CREATE</option>
            <option>UPDATE</option>
            <option>DELETE</option>
            <option>LOGIN</option>
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="All">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>
          <ViewToggle view={view} onChange={setView} />
        </div>
      </div>

      {/* Card / Timeline View */}
      {view === "card" && (
        <div className="space-y-2">
          {filtered.map((log) => (
            <div key={log.id} className={cn("bg-card border rounded-xl p-4 shadow-sm flex gap-3", log.status === "failed" ? "border-destructive/30 bg-destructive/2" : "border-border")}>
              <div className={cn("h-9 w-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 font-mono", ACTION_BADGE[log.action] || "bg-muted text-muted-foreground")}>
                {ACTION_INITIALS[log.action] || log.action.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-sm font-medium leading-tight line-clamp-2">{log.desc}</p>
                  <span className={cn("shrink-0 flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full", log.status === "success" ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive")}>
                    <span className={cn("h-1.5 w-1.5 rounded-full", log.status === "success" ? "bg-secondary" : "bg-destructive")} />
                    {log.status === "success" ? "Success" : "Failed"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><User className="h-3 w-3" />{log.user} · {log.role}</span>
                  <span className="flex items-center gap-1"><Shield className="h-3 w-3" />{log.module}</span>
                  <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{log.ip}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{log.time}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
            <span>Showing {filtered.length} of 1,847 logs</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted">← Prev</button>
              <button className="px-3 py-1.5 bg-primary text-white rounded-lg">1</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted">Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                <tr>
                  <th className="px-5 py-3.5">Timestamp</th>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Action & Module</th>
                  <th className="px-5 py-3.5 w-1/3">Description</th>
                  <th className="px-5 py-3.5">IP Address</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-muted/30 transition-colors font-mono text-[13px]">
                    <td className="px-5 py-4 text-muted-foreground">{log.time}</td>
                    <td className="px-5 py-4 font-sans">
                      <div className="font-semibold text-foreground">{log.user}</div>
                      <div className="text-xs text-muted-foreground">{log.role}</div>
                    </td>
                    <td className="px-5 py-4 font-sans">
                      <div className="flex items-center gap-2">
                        <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold tracking-wider", ACTION_BADGE[log.action])}>
                          {log.action}
                        </span>
                        <span className="font-medium text-muted-foreground">{log.module}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-sans text-foreground">{log.desc}</td>
                    <td className="px-5 py-4 text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Globe className="h-3 w-3" /> {log.ip}</span>
                    </td>
                    <td className="px-5 py-4 font-sans">
                      {log.status === "success" ? (
                        <span className="flex items-center gap-1.5 text-secondary font-medium"><div className="w-2 h-2 rounded-full bg-secondary" /> Success</span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-destructive font-medium"><div className="w-2 h-2 rounded-full bg-destructive" /> Failed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filtered.length} of 1,847 logs</span>
            <div className="flex gap-1">
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">← Prev</button>
              <button className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs">1</button>
              <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted text-xs">Next →</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
