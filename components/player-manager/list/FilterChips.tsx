"use client";

import { X } from "lucide-react";
import { DirectoryFilterParams } from "@/app/api/type/player-manager";
import { FilterChip } from "./util";

type FilterChipsProps = {
  chips: FilterChip[];
  onRemove: (key: keyof DirectoryFilterParams) => void;
  onClearAll: () => void;
};

export const FilterChips = ({ chips, onRemove, onClearAll }: FilterChipsProps) => {
  if (chips.length === 0) return null;

  return (
    <div className="mb-3.5 flex flex-wrap items-center gap-1.5">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11.5px] text-foreground"
        >
          {chip.label}: {chip.value}
          <button
            type="button"
            aria-label={`Remove ${chip.label} filter`}
            onClick={() => onRemove(chip.key)}
            className="flex h-3.5 w-3.5 items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="text-[11.5px] font-semibold text-primary hover:underline"
      >
        Clear all
      </button>
    </div>
  );
};
