import { OverviewSectionCard } from "./OverviewSectionCard";

type ReferenceSectionProps = {
  externalId: string | null;
};

export const ReferenceSection = ({ externalId }: ReferenceSectionProps) => {
  return (
    <OverviewSectionCard title="Reference">
      <div className="grid grid-cols-[130px_minmax(0,1fr)] gap-2 py-1 text-[12px]">
        <span className="text-muted-foreground">Champion Data ID</span>
        <span className="font-semibold break-words text-foreground">
          {externalId || "-"}
        </span>
      </div>
    </OverviewSectionCard>
  );
};
