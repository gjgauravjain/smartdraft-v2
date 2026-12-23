import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { OverviewSectionCard } from "./OverviewSectionCard";

type LatestNotesSectionProps = {
  notes: PlayerFormEntryType[];
  isLoading: boolean;
  visible: boolean;
};

export function LatestNotesSection({
  notes,
  isLoading,
  visible,
}: LatestNotesSectionProps) {
  if (!visible) return null;

  const latest = notes.slice(0, 3);

  return (
    <OverviewSectionCard
      title="Latest notes"
      isLoading={isLoading}
      isEmpty={!isLoading && latest.length === 0}
      emptyLabel="No entries"
    >
      <div className="flex flex-col gap-3">
        {latest.map((entry) => (
          <div key={entry.id} className="text-[12.5px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-foreground">{entry.name}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">
                {entry.createdAt} · {entry.createdBy}
              </span>
            </div>
            <p className="mt-0.5 line-clamp-3 text-muted-foreground">
              {entry.fields.map((field) => field.value).filter(Boolean).join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </OverviewSectionCard>
  );
}
