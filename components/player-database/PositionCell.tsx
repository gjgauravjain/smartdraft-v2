"use client";

import { useState } from "react";
import {
  PlayerDatabaseOptions,
  PlayerDatabaseRow,
} from "@/app/api/type/player-database";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const NONE_VALUE = "__none";

type PositionCellProps = {
  row: PlayerDatabaseRow;
  field: "position" | "secondary_position";
  options: PlayerDatabaseOptions;
  canChange: boolean;
  onChange: (
    row: PlayerDatabaseRow,
    field: "position" | "secondary_position",
    value: string,
  ) => Promise<boolean>;
};

export const PositionCell = ({
  row,
  field,
  options,
  canChange,
  onChange,
}: PositionCellProps) => {
  const [isSaving, setIsSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const isSecondary = field === "secondary_position";
  const value = isSecondary ? row.secondaryPosition : row.position;
  const label = isSecondary ? row.secondaryPositionLabel : row.positionLabel;

  const positionOptions = isSecondary
    ? options.positions.filter((p) => p.value !== "Unknown")
    : options.positions;

  if (!canChange) {
    return (
      <span className="text-[13px] text-foreground">
        {label || (isSecondary ? "-" : "")}
      </span>
    );
  }

  const handleValueChange = async (next: string) => {
    const actualValue = next === NONE_VALUE ? "" : next;
    setIsSaving(true);
    setJustSaved(false);
    const success = await onChange(row, field, actualValue);
    setIsSaving(false);
    if (success) {
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 1800);
    }
  };

  return (
    <div className="flex items-center gap-1.5">
      <Select
        value={value || (isSecondary ? NONE_VALUE : undefined)}
        onValueChange={handleValueChange}
        disabled={isSaving}
      >
        <SelectTrigger
          className={cn(
            "h-auto w-auto gap-1 rounded-full border-none bg-muted px-2.5 py-0.5 text-[11.5px] font-semibold text-muted-foreground shadow-none",
            !label && "text-primary",
          )}
        >
          <SelectValue placeholder="Add">{label || undefined}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {isSecondary && <SelectItem value={NONE_VALUE}>None</SelectItem>}
          {positionOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {justSaved && (
        <span className="text-[11px] font-semibold text-success-foreground">
          Saved
        </span>
      )}
    </div>
  );
};
