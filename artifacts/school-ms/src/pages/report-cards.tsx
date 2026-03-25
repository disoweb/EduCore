import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Download, Eye, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_REPORTS = [
  { id: 1, student: "Adaeze Okonkwo", class: "JSS 2A", section: "JSS", avgScore: 82.5, grade: "A", position: "3rd", attendance: 98, remark: "An excellent result. Keep it up." },
  { id: 2, student: "Emeka Nwosu", class: "Primary 4", section: "Primary", avgScore: 65.0, grade: "C", position: "15th", attendance: 92, remark: "Good performance but needs improvement in Math." },
  { id: 3, student: "Fatima Abdullahi", class: "SSS 1 Science", section: "SSS", avgScore: 89.2, grade: "A*", position: "1st", attendance: 100, remark: "Outstanding performance across all subjects." },
  { id: 4, student: "Chidinma Eze", class: "Nursery 2", section: "Nursery", avgScore: 78.0, grade: "B", position: "8th", attendance: 95, remark: "Very active in class. Well done." },
  { id: 5, student: "Oluwaseun Adebayo", class: "SSS 3 Arts", section: "SSS", avgScore: 72.4, grade: "B", position: "12th", attendance: 88, remark: "A good result." },
  { id: 6, student: "David Olatunji", class: "JSS 1B", section: "JSS", avgScore: 55.6, grade: "C", position: "25th", attendance: 80, remark: "Needs to focus more on studies." },
];

