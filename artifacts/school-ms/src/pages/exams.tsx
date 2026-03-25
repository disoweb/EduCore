import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Edit, Trash, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_EXAMS = [
  { id: 1, name: "First Term Examination", type: "Terminal", subject: "Mathematics", class: "JSS 2", date: "12 Dec 2024", time: "09:00 AM - 11:00 AM", venue: "Main Hall", marks: 70, passMark: 35, cbt: false, status: "Upcoming" },
  { id: 2, name: "Mid-Term Test", type: "Mid-Term", subject: "English Language", class: "SSS 1", date: "15 Nov 2024", time: "10:00 AM - 11:30 AM", venue: "CBT Center A", marks: 30, passMark: 15, cbt: true, status: "Completed" },
  { id: 3, name: "Mock Examination", type: "Mock", subject: "Physics", class: "SSS 3", date: "05 Nov 2024", time: "09:00 AM - 12:00 PM", venue: "Science Lab", marks: 100, passMark: 50, cbt: false, status: "Completed" },
  { id: 4, name: "First Term Examination", type: "Terminal", subject: "Basic Science", class: "JSS 1", date: "13 Dec 2024", time: "11:30 AM - 01:00 PM", venue: "Block A, Rm 102", marks: 70, passMark: 35, cbt: false, status: "Upcoming" },
  { id: 5, name: "Continuous Assessment 2", type: "CBT", subject: "Computer Studies", class: "Primary 4", date: "24 Nov 2024", time: "08:00 AM - 09:00 AM", venue: "ICT Lab", marks: 20, passMark: 10, cbt: true, status: "Completed" },
  { id: 6, name: "First Term Examination", type: "Terminal", subject: "Economics", class: "SSS 2", date: "14 Dec 2024", time: "09:00 AM - 11:30 AM", venue: "Main Hall", marks: 70, passMark: 35, cbt: false, status: "Upcoming" },
  { id: 7, name: "First Term Examination", type: "Terminal", subject: "Chemistry", class: "SSS 1", date: "Today", time: "09:00 AM - 11:30 AM", venue: "Science Lab", marks: 70, passMark: 35, cbt: false, status: "Ongoing" },
];

export default function Exams() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Exam scheduled successfully.",
    });
    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Upcoming": return "bg-blue-100 text-blue-700";
      case "Ongoing": return "bg-secondary/10 text-secondary";
      case "Completed": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const filteredExams = MOCK_EXAMS.filter(exam => {
    if (activeTab === "CBT" && !exam.cbt) return false;
    if (activeTab !== "All" && activeTab !== "CBT" && exam.status !== activeTab) return false;
    return exam.name.toLowerCase().includes(searchTerm.toLowerCase()) || exam.subject.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader 
        title="Examinations" 
        description="Schedule and manage termly exams, mid-terms, and CBT tests."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Schedule Exam
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Exams", value: "24" },
          { label: "Upcoming", value: "8" },
          { label: "Ongoing", value: "2" },
          { label: "Completed", value: "14" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-border overflow-x-auto whitespace-nowrap custom-scrollbar">
        {["All", "Upcoming", "Ongoing", "Completed", "CBT"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "pb-2 text-sm font-medium transition-colors relative px-2",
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
            placeholder="Search exams by name or subject..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="">All Classes</option>
            <option value="jss1">JSS 1</option>
            <option value="sss1">SSS 1</option>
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
                <th className="px-6 py-4">Exam Name</th>
                <th className="px-6 py-4">Subject & Class</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Venue</th>
                <th className="px-6 py-4">Marks (Pass)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      {exam.name}
                      {exam.cbt && <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700">CBT</span>}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{exam.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{exam.subject}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{exam.class}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{exam.date}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{exam.time}</div>
                  </td>
                  <td className="px-6 py-4">{exam.venue}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{exam.marks} Marks</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Pass: {exam.passMark}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", getStatusBadge(exam.status))}>
                      {exam.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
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

      {/* Add Exam Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Schedule Examination</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddExam} className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Exam Name</label>
                  <input required type="text" placeholder="e.g. First Term Examination" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Exam Type</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Terminal</option>
                    <option>Mid-Term</option>
                    <option>Mock</option>
                    <option>CBT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Term</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>First Term</option>
                    <option>Second Term</option>
                    <option>Third Term</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subject</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Mathematics</option>
                    <option>English Language</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Class</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>JSS 1</option>
                    <option>SSS 1</option>
                    <option>Primary 4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <input required type="date" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">Start Time</label>
                    <input required type="time" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">End Time</label>
                    <input required type="time" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Venue</label>
                  <input required type="text" placeholder="e.g. Main Hall" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div className="flex items-end mb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20" />
                    <span className="text-sm font-medium">Is this a CBT (Computer Based Test)?</span>
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Total Marks</label>
                  <input required type="number" defaultValue={70} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Pass Mark</label>
                  <input required type="number" defaultValue={35} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Schedule Exam</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
