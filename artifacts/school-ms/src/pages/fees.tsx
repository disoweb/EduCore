import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatNaira, cn } from "@/lib/utils";
import { Wallet, Download, Search, X, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MOCK_FEES = [
  { id: "FEE-001", student: "Adaeze Okonkwo", class: "JSS 2", type: "First Term Tuition", amount: 150000, paid: 150000, balance: 0, status: "Paid", date: "12 Sep 2024" },
  { id: "FEE-002", student: "Emeka Nwosu", class: "Primary 4", type: "First Term Tuition", amount: 120000, paid: 60000, balance: 60000, status: "Partial", date: "15 Sep 2024" },
  { id: "FEE-003", student: "Chidinma Eze", class: "Nursery 2", type: "First Term Tuition", amount: 85000, paid: 0, balance: 85000, status: "Unpaid", date: "—" },
  { id: "FEE-004", student: "Oluwaseun Adebayo", class: "SSS 3", type: "WAEC Exam Fee", amount: 45000, paid: 45000, balance: 0, status: "Paid", date: "02 Oct 2024" },
  { id: "FEE-005", student: "Fatima Abdullahi", class: "SSS 1", type: "First Term Tuition", amount: 110000, paid: 110000, balance: 0, status: "Paid", date: "08 Sep 2024" },
  { id: "FEE-006", student: "Ifeoma Obi", class: "Primary 2", type: "First Term Tuition", amount: 95000, paid: 47500, balance: 47500, status: "Partial", date: "20 Sep 2024" },
  { id: "FEE-007", student: "Chukwuebuka Nze", class: "JSS 3", type: "Hostel Fee", amount: 60000, paid: 0, balance: 60000, status: "Unpaid", date: "—" },
  { id: "FEE-008", student: "Aisha Musa", class: "SSS 2", type: "First Term Tuition", amount: 110000, paid: 110000, balance: 0, status: "Paid", date: "05 Sep 2024" },
];

const statusStyles: Record<string, string> = {
  Paid: "bg-secondary/10 text-secondary",
  Partial: "bg-amber-100 text-amber-700",
  Unpaid: "bg-destructive/10 text-destructive",
};

export default function Fees() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = MOCK_FEES.filter(f =>
    (f.student.toLowerCase().includes(search.toLowerCase()) || f.id.includes(search)) &&
    (statusFilter === "All" || f.status === statusFilter)
  );

  const handleRecord = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Payment Recorded", description: "Fee payment has been recorded successfully." });
    setIsModalOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Fee Management"
        description="Track tuition, exam fees, and record payments."
        action={
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-xl text-sm font-medium transition-all border border-border">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 bg-secondary hover:bg-secondary/90 text-white px-3 py-2 rounded-xl text-sm font-medium transition-all shadow-md active:scale-95"
            >
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Record Payment</span>
              <span className="sm:hidden">Record</span>
            </button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-4 rounded-xl shadow-md">
          <p className="text-white/70 text-xs font-medium mb-1">Total Expected (Term)</p>
          <p className="text-xl md:text-2xl font-bold font-display">{formatNaira(45000000)}</p>
        </div>
        <div className="bg-gradient-to-br from-secondary to-secondary/80 text-white p-4 rounded-xl shadow-md">
          <p className="text-white/70 text-xs font-medium mb-1">Total Collected</p>
          <p className="text-xl md:text-2xl font-bold font-display">{formatNaira(38250000)}</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="h-3.5 w-3.5 text-white/70" />
            <p className="text-xs text-white/80">85% collection rate</p>
          </div>
        </div>
        <div className="bg-card border border-border p-4 rounded-xl shadow-sm">
          <p className="text-muted-foreground text-xs font-medium mb-1">Outstanding Balance</p>
          <p className="text-xl md:text-2xl font-bold font-display text-destructive">{formatNaira(6750000)}</p>
          <p className="text-xs text-muted-foreground mt-1">15% remaining</p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search student or invoice..."
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-card border border-border rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
        >
          <option value="All">All Status</option>
          <option>Paid</option>
          <option>Partial</option>
          <option>Unpaid</option>
        </select>
      </div>

      {/* ── MOBILE: Fee Cards ── */}
      <div className="md:hidden space-y-3">
        {filtered.map(fee => (
          <div key={fee.id} className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <p className="font-semibold text-sm">{fee.student}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{fee.class} · <span className="font-mono">{fee.id}</span></p>
              </div>
              <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium", statusStyles[fee.status])}>
                {fee.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-3 bg-muted/50 px-2.5 py-1.5 rounded-lg inline-block">{fee.type}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-muted/50 rounded-lg p-2">
                <p className="text-[10px] text-muted-foreground mb-0.5">Invoice</p>
                <p className="text-sm font-bold">{formatNaira(fee.amount)}</p>
              </div>
              <div className="bg-secondary/5 rounded-lg p-2">
                <p className="text-[10px] text-muted-foreground mb-0.5">Paid</p>
                <p className="text-sm font-bold text-secondary">{formatNaira(fee.paid)}</p>
              </div>
              <div className={cn("rounded-lg p-2", fee.balance > 0 ? "bg-destructive/5" : "bg-secondary/5")}>
                <p className="text-[10px] text-muted-foreground mb-0.5">Balance</p>
                <p className={cn("text-sm font-bold", fee.balance > 0 ? "text-destructive" : "text-secondary")}>
                  {formatNaira(fee.balance)}
                </p>
              </div>
            </div>
            {fee.date !== "—" && (
              <p className="text-xs text-muted-foreground mt-2.5 pt-2.5 border-t border-border">Last payment: {fee.date}</p>
            )}
          </div>
        ))}
        <p className="text-center text-xs text-muted-foreground py-2">Showing {filtered.length} of {MOCK_FEES.length} invoices</p>
      </div>

      {/* ── DESKTOP: Table ── */}
      <div className="hidden md:block bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b border-border">
              <tr>
                <th className="px-5 py-3.5 font-medium">Invoice ID</th>
                <th className="px-5 py-3.5 font-medium">Student</th>
                <th className="px-5 py-3.5 font-medium">Fee Type</th>
                <th className="px-5 py-3.5 font-medium text-right">Amount</th>
                <th className="px-5 py-3.5 font-medium text-right">Paid</th>
                <th className="px-5 py-3.5 font-medium text-right">Balance</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(fee => (
                <tr key={fee.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{fee.id}</td>
                  <td className="px-5 py-4">
                    <div className="font-semibold">{fee.student}</div>
                    <div className="text-xs text-muted-foreground">{fee.class}</div>
                  </td>
                  <td className="px-5 py-4 text-sm">{fee.type}</td>
                  <td className="px-5 py-4 text-right font-medium">{formatNaira(fee.amount)}</td>
                  <td className="px-5 py-4 text-right font-semibold text-secondary">{formatNaira(fee.paid)}</td>
                  <td className="px-5 py-4 text-right font-semibold text-destructive">{formatNaira(fee.balance)}</td>
                  <td className="px-5 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", statusStyles[fee.status])}>
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted-foreground">{fee.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3.5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>Showing {filtered.length} of {MOCK_FEES.length} invoices</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted">← Prev</button>
            <button className="px-3 py-1.5 bg-primary text-white rounded-lg">1</button>
            <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-muted">Next →</button>
          </div>
        </div>
      </div>

      {/* Record Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-card w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold">Record Payment</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleRecord} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Student</label>
                <input required type="text" placeholder="Search student name or ID..." className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Fee Type</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option>First Term Tuition</option>
                    <option>Second Term Tuition</option>
                    <option>WAEC Exam Fee</option>
                    <option>Hostel Fee</option>
                    <option>Transport Fee</option>
                    <option>Activity Fee</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Amount (₦)</label>
                  <input required type="number" placeholder="0.00" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Payment Method</label>
                  <select required className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm">
                    <option>Bank Transfer</option>
                    <option>Cash</option>
                    <option>POS</option>
                    <option>Online (Paystack)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Payment Date</label>
                  <input required type="date" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Reference / Receipt No.</label>
                <input type="text" placeholder="e.g. TRF202411001" className="w-full px-3 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm" />
              </div>
              <div className="flex gap-3 pt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors text-sm">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-2.5 rounded-xl bg-secondary text-white font-medium hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/20 text-sm">Record Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
