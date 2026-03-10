import { Skeleton } from "@/components/ui/skeleton";

interface LoadingStateProps {
  message?: string;
  rows?: number;
}

const ROW_KEYS = ["row-a", "row-b", "row-c", "row-d", "row-e"];

export default function LoadingState({
  message = "Loading...",
  rows = 3,
}: LoadingStateProps) {
  return (
    <div className="space-y-4 animate-fade-in">
      <p className="text-sm text-muted-foreground text-center">{message}</p>
      <div className="space-y-3">
        {ROW_KEYS.slice(0, rows).map((key) => (
          <Skeleton key={key} className="h-20 w-full" />
        ))}
      </div>
    </div>
  );
}
