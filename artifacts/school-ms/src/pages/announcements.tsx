import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Filter, Edit, Trash, X, Megaphone, MapPin, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_ANNOUNCEMENTS = [
  { id: 1, title: "First Term Examination Schedule", content: "The first term examinations will commence on the 12th of December. Timetables have been distributed to all classes.", audience: "Students", priority: "High", branch: "All Branches", postedBy: "Principal", date: "24 Oct 2024", expiry: "12 Dec 2024" },
  { id: 2, title: "Outstanding Fee Payment Reminder", content: "Parents are reminded to clear all outstanding fees before the commencement of the termly examinations. Defaulters will not be allowed into the exam hall.", audience: "Parents", priority: "High", branch: "All Branches", postedBy: "Bursary", date: "20 Oct 2024", expiry: "30 Nov 2024" },
  { id: 3, title: "Annual Inter-House Sports Day", content: "Join us for our annual inter-house sports competition at the main stadium. All houses have begun practice.", audience: "All", priority: "Medium", branch: "Victoria Island", postedBy: "Sports Director", date: "18 Oct 2024", expiry: "15 Nov 2024" },
  { id: 4, title: "Mandatory Staff Training", content: "There will be a mandatory training on the new LMS system for all teaching staff this Friday.", audience: "Staff", priority: "Medium", branch: "All Branches", postedBy: "HR Dept", date: "15 Oct 2024", expiry: "25 Oct 2024" },
  { id: 5, title: "New Library Books Arrival", content: "Over 500 new titles have been added to the library collection. Students can start borrowing from Monday.", audience: "Students", priority: "Low", branch: "Lekki", postedBy: "Librarian", date: "10 Oct 2024", expiry: "30 Oct 2024" },
  { id: 6, title: "PTA Meeting Next Week", content: "The termly Parent-Teacher Association meeting holds next week Saturday. Attendance is compulsory.", audience: "Parents", priority: "High", branch: "Abuja", postedBy: "Admin", date: "05 Oct 2024", expiry: "15 Oct 2024" },
];

export default function Announcements() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Announcement published successfully.",
    });
    setIsModalOpen(false);
  };

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case "High": return "bg-destructive text-white";
      case "Medium": return "bg-amber-500 text-white";
      case "Low": return "bg-blue-500 text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const filteredAnnouncements = MOCK_ANNOUNCEMENTS.filter(a => {
    if (activeFilter === "High Priority" && a.priority !== "High") return false;
    if (activeFilter !== "All" && activeFilter !== "High Priority" && a.audience !== activeFilter && a.audience !== "All") return false;
    return a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.content.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader 
        title="Announcements" 
        description="Broadcast important information to students, staff, and parents."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Create Announcement
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total", value: "24" },
          { label: "Active", value: "18" },
          { label: "Expired", value: "6" },
          { label: "High Priority", value: "5" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex gap-2 overflow-x-auto whitespace-nowrap custom-scrollbar w-full md:w-auto pb-2 md:pb-0">
          {["All", "Students", "Staff", "Parents", "High Priority"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                activeFilter === filter 
                  ? "bg-primary text-primary-foreground border-primary shadow-sm" 
                  : "bg-card text-muted-foreground hover:bg-muted border-border"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search announcements..." 
            className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnnouncements.map((item) => (
          <div key={item.id} className="bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden group">
            <div className={cn("absolute top-0 left-0 w-1 h-full", 
              item.priority === "High" ? "bg-destructive" : 
              item.priority === "Medium" ? "bg-amber-500" : "bg-blue-500"
            )} />
            
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-3">
                <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider", getPriorityBadge(item.priority))}>
                  {item.priority}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1 text-muted-foreground hover:text-primary rounded"><Edit className="h-4 w-4" /></button>
                  <button className="p-1 text-muted-foreground hover:text-destructive rounded"><Trash className="h-4 w-4" /></button>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-2 leading-tight line-clamp-2" title={item.title}>
                {item.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {item.content}
              </p>
              
              <div className="mt-auto pt-4 border-t border-border/50 grid grid-cols-2 gap-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Megaphone className="h-3.5 w-3.5" /> <span>{item.audience}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> <span className="truncate">{item.branch}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-600">
                  <Clock className="h-3.5 w-3.5" /> <span>Exp: {item.expiry}</span>
                </div>
              </div>
            </div>
            <div className="px-5 py-2.5 bg-muted/30 border-t border-border flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Posted by</span>
              <span className="font-medium">{item.postedBy}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Create Announcement</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input required type="text" placeholder="e.g. End of Term Arrangements" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <textarea required rows={4} placeholder="Type announcement details here..." className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Target Audience</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>All</option>
                    <option>Students</option>
                    <option>Staff</option>
                    <option>Parents</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>All Branches</option>
                    <option>Victoria Island</option>
                    <option>Lekki</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Expiry Date</label>
                  <input required type="date" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Publish Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
