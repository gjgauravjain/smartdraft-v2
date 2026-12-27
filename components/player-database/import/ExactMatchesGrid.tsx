import {
  PlayerImportExactMatchRow,
  PlayerImportMergeField,
} from "@/app/api/type/player-import";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldDiffList } from "./FieldDiffList";
import { getFieldDiffs } from "./util";

type ExactMatchesGridProps = {
  rows: PlayerImportExactMatchRow[];
  isSelected: (row: number) => boolean;
  onToggleRow: (row: number) => void;
  onToggleAll: (rows: number[], select: boolean) => void;
  checkedFields: Map<number, Set<PlayerImportMergeField>>;
  onToggleField: (row: number, field: PlayerImportMergeField) => void;
};

export const ExactMatchesGrid = ({
  rows,
  isSelected,
  onToggleRow,
  onToggleAll,
  checkedFields,
  onToggleField,
}: ExactMatchesGridProps) => {
  if (!rows.length) {
    return (
      <p className="py-8 text-center text-[13px] text-muted-foreground">
        No exact matches in this file.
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

      <div className="flex flex-col gap-3">
        {rows.map((row) => (
          <div key={row.row} className="rounded-xl border border-border p-3.5">
            <label className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
              <Checkbox
                checked={isSelected(row.row)}
                onCheckedChange={() => onToggleRow(row.row)}
              />
              {row.match.name}
            </label>

            <div className="mt-2 pl-6">
              <FieldDiffList
                diffs={getFieldDiffs(row.match.currentData, row.importData)}
                checkedFields={checkedFields.get(row.row) ?? new Set()}
                onToggleField={(field) => onToggleField(row.row, field)}
                disabled={!isSelected(row.row)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
