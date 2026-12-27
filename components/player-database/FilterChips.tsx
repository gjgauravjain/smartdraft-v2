import {
  PlayerDatabaseFilters,
  PlayerDatabaseOptions,
} from "@/app/api/type/player-database";
import { X } from "lucide-react";
import { getActiveFilterChips } from "./util";

type FilterChipsProps = {
  filters: PlayerDatabaseFilters;
  options: PlayerDatabaseOptions;
  onRemove: (key: keyof PlayerDatabaseFilters) => void;
};

export const FilterChips = ({
  filters,
  options,
  onRemove,
}: FilterChipsProps) => {
  const chips = getActiveFilterChips(filters, options);
  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-medium text-foreground"
        >
          {chip.label}: {chip.value}
          <button
            aria-label={`Remove ${chip.label} filter`}
            onClick={() => onRemove(chip.key)}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
    </div>
  );
};
