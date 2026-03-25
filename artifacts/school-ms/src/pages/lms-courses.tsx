import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, BookOpen, Users, PlayCircle, MoreVertical, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_COURSES = [
  { id: 1, title: "Algebra Fundamentals", subject: "Mathematics", class: "SSS 1", teacher: "Mr. Ifeanyi Okonkwo", progress: 60, modules: 12, completedModules: 7, enrolled: 120, status: "Active", color: "bg-blue-500" },
  { id: 2, title: "English Grammar & Syntax", subject: "English", class: "JSS 2", teacher: "Mrs. Blessing Okoro", progress: 100, modules: 8, completedModules: 8, enrolled: 85, status: "Completed", color: "bg-emerald-500" },
  { id: 3, title: "Introduction to Physics", subject: "Physics", class: "SSS 1", teacher: "Mr. Ifeanyi Okonkwo", progress: 25, modules: 10, completedModules: 2, enrolled: 45, status: "Active", color: "bg-purple-500" },
  { id: 4, title: "Basic Science Explorer", subject: "Science", class: "JSS 1", teacher: "Mr. Segun Adewale", progress: 0, modules: 15, completedModules: 0, enrolled: 92, status: "Draft", color: "bg-amber-500" },
  { id: 5, title: "Organic Chemistry Basics", subject: "Chemistry", class: "SSS 2", teacher: "Mrs. Blessing Okoro", progress: 80, modules: 5, completedModules: 4, enrolled: 38, status: "Active", color: "bg-rose-500" },
  { id: 6, title: "African History", subject: "Civic Ed.", class: "Primary 4", teacher: "Mrs. Grace Osei", progress: 45, modules: 8, completedModules: 3, enrolled: 60, status: "Active", color: "bg-indigo-500" },
];

export default function LmsCourses() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Success", description: "Course created successfully." });
    setIsModalOpen(false);
  };

  return (
    <AppLayout>
      <PageHeader 
        title="LMS Courses" 
        description="Manage online learning materials, modules, and course enrollments."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md"
          >
            <Plus className="h-4 w-4" /> Create Course
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Courses", value: "18" },
          { label: "Active", value: "12" },
          { label: "Completed", value: "4" },
          { label: "Drafts", value: "2" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="relative w-full md:w-96 mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search courses..." 
          className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_COURSES.filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase())).map((course) => (
          <div key={course.id} className="bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group">
            <div className={cn("h-3 w-full", course.color)}></div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2.5 py-1 bg-muted rounded-md text-xs font-medium text-muted-foreground">
                  {course.class}
                </span>
                <span className={cn(
                  "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide",
                  course.status === "Active" ? "bg-secondary/10 text-secondary" : 
                  course.status === "Completed" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  {course.status}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-1 leading-tight group-hover:text-primary transition-colors">
                {course.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">{course.subject}</p>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                  {course.teacher.charAt(4)}
                </div>
                <span className="text-sm font-medium">{course.teacher}</span>
              </div>
              
              <div className="mt-auto space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span>Progress ({course.completedModules}/{course.modules} modules)</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", course.color)}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{course.enrolled} Enrolled</span>
                  </div>
                  <button className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Manage <PlayCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Course Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Create New Course</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddCourse} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Course Title</label>
                <input required type="text" placeholder="e.g. Introduction to Calculus" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Subject</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Mathematics</option>
                    <option>English Language</option>
                    <option>Basic Science</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Target Class</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>SSS 1</option>
                    <option>JSS 2</option>
                    <option>Primary 4</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Assigned Teacher</label>
                <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                  <option>Mr. Ifeanyi Okonkwo</option>
                  <option>Mrs. Blessing Okoro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Course Description</label>
                <textarea rows={3} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"></textarea>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Create Course</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
