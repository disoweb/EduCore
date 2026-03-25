import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3 mb-5">
      <div className="min-w-0">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-primary leading-tight">{title}</h2>
        {description && (
          <p className="text-muted-foreground text-xs md:text-sm mt-0.5 leading-relaxed hidden sm:block">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
