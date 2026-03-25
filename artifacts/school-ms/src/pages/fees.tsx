import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatNaira } from "@/lib/utils";
import { Wallet, Download, Search, Plus } from "lucide-react";

const MOCK_FEES = [
  { id: "FEE-001", student: "Adaeze Okonkwo", class: "JSS 2", type: "First Term Tuition", amount: 150000, paid: 150000, balance: 0, status: "Paid", date: "12 Sep 2024" },
  { id: "FEE-002", student: "Emeka Nwosu", class: "Primary 4", type: "First Term Tuition", amount: 120000, paid: 60000, balance: 60000, status: "Partial", date: "15 Sep 2024" },
  { id: "FEE-003", student: "Chidinma Eze", class: "Nursery 2", type: "First Term Tuition", amount: 85000, paid: 0, balance: 85000, status: "Unpaid", date: "-" },
  { id: "FEE-004", student: "Oluwaseun Adebayo", class: "SSS 3", type: "WAEC Exam Fee", amount: 45000, paid: 45000, balance: 0, status: "Paid", date: "02 Oct 2024" },
];

export default function Fees() {
  return (
    <AppLayout>
      <PageHeader 
        title="Fee Management" 
        description="Track tuition, exam fees, and record payments."
        action={
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl font-medium transition-all border border-border">
              <Download className="h-4 w-4" /> Export
            </button>
            <button className="flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg">
              <Wallet className="h-4 w-4" /> Record Payment
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-6 rounded-2xl shadow-lg">
          <p className="text-primary-foreground/80 font-medium mb-1">Total Expected (Term)</p>
          <h3 className="text-3xl font-bold font-display">{formatNaira(45000000)}</h3>
        </div>
        <div className="bg-gradient-to-br from-secondary to-secondary/80 text-white p-6 rounded-2xl shadow-lg">
          <p className="text-secondary-foreground/80 font-medium mb-1">Total Collected</p>
          <h3 className="text-3xl font-bold font-display">{formatNaira(38250000)}</h3>
          <p className="text-sm mt-2">85% Collection Rate</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <p className="text-muted-foreground font-medium mb-1">Outstanding Balance</p>
          <h3 className="text-3xl font-bold font-display text-destructive">{formatNaira(6750000)}</h3>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search student or invoice..." className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
          </div>
          <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none">
            <option>Status: All</option>
            <option>Paid</option>
            <option>Partial</option>
            <option>Unpaid</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-right">Paid</th>
                <th className="px-6 py-4 text-right">Balance</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_FEES.map((fee) => (
                <tr key={fee.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs">{fee.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-foreground">{fee.student}</div>
                    <div className="text-muted-foreground text-xs">{fee.class}</div>
                  </td>
                  <td className="px-6 py-4">{fee.type}</td>
                  <td className="px-6 py-4 text-right font-medium">{formatNaira(fee.amount)}</td>
                  <td className="px-6 py-4 text-right text-secondary font-medium">{formatNaira(fee.paid)}</td>
                  <td className="px-6 py-4 text-right text-destructive font-medium">{formatNaira(fee.balance)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      fee.status === 'Paid' ? 'bg-secondary/10 text-secondary' : 
                      fee.status === 'Partial' ? 'bg-orange-500/10 text-orange-600' : 
                      'bg-destructive/10 text-destructive'
                    }`}>
                      {fee.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
