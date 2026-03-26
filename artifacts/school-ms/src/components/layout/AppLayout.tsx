import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, Users, UserCog, GraduationCap, School,
  BookOpen, Calendar, Clock, BookCheck, FileText, Medal,
  CreditCard, PieChart, Bell, MessageSquare, MonitorPlay,
  BookMarked, Building, Bus, HeartPulse, MapPin, ShieldCheck,
  History, X, ChevronDown, BellRing, MoreHorizontal,
  ChevronRight, Home, Menu
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AppLayoutProps {
  children: ReactNode;
}

const navGroups = [
  {
    title: "Overview",
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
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
    ],
  },
  {
    title: "Attendance",
    items: [
      { title: "Student Attendance", href: "/attendance/students", icon: BookCheck },
      { title: "Staff Attendance", href: "/attendance/staff", icon: Clock },
    ],
  },
  {
    title: "Performance",
    items: [
      { title: "Gradebook", href: "/grades", icon: Medal },
      { title: "Report Cards", href: "/report-cards", icon: FileText },
      { title: "Examinations", href: "/exams", icon: FileText },
    ],
  },
  {
    title: "Finance",
    items: [
      { title: "Fee Management", href: "/fees", icon: CreditCard },
      { title: "Fee Reports", href: "/reports/fees", icon: PieChart },
    ],
  },
  {
    title: "Communication",
    items: [
      { title: "Announcements", href: "/announcements", icon: Bell },
      { title: "Messages", href: "/messages", icon: MessageSquare },
    ],
  },
  {
    title: "Learning",
    items: [
      { title: "LMS Courses", href: "/lms/courses", icon: MonitorPlay },
      { title: "Assignments", href: "/lms/assignments", icon: BookMarked },
    ],
  },
  {
    title: "Facilities",
    items: [
      { title: "Library", href: "/library", icon: BookOpen },
      { title: "Hostel", href: "/hostel", icon: Building },
      { title: "Transport", href: "/transport", icon: Bus },
    ],
  },
  {
    title: "Administration",
    items: [
      { title: "Health Records", href: "/health", icon: HeartPulse },
      { title: "Branches", href: "/branches", icon: MapPin },
      { title: "Roles & Permissions", href: "/roles", icon: ShieldCheck },
      { title: "Audit Logs", href: "/audit-logs", icon: History },
    ],
  },
];

