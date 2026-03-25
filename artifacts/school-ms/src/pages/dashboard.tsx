import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Users, GraduationCap, CreditCard, UserCheck, BookOpen, MapPin, FileText, Activity } from "lucide-react";
import { formatNaira } from "@/lib/utils";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';

// Mock Data
const stats = {
  totalStudents: 1245,
  totalStaff: 142,
  feeCollectionRate: 85,
  attendanceToday: 96,
  activeBranches: 4,
  upcomingExams: 12,
  libraryBooks: 4520,
  newAdmissions: 84
};

const monthlyAttendance = [
  { name: 'Sep', value: 92 },
  { name: 'Oct', value: 95 },
  { name: 'Nov', value: 94 },
  { name: 'Dec', value: 89 },
  { name: 'Jan', value: 96 },
  { name: 'Feb', value: 97 },
];

const feeTrend = [
  { name: 'Week 1', expected: 5000000, collected: 1500000 },
  { name: 'Week 2', expected: 5000000, collected: 2800000 },
  { name: 'Week 3', expected: 5000000, collected: 3900000 },
  { name: 'Week 4', expected: 5000000, collected: 4250000 },
];

const enrollmentBySection = [
  { name: 'Nursery', value: 250 },
  { name: 'Primary', value: 450 },
  { name: 'JSS', value: 300 },
  { name: 'SSS', value: 245 },
];
const COLORS = ['#0f2d5c', '#16a34a', '#eab308', '#3b82f6'];

const recentActivities = [
  { id: 1, action: "New Admission Approved", user: "Admin", time: "10 mins ago" },
  { id: 2, action: "Term Fee Payment (₦150,000)", user: "Parent - Mr. Okonkwo", time: "1 hour ago" },
  { id: 3, action: "First Term Results Published", user: "Principal", time: "3 hours ago" },
  { id: 4, action: "Staff Meeting Scheduled", user: "HR Dept", time: "5 hours ago" },
];

export default function Dashboard() {
  return (
    <AppLayout>
      <PageHeader 
        title="Dashboard" 
        description="Overview of your school's performance and operations." 
      />

      {/* Top 4 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Students", value: stats.totalStudents, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Total Staff", value: stats.totalStaff, icon: GraduationCap, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Fee Collection", value: `${stats.feeCollectionRate}%`, icon: CreditCard, color: "text-secondary", bg: "bg-secondary/10" },
          { label: "Today's Attendance", value: `${stats.attendanceToday}%`, icon: UserCheck, color: "text-orange-500", bg: "bg-orange-500/10" },
        ].map((stat, i) => (
          <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-3xl font-display font-bold text-foreground mt-1">{stat.value}</h3>
              </div>
              <div className={`p-4 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="text-lg font-bold mb-4">Fee Collection Trend (₦)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={feeTrend} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} tickFormatter={(value) => `₦${value/1000000}M`} />
                  <Tooltip formatter={(value) => formatNaira(value as number)} />
                  <Area type="monotone" dataKey="collected" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorCollected)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <h3 className="text-lg font-bold mb-4">Enrollment by Section</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={enrollmentBySection}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {enrollmentBySection.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <h3 className="text-lg font-bold mb-4">Monthly Attendance</h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyAttendance}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: '#f3f4f6'}} />
                    <Bar dataKey="value" fill="#0f2d5c" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Secondary Stats */}
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border font-bold">Quick Overview</div>
            <div className="divide-y divide-border">
              {[
                { label: "Active Branches", value: stats.activeBranches, icon: MapPin },
                { label: "Upcoming Exams", value: stats.upcomingExams, icon: FileText },
                { label: "Library Books", value: stats.libraryBooks, icon: BookOpen },
                { label: "New Admissions", value: stats.newAdmissions, icon: Users },
              ].map((item, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="bg-muted p-2 rounded-lg"><item.icon className="h-4 w-4 text-primary" /></div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <span className="font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-card rounded-2xl border border-border shadow-sm">
            <div className="p-4 border-b border-border font-bold flex justify-between items-center">
              <span>Recent Activity</span>
              <button className="text-xs text-secondary font-medium hover:underline">View All</button>
            </div>
            <div className="p-4 space-y-4">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex gap-3">
                  <div className="mt-1 bg-primary/10 p-1.5 rounded-full h-fit">
                    <Activity className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-tight">{act.action}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span>{act.user}</span>
                      <span>•</span>
                      <span>{act.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
