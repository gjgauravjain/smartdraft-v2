import { PlayerManagerType } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type PlayerManagerSectionProps = {
  manager: PlayerManagerType | null;
  isLoading: boolean;
};

export function PlayerManagerSection({
  manager,
  isLoading,
}: PlayerManagerSectionProps) {
  return (
    <OverviewSectionCard
      title="Player manager"
      isLoading={isLoading}
      isEmpty={!isLoading && !manager}
      emptyLabel="No player manager"
    >
      {manager && (
        <div className="text-[12.5px]">
          <p className="font-semibold text-foreground">{manager.agentName}</p>
          <p className="text-muted-foreground">{manager.companyName}</p>
        </div>
      )}
    </OverviewSectionCard>
  );
}
