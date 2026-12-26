import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { getEntrySummary } from "./util";

type EntryCellProps = {
  entry: PlayerFormEntryType;
};

export const EntryCell = ({ entry }: EntryCellProps) => {
  const { title, rating } = getEntrySummary(entry);
  return (
    <span className="truncate text-[13px]">
      <span className="font-semibold text-foreground">{title}</span>
      {rating && (
        <span className="ml-1.5 text-foreground">
          {rating}
          <span className="text-muted-foreground">/10</span>
        </span>
      )}
    </span>
  );
};
