import { cn } from "@/lib/utils";

type StatusType = "running" | "completed" | "failed" | "idle" | "warning" | "pending";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showDot?: boolean;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  running: {
    label: "Running",
    className: "status-running",
  },
  completed: {
    label: "Completed",
    className: "status-success",
  },
  failed: {
    label: "Failed",
    className: "status-error",
  },
  idle: {
    label: "Idle",
    className: "status-idle",
  },
  warning: {
    label: "Warning",
    className: "status-warning",
  },
  pending: {
    label: "Pending",
    className: "status-idle",
  },
};

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span className={cn("status-indicator", config.className, className)}>
      {showDot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            status === "running" && "bg-accent animate-pulse",
            status === "completed" && "bg-success",
            status === "failed" && "bg-destructive",
            status === "warning" && "bg-warning",
            (status === "idle" || status === "pending") && "bg-muted-foreground"
          )}
        />
      )}
      {config.label}
    </span>
  );
}
