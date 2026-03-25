import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Edit, Trash, X, Eye, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ASSIGNMENTS = [
  { id: 1, title: "Algebraic Equations Practice", course: "Mathematics", class: "SSS 1", dueDate: "25 Oct 2024", totalMarks: 20, submitted: 35, totalStudents: 40, status: "Active" },
  { id: 2, title: "Essay: The Impact of Climate Change", course: "English Language", class: "JSS 2", dueDate: "20 Oct 2024", totalMarks: 50, submitted: 42, totalStudents: 45, status: "Overdue" },
  { id: 3, title: "Physics Lab Report - Pendulum", course: "Physics", class: "SSS 2", dueDate: "28 Oct 2024", totalMarks: 30, submitted: 10, totalStudents: 38, status: "Active" },
  { id: 4, title: "Periodic Table Quiz", course: "Chemistry", class: "SSS 1", dueDate: "15 Oct 2024", totalMarks: 15, submitted: 38, totalStudents: 38, status: "Completed" },
  { id: 5, title: "History of Nigerian Independence", course: "Civic Education", class: "Primary 4", dueDate: "26 Oct 2024", totalMarks: 25, submitted: 20, totalStudents: 30, status: "Active" },
  { id: 6, title: "Introduction to HTML", course: "Computer Studies", class: "JSS 1", dueDate: "18 Oct 2024", totalMarks: 40, submitted: 30, totalStudents: 35, status: "Overdue" },
];

export default function LmsAssignments() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Active": return "bg-secondary/10 text-secondary";
      case "Overdue": return "bg-destructive/10 text-destructive";
      case "Completed": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Assignments" 
        description="Manage student assignments, track submissions, and grade work."
        action={
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md">
            <Plus className="h-4 w-4" /> Create Assignment
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Assignments", value: "28" },
          { label: "Pending Review", value: "12" },
          { label: "Submitted", value: "18" },
          { label: "Overdue", value: "5" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search assignments..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Classes</option>
            <option>SSS 1</option>
            <option>JSS 2</option>
          </select>
          <button className="flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl transition-colors">
            <Filter className="h-4 w-4" /> <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Assignment Title</th>
                <th className="px-6 py-4">Course / Class</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Total Marks</th>
                <th className="px-6 py-4">Submissions</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_ASSIGNMENTS.filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase())).map((assignment) => (
                <tr key={assignment.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4 font-semibold text-foreground">{assignment.title}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{assignment.course}</div>
                    <div className="text-xs text-muted-foreground">{assignment.class}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{assignment.dueDate}</td>
                  <td className="px-6 py-4 font-medium">{assignment.totalMarks}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden w-24">
                        <div 
                          className="h-full bg-primary rounded-full" 
                          style={{ width: `${(assignment.submitted / assignment.totalStudents) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">{assignment.submitted}/{assignment.totalStudents}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", getStatusBadge(assignment.status))}>
                      {assignment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" onClick={() => setIsModalOpen(true)}>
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center bg-muted/20">
              <div>
                <h3 className="text-xl font-bold">Algebraic Equations Practice</h3>
                <p className="text-sm text-muted-foreground mt-1">Mathematics • SSS 1</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="prose prose-sm max-w-none text-muted-foreground mb-6">
                <p>Solve the equations on page 42 of your New General Mathematics textbook. Show all workings clearly. Submit your answers as a PDF document.</p>
              </div>
              
              <h4 className="font-semibold border-b border-border pb-2 mb-4">Recent Submissions (35/40)</h4>
              <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar pr-2">
                {[
                  { name: "Adaeze Okonkwo", date: "Today, 10:30 AM", status: "graded", score: "18/20" },
                  { name: "Emeka Nwosu", date: "Today, 09:15 AM", status: "needs_review", score: "-" },
                  { name: "Fatima Abdullahi", date: "Yesterday, 04:20 PM", status: "graded", score: "20/20" },
                  { name: "Chidinma Eze", date: "Yesterday, 02:10 PM", status: "needs_review", score: "-" },
                ].map((sub, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border border-border rounded-xl hover:bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                        {sub.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{sub.name}</p>
                        <p className="text-xs text-muted-foreground">{sub.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {sub.status === "graded" ? (
                        <span className="text-sm font-bold text-secondary">{sub.score}</span>
                      ) : (
                        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">Review</span>
                      )}
                      <button className="text-primary hover:underline text-sm font-medium">View</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
