import { PlayerImportNewPlayerRow } from "@/app/api/type/player-import";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

type NewPlayersGridProps = {
  rows: PlayerImportNewPlayerRow[];
  isSelected: (row: number) => boolean;
  onToggleRow: (row: number) => void;
  onToggleAll: (rows: number[], select: boolean) => void;
};

export const NewPlayersGrid = ({
  rows,
  isSelected,
  onToggleRow,
  onToggleAll,
}: NewPlayersGridProps) => {
  if (!rows.length) {
    return (
      <p className="py-8 text-center text-[13px] text-muted-foreground">
        No new players in this file.
      </p>
    );
  }

  const allSelected = rows.every((row) => isSelected(row.row));

  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="link"
        size="sm"
        className="self-start px-0"
        onClick={() =>
          onToggleAll(
            rows.map((row) => row.row),
            !allSelected,
          )
        }
      >
        {allSelected ? "Select none" : "Select all"}
      </Button>

      <div className="rounded-xl border border-border">
        {rows.map((row) => (
          <label
            key={row.row}
            className="flex items-center gap-3 border-b border-border px-4 py-2.5 text-[13px] last:border-b-0"
          >
            <Checkbox
              checked={isSelected(row.row)}
              onCheckedChange={() => onToggleRow(row.row)}
            />
            <span className="font-semibold text-foreground">
              {row.importData.firstName} {row.importData.surname}
            </span>
            <span className="text-muted-foreground">
              {row.importData.team || "-"}
            </span>
            <span className="text-muted-foreground">
              {row.importData.position || "-"}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};
