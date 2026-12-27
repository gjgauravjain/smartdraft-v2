import { PlayerDatabaseRow } from "@/app/api/type/player-database";
import { Chip } from "@/components/ui/Chip";

type EligibilityCellProps = {
  row: PlayerDatabaseRow;
};

export const EligibilityCell = ({ row }: EligibilityCellProps) => {
  if (!row.eligibilityTags.length) {
    return <span className="text-muted-foreground">-</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-1">
      {row.eligibilityTags.map((tag, index) => (
        <Chip key={`${tag.type}-${index}`} title={tag.label}>
          {tag.shortLabel}
        </Chip>
      ))}
    </div>
  );
};
