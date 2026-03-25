import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, Users, UserCog, GraduationCap, School, 
  BookOpen, Calendar, Clock, BookCheck, FileText, Medal, 
  CreditCard, PieChart, Bell, MessageSquare, MonitorPlay, 
  BookMarked, Building, Bus, HeartPulse, MapPin, ShieldCheck, 
  History, Menu, X, ChevronDown, BellRing
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AppLayoutProps {
  children: ReactNode;
}

const navGroups = [
  {
    title: "Overview",
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard }]
  },
  {
    title: "Academic",
    items: [
      { title: "Students", href: "/students", icon: Users },
      { title: "Staff", href: "/staff", icon: UserCog },
      { title: "Admissions", href: "/admissions", icon: GraduationCap },
      { title: "Classes", href: "/classes", icon: School },
      { title: "Subjects", href: "/subjects", icon: BookOpen },
      { title: "Timetable", href: "/timetable", icon: Calendar },
    ]
  },
  {
    title: "Attendance",
    items: [
      { title: "Student Attendance", href: "/attendance/students", icon: BookCheck },
      { title: "Staff Attendance", href: "/attendance/staff", icon: Clock },
    ]
  },
  {
    title: "Performance",
    items: [
      { title: "Gradebook", href: "/grades", icon: Medal },
      { title: "Report Cards", href: "/report-cards", icon: FileText },
      { title: "Examinations", href: "/exams", icon: FileText },
    ]
  },
  {
    title: "Finance",
    items: [
      { title: "Fee Management", href: "/fees", icon: CreditCard },
      { title: "Fee Reports", href: "/reports/fees", icon: PieChart },
    ]
  },
  {
    title: "Communication",
    items: [
      { title: "Announcements", href: "/announcements", icon: Bell },
      { title: "Messages", href: "/messages", icon: MessageSquare },
    ]
  },
  {
    title: "Learning",
    items: [
      { title: "LMS Courses", href: "/lms/courses", icon: MonitorPlay },
      { title: "Assignments", href: "/lms/assignments", icon: BookMarked },
    ]
  },
  {
    title: "Facilities",
    items: [
      { title: "Library", href: "/library", icon: BookOpen },
      { title: "Hostel", href: "/hostel", icon: Building },
      { title: "Transport", href: "/transport", icon: Bus },
    ]
  },
  {
    title: "Administration",
    items: [
      { title: "Health Records", href: "/health", icon: HeartPulse },
      { title: "Branches", href: "/branches", icon: MapPin },
      { title: "Roles & Permissions", href: "/roles", icon: ShieldCheck },
      { title: "Audit Logs", href: "/audit-logs", icon: History },
    ]
  }
];

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2">
          <School className="h-6 w-6 text-secondary" />
          <span className="font-display font-bold text-xl">EduCore</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 ease-in-out md:static md:translate-x-0 flex flex-col h-screen",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 hidden md:flex items-center gap-3 border-b border-border">
          <div className="bg-primary/10 p-2 rounded-xl">
            <School className="h-6 w-6 text-primary" />
          </div>
          <span className="font-display font-bold text-2xl text-primary">EduCore</span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                {group.title}
              </h4>
              <nav className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.startsWith(item.href);
                  return (
                    <Link key={item.href} href={item.href}>
                      <span className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors group cursor-pointer",
                        isActive 
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                          : "text-foreground hover:bg-muted"
                      )}>
                        <item.icon className={cn("h-5 w-5", isActive ? "text-secondary" : "text-muted-foreground group-hover:text-primary")} />
                        {item.title}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0 z-10">
          <div className="hidden md:flex items-center gap-4">
            <h1 className="font-display font-semibold text-lg">Heritage International School</h1>
            <div className="h-6 w-px bg-border"></div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground">
              <span>Victoria Island Branch</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground">
              <span>2024/2025 - First Term</span>
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
              <BellRing className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-card"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-none">Admin User</p>
                <p className="text-xs text-muted-foreground">Super Admin</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
                AU
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {children}
        </div>
      </main>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
