import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewMode = "card" | "table";

interface ViewToggleProps {
  view: ViewMode;
  onChange: (v: ViewMode) => void;
}

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center border border-border rounded-xl overflow-hidden bg-muted/40 p-0.5 gap-0.5 shrink-0">
      <button
        onClick={() => onChange("card")}
        title="Card view"
        className={cn(
          "p-1.5 rounded-lg transition-all",
          view === "card"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <LayoutGrid className="h-4 w-4" />
      </button>
      <button
        onClick={() => onChange("table")}
        title="Table view"
        className={cn(
          "p-1.5 rounded-lg transition-all",
          view === "table"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <List className="h-4 w-4" />
      </button>
    </div>
  );
}
