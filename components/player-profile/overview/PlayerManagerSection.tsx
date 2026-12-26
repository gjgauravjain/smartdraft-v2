import { PlayerManagerType } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type PlayerManagerSectionProps = {
  manager: PlayerManagerType | null;
};

export const PlayerManagerSection = ({ manager }: PlayerManagerSectionProps) => {
  return (
    <OverviewSectionCard
      title="Player manager"
      isEmpty={!manager}
      emptyLabel="No player manager"
    >
      {manager && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 py-1.5 text-[13px]">
          <a
            href="#"
            title="Opens Player Manager"
            className="font-semibold text-primary no-underline hover:underline"
          >
            {manager.agentName}
          </a>
          <span className="text-muted-foreground">{manager.companyName}</span>
          <span className="flex-1" />
          <span className="text-muted-foreground">
            Since {getYear(manager.startDate)}
          </span>
        </div>
      )}
    </OverviewSectionCard>
  );
};

const getYear = (startDate: string | null): string => {
  if (!startDate) return "-";
  const year = new Date(startDate).getFullYear();
  return Number.isNaN(year) ? "-" : String(year);
};
