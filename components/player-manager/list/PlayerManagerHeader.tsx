import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DirectoryCounts } from "@/app/api/type/player-manager";

type PlayerManagerHeaderProps = {
  counts: DirectoryCounts;
  canManage: boolean;
  onAddAgency: () => void;
  onAddAgent: () => void;
};

export const PlayerManagerHeader = ({
  counts,
  canManage,
  onAddAgency,
  onAddAgent,
}: PlayerManagerHeaderProps) => (
  <div className="flex shrink-0 flex-col gap-1 border-b border-border bg-card px-[12px] py-[13px]">
    <div className="flex items-center gap-3">
      <div className="min-w-0">
        <h1 className="text-[17px] font-bold tracking-[-0.2px] text-foreground">
          Player Manager
        </h1>
        <p className="mt-px text-[11.5px] text-muted-foreground">
          {counts.agencies} agenc{counts.agencies === 1 ? "y" : "ies"} ·{" "}
          {counts.agents} agent{counts.agents === 1 ? "" : "s"} ·{" "}
          {counts.players} player{counts.players === 1 ? "" : "s"}
        </p>
      </div>
      <span className="flex-1" />
      {canManage && (
        <>
          <Button variant="outline" onClick={onAddAgency}>
            <Plus className="h-4 w-4" />
            Add agency
          </Button>
          <Button onClick={onAddAgent}>
            <Plus className="h-4 w-4" />
            Add agent
          </Button>
        </>
      )}
    </div>
    {!canManage && (
      <p className="text-[11.5px] text-muted-foreground">
        View only. You don&apos;t have permission to make changes here.
      </p>
    )}
  </div>
);
