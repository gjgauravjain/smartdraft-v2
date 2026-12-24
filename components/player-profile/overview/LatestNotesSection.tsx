import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { cn, formatDate } from "@/lib/utils";
import { TemplateChip } from "../notes-forms/TemplateChip";
import { getEntrySummary } from "../notes-forms/util";
import { OverviewSectionCard } from "./OverviewSectionCard";
import { SectionLink } from "./SectionLink";

type LatestNotesSectionProps = {
  notes: PlayerFormEntryType[];
  isLoading: boolean;
  visible: boolean;
  onViewAll: () => void;
};

export const LatestNotesSection = ({
  notes,
  isLoading,
  visible,
  onViewAll,
}: LatestNotesSectionProps) => {
  if (!visible) return null;

  const latest = notes.slice(0, 3);

  return (
    <OverviewSectionCard
      title="Latest notes"
      isLoading={isLoading}
      isEmpty={!isLoading && latest.length === 0}
      emptyLabel="No entries"
      action={
        latest.length > 0 && (
          <SectionLink label="All notes and forms" onClick={onViewAll} />
        )
      }
    >
      <div className="flex flex-col">
        {latest.map((entry, index) => {
          const { title, rating, body } = getEntrySummary(entry);
          return (
            <div
              key={entry.id}
              className={cn(index > 0 && "mt-3 border-t border-border pt-3")}
            >
              <div className="mb-1.5 flex items-center gap-2 text-[12px] text-muted-foreground">
                <TemplateChip templateName={entry.name} />
                <span>{formatDate(entry.createdAt, "DD MMM YYYY")}</span>
                <span>{entry.createdBy}</span>
              </div>
              <p className="line-clamp-3 text-[13px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">{title}</span>
                {rating && (
                  <>
                    {" "}
                    {rating}
                    <span className="text-muted-foreground">/10</span>
                  </>
                )}
                {body && <br />}
                {body}
              </p>
            </div>
          );
        })}
      </div>
    </OverviewSectionCard>
  );
};
