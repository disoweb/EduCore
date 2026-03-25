import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Dashboard from "@/pages/dashboard";
import Students from "@/pages/students";
import Staff from "@/pages/staff";
import Admissions from "@/pages/admissions";
import Classes from "@/pages/classes";
import Subjects from "@/pages/subjects";
import Timetable from "@/pages/timetable";
import StudentAttendance from "@/pages/attendance-students";
import StaffAttendance from "@/pages/attendance-staff";
import Grades from "@/pages/grades";
import ReportCards from "@/pages/report-cards";
import Exams from "@/pages/exams";
import Fees from "@/pages/fees";
import FeeReports from "@/pages/reports-fees";
import Announcements from "@/pages/announcements";
import Messages from "@/pages/messages";
import LmsCourses from "@/pages/lms-courses";
import LmsAssignments from "@/pages/lms-assignments";
import Library from "@/pages/library";
import Hostel from "@/pages/hostel";
import Transport from "@/pages/transport";
import Health from "@/pages/health";
import Branches from "@/pages/branches";
import Roles from "@/pages/roles";
import AuditLogs from "@/pages/audit-logs";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: false } },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/students" component={Students} />
      <Route path="/staff" component={Staff} />
      <Route path="/admissions" component={Admissions} />
      <Route path="/classes" component={Classes} />
      <Route path="/subjects" component={Subjects} />
      <Route path="/timetable" component={Timetable} />
      <Route path="/attendance/students" component={StudentAttendance} />
      <Route path="/attendance/staff" component={StaffAttendance} />
      <Route path="/grades" component={Grades} />
      <Route path="/report-cards" component={ReportCards} />
      <Route path="/exams" component={Exams} />
      <Route path="/fees" component={Fees} />
      <Route path="/reports/fees" component={FeeReports} />
      <Route path="/announcements" component={Announcements} />
      <Route path="/messages" component={Messages} />
      <Route path="/lms/courses" component={LmsCourses} />
      <Route path="/lms/assignments" component={LmsAssignments} />
      <Route path="/library" component={Library} />
      <Route path="/hostel" component={Hostel} />
      <Route path="/transport" component={Transport} />
      <Route path="/health" component={Health} />
      <Route path="/branches" component={Branches} />
      <Route path="/roles" component={Roles} />
      <Route path="/audit-logs" component={AuditLogs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
