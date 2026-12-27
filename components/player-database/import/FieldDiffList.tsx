import { PlayerImportMergeField } from "@/app/api/type/player-import";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldDiff } from "./type";

type FieldDiffListProps = {
  diffs: FieldDiff[];
  checkedFields: Set<PlayerImportMergeField>;
  onToggleField: (field: PlayerImportMergeField) => void;
  disabled?: boolean;
};

export const FieldDiffList = ({
  diffs,
  checkedFields,
  onToggleField,
  disabled,
}: FieldDiffListProps) => {
  if (!diffs.length) {
    return (
      <p className="text-[12px] text-muted-foreground">
        No differing values. This player is already up to date.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {diffs.map((diff) => (
        <label
          key={diff.field}
          className="flex items-center gap-2 text-[12.5px] text-foreground"
        >
          <Checkbox
            checked={checkedFields.has(diff.field as PlayerImportMergeField)}
            onCheckedChange={() =>
              onToggleField(diff.field as PlayerImportMergeField)
            }
            disabled={disabled}
          />
          <span className="font-medium">{diff.label}</span>
          <span className="text-muted-foreground">
            {diff.currentValue} &rarr; {diff.incomingValue}
          </span>
        </label>
      ))}
    </div>
  );
};
