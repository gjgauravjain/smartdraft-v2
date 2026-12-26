import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { formatDate } from "@/lib/utils";
import { TemplateChip } from "./TemplateChip";
import { getEntrySummary } from "./util";

type MobileEntryCardProps = {
  entry: PlayerFormEntryType;
  onClick: () => void;
};

export const MobileEntryCard = ({ entry, onClick }: MobileEntryCardProps) => {
  const { title, rating } = getEntrySummary(entry);

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col gap-1.5 border-b border-border py-2.5 text-left last:border-0"
    >
      <TemplateChip templateName={entry.name} />
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[14px] font-semibold text-foreground">
          {title}
        </span>
        {rating && (
          <span className="shrink-0 whitespace-nowrap text-[13px] text-muted-foreground">
            {rating}
            <span className="text-muted-foreground">/10</span>
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted-foreground">
        <span>{formatDate(entry.createdAt, "DD MMM YYYY")}</span>
        <span>{entry.createdBy}</span>
      </div>
    </button>
  );
};
