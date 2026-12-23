import { PlayerProfileAwardSummary } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type AwardsSectionProps = {
  awards: PlayerProfileAwardSummary[];
};

export function AwardsSection({ awards }: AwardsSectionProps) {
  const rows = awards.slice(0, 5);

  return (
    <OverviewSectionCard
      title="Awards"
      isEmpty={rows.length === 0}
      emptyLabel="No awards"
    >
      <div className="flex flex-col gap-1.5 text-[12.5px]">
        {rows.map((award) => (
          <div key={award.name} className="flex items-center justify-between">
            <span className="text-foreground">{award.name}</span>
            <span className="text-muted-foreground">
              {award.count} · {award.seasonsLabel}
            </span>
          </div>
        ))}
        {awards.length > 5 && (
          <p className="text-[11.5px] text-muted-foreground">
            {awards.length - 5} more
          </p>
        )}
      </div>
    </OverviewSectionCard>
  );
}
