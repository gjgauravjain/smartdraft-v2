import {
  PlayerImportMergeField,
  PlayerImportPotentialMatchRow,
} from "@/app/api/type/player-import";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { FieldDiffList } from "./FieldDiffList";
import { getFieldDiffs } from "./util";

type PotentialMatchesGridProps = {
  rows: PlayerImportPotentialMatchRow[];
  isSelected: (row: number) => boolean;
  onToggleRow: (row: number) => void;
  candidateIndex: Map<number, number>;
  onSelectCandidate: (row: number, index: number) => void;
  checkedFields: Map<number, Set<PlayerImportMergeField>>;
  onToggleField: (row: number, field: PlayerImportMergeField) => void;
};

export const PotentialMatchesGrid = ({
  rows,
  isSelected,
  onToggleRow,
  candidateIndex,
  onSelectCandidate,
  checkedFields,
  onToggleField,
}: PotentialMatchesGridProps) => {
  if (!rows.length) {
    return (
      <p className="py-8 text-center text-[13px] text-muted-foreground">
        No potential matches in this file.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => {
        const selected = isSelected(row.row);
        const activeCandidateIndex = candidateIndex.get(row.row) ?? 0;
        const activeCandidate = row.matches[activeCandidateIndex];

        return (
          <div key={row.row} className="rounded-xl border border-border p-3.5">
            <label className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
              <Checkbox
                checked={selected}
                onCheckedChange={() => onToggleRow(row.row)}
              />
              {row.importData.firstName} {row.importData.surname}
              <span className="font-normal text-muted-foreground">
                from the AFL file
              </span>
            </label>

            <div className="mt-2 flex flex-wrap gap-2 pl-6">
              {row.matches.map((candidate, index) => (
                <button
                  key={candidate.playerId}
                  type="button"
                  disabled={!selected}
                  onClick={() => onSelectCandidate(row.row, index)}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-left text-[12.5px]",
                    index === activeCandidateIndex
                      ? "border-primary bg-primary/5"
                      : "border-border bg-background",
                    !selected && "opacity-50",
                  )}
                >
                  <span className="block font-semibold text-foreground">
                    {candidate.name}
                  </span>
                  <span className="text-muted-foreground">
                    {Math.round(candidate.matchConfidence * 100)}% match
                  </span>
                </button>
              ))}
            </div>

            {activeCandidate && (
              <div className="mt-2 pl-6">
                <FieldDiffList
                  diffs={getFieldDiffs(activeCandidate.currentData, row.importData)}
                  checkedFields={checkedFields.get(row.row) ?? new Set()}
                  onToggleField={(field) => onToggleField(row.row, field)}
                  disabled={!selected}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
