import { PlayerImportMergePreviewRow } from "@/app/api/type/player-import";
import { Button } from "@/components/ui/button";

type ConfirmStepProps = {
  rows: PlayerImportMergePreviewRow[];
  onBack: () => void;
  onConfirm: () => void;
  isConfirming: boolean;
};

export const ConfirmStep = ({
  rows,
  onBack,
  onConfirm,
  isConfirming,
}: ConfirmStepProps) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[13px] text-muted-foreground">
        This is what will happen. This can&apos;t be undone.
      </p>

      <div className="rounded-xl border border-border">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between border-b border-border px-4 py-2.5 text-[13px] last:border-b-0"
          >
            <span className="font-semibold text-foreground">
              {row.finalData.firstName} {row.finalData.lastName}
            </span>
            <span className="text-muted-foreground">
              {row.playerId ? "Update" : "Add"}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button type="button" onClick={onConfirm} isLoading={isConfirming}>
          Confirm import
        </Button>
      </div>
    </div>
  );
};
