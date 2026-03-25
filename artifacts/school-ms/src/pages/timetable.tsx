import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const PERIODS = [
  { time: "08:00 - 08:40", name: "1st Period" },
  { time: "08:40 - 09:20", name: "2nd Period" },
  { time: "09:20 - 10:00", name: "3rd Period" },
  { time: "10:00 - 10:30", name: "BREAK", isBreak: true },
  { time: "10:30 - 11:10", name: "4th Period" },
  { time: "11:10 - 11:50", name: "5th Period" },
  { time: "11:50 - 12:30", name: "6th Period" },
  { time: "12:30 - 13:00", name: "LONG BREAK", isBreak: true },
  { time: "13:00 - 13:40", name: "7th Period" },
  { time: "13:40 - 14:20", name: "8th Period" },
];

const mockSubject = (day: string, period: number) => {
  if (day === "Monday" && period === 0) return { sub: "Mathematics", teacher: "Mr. Eze" };
  if (day === "Tuesday" && period === 1) return { sub: "English", teacher: "Mrs. Obi" };
  if (day === "Wednesday" && period === 4) return { sub: "Basic Science", teacher: "Dr. Kalu" };
  return { sub: "Free Period", teacher: "-" };
};

export default function Timetable() {
  return (
    <AppLayout>
      <PageHeader 
        title="Class Timetable" 
        description="View and manage weekly schedules."
      />

      <div className="bg-card border border-border p-4 rounded-xl flex gap-4 items-center mb-6 shadow-sm">
        <label className="font-medium">Select Class:</label>
        <select className="bg-background border border-border rounded-lg px-4 py-2 text-sm outline-none focus:border-primary">
          <option>JSS 2A</option>
          <option>JSS 2B</option>
          <option>SSS 1 Science</option>
        </select>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium ml-auto">Edit Timetable</button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-center min-w-[800px]">
          <thead className="bg-primary text-primary-foreground font-medium">
            <tr>
              <th className="px-4 py-4 border-r border-primary/20 w-32">Time / Day</th>
              {DAYS.map(day => <th key={day} className="px-4 py-4 border-r border-primary/20">{day}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PERIODS.map((period, pIndex) => (
              <tr key={pIndex} className={period.isBreak ? "bg-muted/50" : "hover:bg-muted/10 transition-colors"}>
                <td className="px-4 py-3 border-r border-border font-medium bg-muted/20">
                  <div className="text-xs text-muted-foreground">{period.name}</div>
                  <div>{period.time}</div>
                </td>
                {period.isBreak ? (
                  <td colSpan={5} className="px-4 py-3 text-muted-foreground font-bold tracking-widest">
                    {period.name}
                  </td>
                ) : (
                  DAYS.map(day => {
                    const data = mockSubject(day, pIndex);
                    const isFree = data.sub === "Free Period";
                    return (
                      <td key={day} className={`px-4 py-3 border-r border-border ${isFree ? 'text-muted-foreground/50' : ''}`}>
                        {!isFree && (
                          <div className="bg-primary/5 border border-primary/10 rounded p-2 h-full flex flex-col justify-center">
                            <div className="font-bold text-primary">{data.sub}</div>
                            <div className="text-xs text-muted-foreground mt-1">{data.teacher}</div>
                          </div>
                        )}
                        {isFree && "Free"}
                      </td>
                    )
                  })
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
