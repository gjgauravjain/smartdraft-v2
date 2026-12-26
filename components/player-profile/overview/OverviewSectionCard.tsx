import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type OverviewSectionCardProps = {
  title: string;
  action?: ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyLabel?: string;
  children: ReactNode;
};

export const OverviewSectionCard = ({
  title,
  action,
  isLoading,
  isEmpty,
  emptyLabel = "Nothing to show",
  children,
}: OverviewSectionCardProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-foreground">{title}</h2>
        {action}
      </div>
      {isLoading ? (
        <Skeleton className="h-14 w-full" />
      ) : isEmpty ? (
        <p className="text-[12px] text-muted-foreground">{emptyLabel}</p>
      ) : (
        children
      )}
    </div>
  );
};
