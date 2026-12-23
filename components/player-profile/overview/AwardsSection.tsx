import { PlayerProfileAwardSummary } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";
import { SectionLink } from "./SectionLink";

type AwardsSectionProps = {
  awards: PlayerProfileAwardSummary[];
  onViewAll: () => void;
};

export const AwardsSection = ({ awards, onViewAll }: AwardsSectionProps) => {
  const rows = awards.slice(0, 5);
  const moreCount = awards.length - rows.length;

  return (
    <OverviewSectionCard
      title="Awards"
      isEmpty={rows.length === 0}
      emptyLabel="No awards"
      action={rows.length > 0 && <SectionLink label="All awards" onClick={onViewAll} />}
    >
      <div className="flex flex-col">
        {rows.map((award) => (
          <div
            key={award.name}
            className="flex min-h-9 items-center gap-2 border-b border-border py-1.5 last:border-0"
          >
            <span className="text-[13px] font-semibold text-foreground">
              {award.name}
            </span>
            {award.count > 1 && (
              <span className="text-[12.5px] text-muted-foreground">
                x{award.count}
              </span>
            )}
            <span className="flex-1" />
            <span className="text-[12.5px] text-muted-foreground">
              {award.seasonsLabel}
            </span>
          </div>
        ))}
        {moreCount > 0 && (
          <div className="flex min-h-9 items-center py-1.5">
            <span className="text-[12.5px] text-muted-foreground">
              {moreCount} more
            </span>
          </div>
        )}
      </div>
    </OverviewSectionCard>
  );
};
