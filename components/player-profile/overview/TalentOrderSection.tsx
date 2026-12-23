import { PlayerRankingRow } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type TalentOrderSectionProps = {
  rankings: PlayerRankingRow[];
  isLoading: boolean;
  visible: boolean;
};

export const TalentOrderSection = ({
  rankings,
  isLoading,
  visible,
}: TalentOrderSectionProps) => {
  if (!visible) return null;

  return (
    <OverviewSectionCard
      title="Talent order"
      isLoading={isLoading}
      isEmpty={!isLoading && rankings.length === 0}
      emptyLabel="Not ranked on any list"
    >
      <div className="flex flex-col">
        {rankings.map((row) => (
          <div
            key={row.rankingListId}
            className="flex min-h-9 flex-wrap items-center gap-2 border-b border-border py-1.5 last:border-0"
          >
            <span className="text-[13px] font-semibold text-foreground">
              {row.name}
            </span>
            <span className="flex-1" />
            <span className="text-[12.5px] text-foreground">
              {row.ranking}
              <span className="text-muted-foreground"> of {row.total}</span>
            </span>
            {row.tier && (
              <span className="text-[12.5px] text-muted-foreground">
                Tier {row.tier}
              </span>
            )}
          </div>
        ))}
      </div>
    </OverviewSectionCard>
  );
};
