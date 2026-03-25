import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Save, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MOCK_GRADES = [
  { id: 1, student: "Adaeze Okonkwo", ca: 35, exam: 55, total: 90, grade: "A1", remark: "Excellent" },
  { id: 2, student: "Emeka Nwosu", ca: 28, exam: 45, total: 73, grade: "B2", remark: "Very Good" },
  { id: 3, student: "Fatima Abdullahi", ca: 20, exam: 35, total: 55, grade: "C5", remark: "Credit" },
  { id: 4, student: "Chidinma Eze", ca: 15, exam: 20, total: 35, grade: "F9", remark: "Fail" },
];

export default function Grades() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Grades Saved",
      description: "Successfully updated gradebook for Mathematics.",
    });
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Gradebook Entry" 
        description="Record Continuous Assessment (CA) and Exam scores."
        action={
          <button onClick={handleSave} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md">
            <Save className="h-4 w-4" /> Save Grades
          </button>
        }
      />

      <div className="bg-card border border-border p-4 rounded-xl flex flex-wrap gap-4 items-end mb-6 shadow-sm">
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1">Class</label>
          <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm min-w-[150px] outline-none focus:border-primary">
            <option>JSS 2A</option>
            <option>SSS 1B</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1">Subject</label>
          <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm min-w-[200px] outline-none focus:border-primary">
            <option>Mathematics</option>
            <option>English Language</option>
            <option>Basic Science</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-1">Term</label>
          <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary">
            <option>First Term</option>
            <option>Second Term</option>
          </select>
        </div>
        <button className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-all border border-border ml-auto">
          <Filter className="h-4 w-4" /> Load Students
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 bg-primary/5 border-b border-border flex justify-between items-center">
          <div>
            <h3 className="font-bold text-primary">Mathematics - JSS 2A</h3>
            <p className="text-xs text-muted-foreground">Max CA: 40 | Max Exam: 60</p>
          </div>
          <div className="text-sm font-medium">WAEC Grading Applied</div>
        </div>
        
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
            <tr>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4 w-32">CA Score (40)</th>
              <th className="px-6 py-4 w-32">Exam Score (60)</th>
              <th className="px-6 py-4 text-center">Total (100)</th>
              <th className="px-6 py-4 text-center">Grade</th>
              <th className="px-6 py-4">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MOCK_GRADES.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4 font-medium">{row.student}</td>
                <td className="px-6 py-4">
                  <input type="number" defaultValue={row.ca} max="40" className="w-20 px-2 py-1.5 border border-border rounded text-center focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                </td>
                <td className="px-6 py-4">
                  <input type="number" defaultValue={row.exam} max="60" className="w-20 px-2 py-1.5 border border-border rounded text-center focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
                </td>
                <td className="px-6 py-4 text-center font-bold">{row.total}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    ['A1','B2','B3'].includes(row.grade) ? 'bg-secondary/20 text-secondary' :
                    ['C4','C5','C6'].includes(row.grade) ? 'bg-blue-500/20 text-blue-600' :
                    ['D7','E8'].includes(row.grade) ? 'bg-orange-500/20 text-orange-600' :
                    'bg-destructive/20 text-destructive'
                  }`}>{row.grade}</span>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{row.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
