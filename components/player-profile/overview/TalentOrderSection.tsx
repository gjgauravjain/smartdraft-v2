import { PlayerRankingRow } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type TalentOrderSectionProps = {
  rankings: PlayerRankingRow[];
  isLoading: boolean;
  visible: boolean;
};

export function TalentOrderSection({
  rankings,
  isLoading,
  visible,
}: TalentOrderSectionProps) {
  if (!visible) return null;

  return (
    <OverviewSectionCard
      title="Talent order"
      isLoading={isLoading}
      isEmpty={!isLoading && rankings.length === 0}
      emptyLabel="Not ranked on any list"
    >
      <div className="flex flex-col gap-1.5 text-[12.5px]">
        {rankings.map((row) => (
          <div key={row.rankingListId} className="flex items-center justify-between">
            <span className="text-foreground">{row.name}</span>
            <span className="text-muted-foreground">
              {row.ranking} of {row.total}
              {row.tier ? ` · ${row.tier}` : ""}
            </span>
          </div>
        ))}
      </div>
    </OverviewSectionCard>
  );
}
