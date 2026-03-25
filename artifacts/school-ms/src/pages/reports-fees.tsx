import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Download } from "lucide-react";
import { formatNaira, cn } from "@/lib/utils";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';

const branchData = [
  { name: 'Victoria Island', expected: 85000000, collected: 72000000 },
  { name: 'Lekki', expected: 55000000, collected: 45000000 },
  { name: 'Ikeja', expected: 28000000, collected: 20000000 },
  { name: 'Abuja', expected: 18000000, collected: 13000000 },
];

const monthlyTrend = [
  { name: 'Sep', collected: 25000000 },
  { name: 'Oct', collected: 85000000 },
  { name: 'Nov', collected: 30000000 },
  { name: 'Dec', collected: 10000000 },
];

const feeTypes = [
  { type: "First Term Tuition", expected: 150000000, collected: 125000000, outstanding: 25000000, rate: 83 },
  { type: "Development Levy", expected: 20000000, collected: 15000000, outstanding: 5000000, rate: 75 },
  { type: "Transport Fee", expected: 12000000, collected: 8000000, outstanding: 4000000, rate: 66 },
  { type: "Hostel Fee", expected: 4000000, collected: 2000000, outstanding: 2000000, rate: 50 },
];

export default function FeeReports() {
  return (
    <AppLayout>
      <PageHeader 
        title="Fee & Financial Reports" 
        description="Comprehensive breakdown of expected vs collected revenue."
        action={
          <div className="flex gap-2">
            <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
              <option>First Term, 2024/2025</option>
              <option>Third Term, 2023/2024</option>
            </select>
            <button className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl font-medium transition-all border border-border">
              <Download className="h-4 w-4" /> Export PDF
            </button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Expected</p>
          <h3 className="text-2xl font-bold font-display">{formatNaira(186000000)}</h3>
        </div>
        <div className="bg-gradient-to-br from-secondary to-secondary/80 text-white p-6 rounded-2xl shadow-lg">
          <p className="text-secondary-foreground/80 font-medium mb-1">Total Collected</p>
          <h3 className="text-2xl font-bold font-display">{formatNaira(150000000)}</h3>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-sm font-medium text-muted-foreground mb-1">Outstanding</p>
          <h3 className="text-2xl font-bold font-display text-destructive">{formatNaira(36000000)}</h3>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-sm font-medium text-muted-foreground mb-1">Collection Rate</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold font-display text-primary">81%</h3>
            <span className="text-sm text-secondary font-medium mb-1">+5% from last term</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <h3 className="text-lg font-bold mb-4">Collection by Branch</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val/1000000}M`} tick={{fill: '#6b7280', fontSize: 12}} />
                <RechartsTooltip formatter={(value: number) => formatNaira(value)} cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="expected" name="Expected" fill="#0f2d5c" radius={[4, 4, 0, 0]} />
                <Bar dataKey="collected" name="Collected" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <h3 className="text-lg font-bold mb-4">Monthly Collection Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val/1000000}M`} tick={{fill: '#6b7280', fontSize: 12}} />
                <RechartsTooltip formatter={(value: number) => formatNaira(value)} />
                <Line type="monotone" dataKey="collected" name="Amount Collected" stroke="#0f2d5c" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="p-4 border-b border-border bg-muted/30">
          <h3 className="font-bold">Fee Type Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4 text-right">Expected</th>
                <th className="px-6 py-4 text-right">Collected</th>
                <th className="px-6 py-4 text-right">Outstanding</th>
                <th className="px-6 py-4 w-48">Collection Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {feeTypes.map((fee, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-semibold">{fee.type}</td>
                  <td className="px-6 py-4 text-right font-medium">{formatNaira(fee.expected)}</td>
                  <td className="px-6 py-4 text-right text-secondary font-medium">{formatNaira(fee.collected)}</td>
                  <td className="px-6 py-4 text-right text-destructive font-medium">{formatNaira(fee.outstanding)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", fee.rate >= 80 ? "bg-secondary" : fee.rate >= 60 ? "bg-primary" : "bg-amber-500")}
                          style={{ width: `${fee.rate}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium w-8 text-right">{fee.rate}%</span>
                    </div>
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