// Bottom nav items for mobile (5 key items)
const bottomNavItems = [
  { title: "Home", href: "/dashboard", icon: Home },
  { title: "Students", href: "/students", icon: Users },
  { title: "Fees", href: "/fees", icon: CreditCard },
  { title: "Messages", href: "/messages", icon: MessageSquare },
];

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPage = navGroups
    .flatMap((g) => g.items)
    .find((item) => location === item.href || location.startsWith(item.href + "/"));

  return (
    <div className="min-h-screen bg-background flex md:flex-row overflow-hidden">

      {/* ── DESKTOP SIDEBAR ── */}
      <aside className="hidden md:flex flex-col w-64 h-screen shrink-0 bg-card border-r border-border sticky top-0">
        {/* Logo */}
        <div className="p-5 flex items-center gap-3 border-b border-border">
          <div className="bg-primary/10 p-2 rounded-xl">
            <School className="h-6 w-6 text-primary" />
          </div>
          <div>
            <span className="font-display font-bold text-xl text-primary block leading-none">EduCore</span>
            <span className="text-xs text-muted-foreground">School Management</span>
          </div>
        </div>
        {/* Nav */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5 custom-scrollbar">
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="px-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">
                {group.title}
              </h4>
              <nav className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = location === item.href || location.startsWith(item.href + "/");
                  return (
                    <Link key={item.href} href={item.href}>
                      <span className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer group",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground"
                      )}>
                        <item.icon className={cn(
                          "h-4 w-4 shrink-0",
                          isActive ? "text-secondary" : "text-muted-foreground group-hover:text-primary"
                        )} />
                        <span className="truncate">{item.title}</span>
                        {isActive && <ChevronRight className="h-3.5 w-3.5 ml-auto opacity-60" />}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
        {/* User card */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20 shrink-0">
              AU
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate leading-none">Admin User</p>
              <p className="text-xs text-muted-foreground mt-0.5">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col min-h-screen min-w-0">

        {/* ── DESKTOP TOPBAR ── */}
        <header className="hidden md:flex h-14 bg-card border-b border-border items-center justify-between px-6 shrink-0 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-display font-semibold text-sm text-foreground leading-none">Heritage International School</span>
              <span className="text-xs text-muted-foreground mt-0.5">{currentPage?.title ?? "Dashboard"}</span>
            </div>
            <div className="h-8 w-px bg-border mx-1" />
            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-lg hover:bg-muted transition-colors">
              Victoria Island
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-lg hover:bg-muted transition-colors">
              2024/2025 · First Term
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors">
              <BellRing className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-card" />
            </button>
          </div>
        </header>

        {/* ── MOBILE TOPBAR ── */}
        <header className="md:hidden flex h-14 bg-primary items-center justify-between px-3 shrink-0 sticky top-0 z-20">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5">
              <div className="bg-white/10 p-1 rounded-lg">
                <School className="h-4 w-4 text-secondary" />
              </div>
              <div>
                <span className="font-display font-bold text-sm text-white leading-none block">EduCore</span>
                <span className="text-[10px] text-white/60 leading-none">{currentPage?.title ?? "Dashboard"}</span>
              </div>
            </div>
          </div>
          {/* Right: Bell + Avatar */}
          <div className="flex items-center gap-1">
            <button className="relative p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
              <BellRing className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-primary" />
            </button>
            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm border border-white/20">
              AU
            </div>
          </div>
        </header>

        {/* ── PAGE CONTENT ── */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 md:pb-6 custom-scrollbar">
          {children}
        </div>
      </main>

      {/* ── MOBILE SIDEBAR DRAWER (slides from left, opened by hamburger) ── */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          {/* Sidebar panel slides in from left */}
          <div className="relative w-72 max-w-[85vw] bg-card h-full flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 bg-primary">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/15 p-1.5 rounded-lg">
                  <School className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <span className="font-display font-bold text-base text-white leading-none block">EduCore</span>
                  <span className="text-[10px] text-white/60">School Management</span>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* User info strip */}
            <div className="px-4 py-3 bg-primary/5 border-b border-border flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20 shrink-0">
                AU
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">Admin User</p>
                <p className="text-xs text-muted-foreground mt-0.5">Super Admin · Victoria Island</p>
              </div>
            </div>

            {/* Nav items */}
            <div className="flex-1 overflow-y-auto py-3 px-3 space-y-4 custom-scrollbar">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="px-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">
                    {group.title}
                  </h4>
                  <nav className="space-y-0.5">
                    {group.items.map((item) => {
                      const isActive = location === item.href || location.startsWith(item.href + "/");
                      return (
                        <Link key={item.href} href={item.href}>
                          <span
                            onClick={() => setSidebarOpen(false)}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer",
                              isActive
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-foreground/80 hover:bg-muted hover:text-foreground active:scale-[0.98]"
                            )}
                          >
                            <item.icon className={cn(
                              "h-4 w-4 shrink-0",
                              isActive ? "text-secondary" : "text-muted-foreground"
                            )} />
                            <span className="flex-1 truncate">{item.title}</span>
                            {isActive && <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />}
                          </span>
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              ))}
              <div className="h-6" />
            </div>

            {/* Session info footer */}
            <div className="px-4 py-3 border-t border-border bg-muted/30">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>2024/2025 · First Term</span>
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                <span>Victoria Island</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-card border-t border-border px-1 py-1 safe-area-bottom">
        <div className="flex items-stretch justify-around gap-0.5">
          {bottomNavItems.map((item) => {
            const isActive = location === item.href || location.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href}>
                <span className={cn(
                  "flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-xl transition-all cursor-pointer min-w-[60px]",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}>
                  <div className={cn(
                    "p-1.5 rounded-xl transition-all",
                    isActive ? "bg-primary/10" : ""
                  )}>
                    <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "")} />
                  </div>
                  <span className={cn("text-[10px] font-medium", isActive ? "text-primary" : "")}>{item.title}</span>
                </span>
              </Link>
            );
          })}
          {/* More button */}
          <button
            onClick={() => setMoreOpen(true)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-xl transition-all min-w-[60px]",
              moreOpen ? "text-primary" : "text-muted-foreground"
            )}
          >
            <div className={cn("p-1.5 rounded-xl transition-all", moreOpen ? "bg-primary/10" : "")}>
              <MoreHorizontal className={cn("h-5 w-5", moreOpen ? "text-primary" : "")} />
            </div>
            <span className={cn("text-[10px] font-medium", moreOpen ? "text-primary" : "")}>More</span>
          </button>
        </div>
      </nav>

      {/* ── MOBILE "MORE" FULL-SCREEN DRAWER ── */}
      {moreOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex flex-col">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setMoreOpen(false)} />
          {/* Sheet slides up from bottom */}
          <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-2xl shadow-2xl max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-300">
            {/* Handle */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-1.5 rounded-lg">
                  <School className="h-4 w-4 text-primary" />
                </div>
                <span className="font-display font-bold text-base text-primary">All Modules</span>
              </div>
              <button
                onClick={() => setMoreOpen(false)}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* School + Term info */}
            <div className="px-5 py-3 bg-primary/5 border-b border-border flex gap-3">
              <div className="flex-1 text-xs">
                <p className="text-muted-foreground">Branch</p>
                <p className="font-semibold text-foreground">Victoria Island</p>
              </div>
              <div className="w-px bg-border" />
              <div className="flex-1 text-xs">
                <p className="text-muted-foreground">Session</p>
                <p className="font-semibold text-foreground">2024/2025 · First Term</p>
              </div>
              <div className="w-px bg-border" />
              <div className="flex-1 text-xs">
                <p className="text-muted-foreground">User</p>
                <p className="font-semibold text-foreground">Super Admin</p>
              </div>
            </div>

            {/* Nav list */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="px-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">
                    {group.title}
                  </h4>
                  <div className="grid grid-cols-2 gap-1.5">
                    {group.items.map((item) => {
                      const isActive = location === item.href || location.startsWith(item.href + "/");
                      return (
                        <Link key={item.href} href={item.href}>
                          <span
                            onClick={() => setMoreOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer",
                              isActive
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "bg-muted/60 text-foreground/80 hover:bg-muted active:scale-95"
                            )}
                          >
                            <item.icon className={cn("h-4 w-4 shrink-0", isActive ? "text-secondary" : "text-muted-foreground")} />
                            <span className="truncate text-xs">{item.title}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              <div className="h-4" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
