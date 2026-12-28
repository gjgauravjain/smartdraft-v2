const Bone = ({ className }: { className: string }) => (
  <div className={`rounded-[5px] bg-muted animate-pulse ${className}`} />
);

const SkeletonRow = ({ isLast }: { isLast?: boolean }) => (
  <div
    className={`flex items-center gap-4 px-3.5 py-3 ${isLast ? "" : "border-b border-border/60"}`}
  >
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <Bone className="h-3 w-40" />
      <Bone className="h-2.5 w-28" />
    </div>
    <Bone className="h-4 w-16" />
    <Bone className="h-4 w-24" />
    <Bone className="h-4 w-10" />
    <Bone className="h-4 w-16" />
    <Bone className="h-4 w-20" />
  </div>
);

type ProjectsTableSkeletonProps = {
  rows?: number;
};

export const ProjectsTableSkeleton = ({
  rows = 6,
}: ProjectsTableSkeletonProps) => (
  <>
    <div className="mb-3.5 flex items-center gap-2">
      <div className="h-9 w-[300px] animate-pulse rounded-[7px] bg-muted" />
      <div className="h-9 w-[140px] animate-pulse rounded-md bg-muted" />
    </div>

    <div className="sd-table-wrap overflow-hidden rounded-lg border border-border">
      <div className="border-b border-border bg-muted/50 px-3.5 py-3">
        <div className="h-2.5 w-32 animate-pulse rounded-[5px] bg-muted" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} isLast={i === rows - 1} />
      ))}
    </div>
  </>
);
