import { AppLayout } from "@/components/layout/AppLayout";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Module Under Construction</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          The requested page or module is currently part of the roadmap and will be available in the next release phase.
        </p>
        <Link href="/dashboard" className="bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-primary/90 transition-all">
          Return to Dashboard
        </Link>
      </div>
    </AppLayout>
  );
}
