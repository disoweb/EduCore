import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, X, Users, BookOpen, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const MOCK_CLASSES = [
  { id: 1, name: "SSS 1A", section: "SSS", branch: "Victoria Island", teacher: "Mr. Ifeanyi Okonkwo", students: 38, capacity: 40, room: "Block A, Room 101", subjects: ["Mathematics", "English", "Physics", "Chemistry", "Biology"] },
  { id: 2, name: "SSS 1B", section: "SSS", branch: "Victoria Island", teacher: "Mrs. Blessing Okoro", students: 40, capacity: 40, room: "Block A, Room 102", subjects: ["Mathematics", "English", "Economics", "Government", "Literature"] },
  { id: 3, name: "JSS 2A", section: "JSS", branch: "Lekki", teacher: "Mr. Segun Adewale", students: 32, capacity: 35, room: "Block B, Room 205", subjects: ["Mathematics", "English", "Basic Science", "Basic Tech"] },
  { id: 4, name: "Primary 4", section: "Primary", branch: "Ikeja", teacher: "Mrs. Grace Osei", students: 25, capacity: 30, room: "Junior Block, Room 4", subjects: ["Numeracy", "Literacy", "Basic Science"] },
  { id: 5, name: "Nursery 2", section: "Nursery", branch: "Abuja", teacher: "Ms. Chidinma Eze", students: 18, capacity: 20, room: "EYFS Block, Room 2", subjects: ["Phonics", "Numeracy", "Creative Arts"] },
  { id: 6, name: "SSS 3 Science", section: "SSS", branch: "Victoria Island", teacher: "Dr. Emmanuel Nwachukwu", students: 35, capacity: 35, room: "Science Block, Room 301", subjects: ["Mathematics", "Further Math", "Physics", "Chemistry"] },
];

export default function Classes() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Success",
      description: "Class created successfully.",
    });
    setIsModalOpen(false);
  };

  const getCapacityColor = (current: number, max: number) => {
    const ratio = current / max;
    if (ratio >= 1) return "bg-destructive";
    if (ratio >= 0.8) return "bg-amber-500";
    return "bg-secondary";
  };

  const filteredClasses = MOCK_CLASSES.filter(c => {
    if (activeTab !== "All" && c.section !== activeTab) return false;
    return c.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <AppLayout>
      <PageHeader 
        title="Classes & Sections" 
        description="Manage school classes, assign class teachers, and monitor capacity."
        action={
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" /> Add Class
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Classes", value: "48" },
          { label: "Nursery", value: "8" },
          { label: "Primary", value: "18" },
          { label: "JSS", value: "12" },
          { label: "SSS", value: "10" },
        ].map((s, i) => (
          <div key={i} className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex gap-4 border-b border-border overflow-x-auto whitespace-nowrap custom-scrollbar w-full md:w-auto">
          {["All", "Nursery", "Primary", "JSS", "SSS"].map((tab) => (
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
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search classes..." 
            className="w-full pl-9 pr-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClasses.map((c) => (
          <div key={c.id} className="bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
            <div className="p-5 border-b border-border">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{c.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3" />
                    {c.branch}
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {c.section}
                </span>
              </div>
              
              <div className="flex items-center gap-2 mt-4 text-sm">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <Users className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Class Teacher</p>
                  <p className="font-medium">{c.teacher}</p>
                </div>
              </div>
            </div>
            
            <div className="p-5 bg-muted/20 flex-1 flex flex-col">
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-muted-foreground">Capacity</span>
                  <span className="font-medium">{c.students} / {c.capacity} Students</span>
                </div>
                <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full", getCapacityColor(c.students, c.capacity))}
                    style={{ width: `${(c.students / c.capacity) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Room: {c.room}</span>
              </div>
              
              <div className="mt-auto">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <BookOpen className="h-4 w-4" />
                  <span>Subjects</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.subjects.slice(0, 3).map(sub => (
                    <span key={sub} className="px-2 py-0.5 bg-background border border-border rounded text-xs">
                      {sub}
                    </span>
                  ))}
                  {c.subjects.length > 3 && (
                    <span className="px-2 py-0.5 bg-background border border-border rounded text-xs text-muted-foreground">
                      +{c.subjects.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Class Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-xl overflow-hidden zoom-in-95 duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h3 className="text-xl font-bold">Add New Class</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddClass} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Class Name</label>
                <input required type="text" placeholder="e.g. SSS 1A" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Section</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="">Select Section</option>
                    <option>Nursery</option>
                    <option>Primary</option>
                    <option>JSS</option>
                    <option>SSS</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Branch</label>
                  <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Victoria Island</option>
                    <option>Lekki</option>
                    <option>Abuja</option>
                    <option>Ikeja</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Class Teacher</label>
                <select required className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                  <option value="">Select Teacher</option>
                  <option>Mr. Ifeanyi Okonkwo</option>
                  <option>Mrs. Blessing Okoro</option>
                  <option>Mr. Segun Adewale</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Capacity</label>
                  <input required type="number" defaultValue={40} className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Room Assignment</label>
                  <input required type="text" placeholder="e.g. Block A, Room 101" className="w-full px-3 py-2 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-border">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-border font-medium hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Create Class</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