export default function ReportCards() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedReport, setSelectedReport] = useState<any>(null);

  return (
    <AppLayout>
      <PageHeader 
        title="Student Report Cards" 
        description="Generate, view, and print termly academic reports."
        action={
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg">
            <FileText className="h-4 w-4" /> Generate Batch
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-muted-foreground">Reports Generated</p>
          <p className="text-3xl font-bold text-foreground mt-2">385</p>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-muted-foreground">Pending Generation</p>
          <p className="text-3xl font-bold text-amber-500 mt-2">210</p>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-muted-foreground">Generation Failed</p>
          <p className="text-3xl font-bold text-muted-foreground mt-2">0</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card p-4 rounded-t-xl border border-border border-b-0 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[150px]">
            <option>2023/2024 Session</option>
            <option>2022/2023 Session</option>
          </select>
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[150px]">
            <option>First Term</option>
            <option>Second Term</option>
            <option>Third Term</option>
          </select>
          <select className="bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[150px]">
            <option>All Classes</option>
            <option>JSS 2A</option>
            <option>Primary 4</option>
            <option>SSS 1</option>
          </select>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search student..." 
            className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-b-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4 text-center">Avg Score</th>
                <th className="px-6 py-4 text-center">Grade</th>
                <th className="px-6 py-4 text-center">Position</th>
                <th className="px-6 py-4 text-center">Attendance</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_REPORTS.map((report) => (
                <tr key={report.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-semibold">{report.student}</td>
                  <td className="px-6 py-4">
                    <div>{report.class}</div>
                    <div className="text-xs text-muted-foreground">{report.section}</div>
                  </td>
                  <td className="px-6 py-4 text-center font-medium">{report.avgScore}%</td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full font-bold">
                      {report.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-medium">{report.position}</td>
                  <td className="px-6 py-4 text-center">{report.attendance}%</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setSelectedReport(report)}
                        className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors border border-primary/20"
                        title="View Report Card"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button 
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors border border-border"
                        title="Download PDF"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Card Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 py-10 overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-sm shadow-2xl relative my-auto animate-in zoom-in-95 duration-200 text-black">
            {/* Modal actions */}
            <div className="absolute top-4 right-4 flex gap-2 no-print">
              <button className="p-2 bg-muted hover:bg-muted/80 rounded-lg text-foreground border border-border">
                <Download className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setSelectedReport(null)} 
                className="p-2 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white rounded-lg transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* A4 Report Card Design */}
            <div className="p-10 border-8 border-double border-primary/20 m-2">
              
              {/* Header */}
              <div className="text-center border-b-2 border-primary pb-6 mb-6">
                <h1 className="text-4xl font-display font-black text-primary uppercase tracking-wider">Heritage International School</h1>
                <p className="text-sm mt-2 font-medium">123 Education Way, Victoria Island, Lagos</p>
                <p className="text-sm">Tel: 0800 HERITAGE | Email: info@heritage.edu.ng</p>
                <h2 className="text-2xl font-bold mt-6 underline decoration-2 underline-offset-4">TERMLY ACADEMIC REPORT</h2>
              </div>

              {/* Student Info */}
              <div className="flex gap-6 mb-8">
                <div className="w-32 h-32 border-4 border-muted rounded-lg bg-muted flex items-center justify-center shrink-0 overflow-hidden">
                  {/* Avatar placeholder */}
                  <span className="text-4xl text-muted-foreground font-bold">{selectedReport.student.charAt(0)}</span>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Student Name</span> <span className="font-bold text-lg">{selectedReport.student}</span></div>
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Admission No.</span> <span className="font-medium">HIS/2022/045</span></div>
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Class</span> <span className="font-medium">{selectedReport.class}</span></div>
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Term & Session</span> <span className="font-medium">First Term, 2023/2024</span></div>
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Position in Class</span> <span className="font-bold">{selectedReport.position} <span className="font-normal text-muted-foreground">out of 40</span></span></div>
                  <div className="border-b border-muted pb-1"><span className="font-bold text-muted-foreground uppercase text-xs block">Overall Average</span> <span className="font-bold">{selectedReport.avgScore}%</span></div>
                </div>
              </div>

              {/* Grades Table */}
              <table className="w-full text-sm border-collapse border border-border mb-8">
                <thead>
                  <tr className="bg-primary/5 text-primary">
                    <th className="border border-border p-2 text-left w-1/3">SUBJECTS</th>
                    <th className="border border-border p-2 text-center w-12">CA (30)</th>
                    <th className="border border-border p-2 text-center w-12">EXAM (70)</th>
                    <th className="border border-border p-2 text-center w-16">TOTAL (100)</th>
                    <th className="border border-border p-2 text-center w-16">GRADE</th>
                    <th className="border border-border p-2 text-left">REMARK</th>
                  </tr>
                </thead>
                <tbody>
                  {["Mathematics", "English Language", "Basic Science", "Civic Education", "Computer Studies", "French"].map((sub, i) => {
                    const ca = Math.floor(Math.random() * 15) + 15;
                    const exam = Math.floor(Math.random() * 30) + 35;
                    const total = ca + exam;
                    const grade = total >= 75 ? 'A' : total >= 65 ? 'B' : total >= 50 ? 'C' : 'D';
                    const remark = grade === 'A' ? 'Excellent' : grade === 'B' ? 'Very Good' : grade === 'C' ? 'Good' : 'Fair';
                    return (
                      <tr key={sub} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="border border-border p-2 font-medium">{sub}</td>
                        <td className="border border-border p-2 text-center">{ca}</td>
                        <td className="border border-border p-2 text-center">{exam}</td>
                        <td className="border border-border p-2 text-center font-bold">{total}</td>
                        <td className="border border-border p-2 text-center font-bold">{grade}</td>
                        <td className="border border-border p-2 text-left text-xs">{remark}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Footer Sections */}
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                  <h4 className="font-bold border-b border-border pb-1 mb-2 uppercase text-xs text-muted-foreground">Attendance & Traits</h4>
                  <div className="flex justify-between py-1 border-b border-dashed border-border"><span className="font-medium">Days Present</span> <span>{selectedReport.attendance} / 100 Days</span></div>
                  <div className="flex justify-between py-1 border-b border-dashed border-border"><span className="font-medium">Punctuality</span> <span>Excellent</span></div>
                  <div className="flex justify-between py-1 border-b border-dashed border-border"><span className="font-medium">Neatness</span> <span>Very Good</span></div>
                  <div className="flex justify-between py-1 border-b border-dashed border-border"><span className="font-medium">Politeness</span> <span>Excellent</span></div>
                </div>
                
                <div>
                  <h4 className="font-bold border-b border-border pb-1 mb-2 uppercase text-xs text-muted-foreground">WAEC Grading Key</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="font-bold">A1</span>: 75 - 100 (Excellent)</div>
                    <div><span className="font-bold">B2</span>: 70 - 74 (Very Good)</div>
                    <div><span className="font-bold">B3</span>: 65 - 69 (Good)</div>
                    <div><span className="font-bold">C4</span>: 60 - 64 (Credit)</div>
                    <div><span className="font-bold">C5</span>: 55 - 59 (Credit)</div>
                    <div><span className="font-bold">C6</span>: 50 - 54 (Credit)</div>
                    <div><span className="font-bold">D7</span>: 45 - 49 (Pass)</div>
                    <div><span className="font-bold">F9</span>: 0 - 39 (Fail)</div>
                  </div>
                </div>
              </div>

              {/* Signatures */}
              <div className="mt-12 space-y-6">
                <div>
                  <h4 className="font-bold text-xs uppercase text-muted-foreground mb-1">Class Teacher's Comment</h4>
                  <div className="p-3 border border-border bg-slate-50 italic rounded">{selectedReport.remark}</div>
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase text-muted-foreground mb-1">Principal's Comment</h4>
                  <div className="p-3 border border-border bg-slate-50 italic rounded">A satisfactory performance. More effort is needed in the next term to maintain this standard.</div>
                </div>
                
                <div className="flex justify-between pt-12 mt-8 border-t border-border">
                  <div className="text-center w-48">
                    <div className="border-b border-black mb-2 h-8 flex items-end justify-center">
                      <span className="font-custom italic text-lg text-primary/60">S. Adewale</span>
                    </div>
                    <span className="text-xs font-bold uppercase">Form Teacher</span>
                  </div>
                  <div className="text-center w-48">
                    <div className="border-b border-black mb-2 h-8 flex items-end justify-center">
                      {/* Fake signature stamp */}
                      <div className="w-16 h-16 rounded-full border-2 border-red-500/30 flex items-center justify-center -mb-8 rotate-12 absolute opacity-40">
                        <span className="text-[8px] font-bold text-red-500 uppercase tracking-tighter text-center">Heritage<br/>School<br/>Official</span>
                      </div>
                      <span className="font-custom italic text-xl text-primary">Dr. J. Doe</span>
                    </div>
                    <span className="text-xs font-bold uppercase">Principal</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
