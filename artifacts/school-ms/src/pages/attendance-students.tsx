import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MOCK_STUDENTS = [
  "Adaeze Okonkwo", "Emeka Nwosu", "Fatima Abdullahi", "Chidinma Eze", "Oluwaseun Adebayo"
];

export default function StudentAttendance() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({ title: "Attendance Recorded", description: "Successfully saved for 5 students." });
  };

  return (
    <AppLayout>
      <PageHeader 
        title="Mark Student Attendance" 
        description="Daily register for class attendance."
        action={
          <button onClick={handleSave} className="bg-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:bg-primary/90 transition-all">
            Submit Register
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl shadow-sm">
          <div className="p-4 border-b border-border flex gap-4 bg-muted/30">
            <input type="date" defaultValue="2024-10-15" className="px-3 py-2 border border-border rounded-lg text-sm bg-background" />
            <select className="px-3 py-2 border border-border rounded-lg text-sm bg-background">
              <option>JSS 2A</option>
            </select>
          </div>
          
          <div className="divide-y divide-border">
            {MOCK_STUDENTS.map((name, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">{name[0]}</div>
                  <span className="font-medium">{name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-secondary/10 transition-colors">
                    <input type="radio" name={`att-${i}`} defaultChecked className="text-secondary focus:ring-secondary accent-secondary" />
                    <span className="text-sm font-medium text-secondary flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> Present</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-destructive/10 transition-colors">
                    <input type="radio" name={`att-${i}`} className="text-destructive focus:ring-destructive accent-destructive" />
                    <span className="text-sm font-medium text-destructive flex items-center gap-1"><XCircle className="w-4 h-4"/> Absent</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer px-3 py-1.5 rounded-lg hover:bg-orange-500/10 transition-colors">
                    <input type="radio" name={`att-${i}`} className="text-orange-500 focus:ring-orange-500 accent-orange-500" />
                    <span className="text-sm font-medium text-orange-600 flex items-center gap-1"><Clock className="w-4 h-4"/> Late</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 text-center">
             <h3 className="font-bold mb-4 text-lg">Today's Summary</h3>
             <div className="relative w-40 h-40 mx-auto rounded-full border-8 border-muted flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-secondary" style={{clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 80%)"}}></div>
                <div>
                  <span className="text-3xl font-bold font-display text-primary">80%</span>
                  <p className="text-xs text-muted-foreground">Present</p>
                </div>
             </div>
             <div className="mt-6 flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-secondary"></div> 4 Present</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-destructive"></div> 1 Absent</div>
             </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
