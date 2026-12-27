import { cn } from "@/lib/utils";

type SortableHeaderCellProps = {
  label: string;
  sortKey?: string;
  sort: string;
  onSortChange: (sortKey: string) => void;
  align?: "left" | "right";
};

export const SortableHeaderCell = ({
  label,
  sortKey,
  sort,
  onSortChange,
  align = "left",
}: SortableHeaderCellProps) => {
  const activeKey = sort.replace("-", "");
  const isActive = !!sortKey && activeKey === sortKey;
  const isDesc = sort.startsWith("-");
  const alignClass = align === "right" ? "justify-end" : "";

  const base = cn(
    "flex items-center gap-1 bg-table-header px-3.5 py-2.5 text-left text-[9.5px] font-bold uppercase tracking-[0.6px] whitespace-nowrap select-none",
    alignClass,
  );

  if (!sortKey) {
    return <div className={cn(base, "text-muted-foreground")}>{label}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => onSortChange(sortKey)}
      className={cn(
        base,
        "cursor-pointer",
        isActive ? "text-sub-heading" : "text-muted-foreground",
      )}
    >
      {label}
      <span className={cn("text-[8px]", isActive ? "text-sub-heading" : "opacity-40")}>
        {isActive ? (isDesc ? "▼" : "▲") : "↕"}
      </span>
    </button>
  );
};
