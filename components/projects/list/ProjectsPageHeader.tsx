import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProjectsPageHeaderProps = {
  totalCount: number;
  canManage: boolean;
  onNewProject: () => void;
};

export const ProjectsPageHeader = ({
  totalCount,
  canManage,
  onNewProject,
}: ProjectsPageHeaderProps) => (
  <div className="flex shrink-0 items-center gap-3 border-b border-border bg-card px-[12px] py-[13px]">
    <div className="min-w-0">
      <h1 className="text-[17px] font-bold tracking-[-0.2px] text-foreground">
        Projects
      </h1>
      <p className="mt-px text-[11.5px] text-muted-foreground">
        {totalCount} project{totalCount === 1 ? "" : "s"}
      </p>
    </div>
    <span className="flex-1" />

    {canManage && (
      <Button onClick={onNewProject}>
        <Plus />
        New project
      </Button>
    )}
  </div>
);
