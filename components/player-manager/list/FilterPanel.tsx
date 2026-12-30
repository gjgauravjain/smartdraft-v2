"use client";

import { DirectoryFilterParams, DirectoryOptions } from "@/app/api/type/player-manager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FilterPanelProps = {
  draft: DirectoryFilterParams;
  options: DirectoryOptions;
  onChange: <K extends keyof DirectoryFilterParams>(
    key: K,
    value: DirectoryFilterParams[K],
  ) => void;
  onApply: () => void;
  onClear: () => void;
};

const ANY = "__any__";

const FilterSelectRow = ({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string | undefined;
  options: { value: string; label: string }[];
  onChange: (value: string | undefined) => void;
}) => (
  <div className="flex items-center justify-between gap-3 py-1.5">
    <span className="text-[12.5px] font-medium text-foreground">{label}</span>
    <Select
      value={value ?? ANY}
      onValueChange={(next) => onChange(next === ANY ? undefined : next)}
    >
      <SelectTrigger className="h-8 w-[220px] text-[12.5px]">
        <SelectValue placeholder="Any" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ANY}>Any</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

export const FilterPanel = ({
  draft,
  options,
  onChange,
  onApply,
  onClear,
}: FilterPanelProps) => (
  <div>
    <h4 className="mb-2 text-[13px] font-bold text-foreground">Filters</h4>

    <FilterSelectRow
      label="Club"
      value={draft.clubId}
      options={[{ value: "none", label: "No current club" }, ...options.clubs]}
      onChange={(value) => onChange("clubId", value)}
    />
    <FilterSelectRow
      label="Position"
      value={draft.position}
      options={options.positions}
      onChange={(value) => onChange("position", value)}
    />
    <FilterSelectRow
      label="State"
      value={draft.state}
      options={options.states}
      onChange={(value) => onChange("state", value)}
    />
    <FilterSelectRow
      label="Contract end"
      value={draft.contractEndSeason}
      options={options.contractEndSeasons}
      onChange={(value) => onChange("contractEndSeason", value)}
    />
    <FilterSelectRow
      label="Eligibility type"
      value={draft.eligibilityType}
      options={options.eligibilityTypes}
      onChange={(value) => onChange("eligibilityType", value)}
    />
    <FilterSelectRow
      label="Eligibility year"
      value={draft.eligibilitySeason}
      options={options.eligibilitySeasons}
      onChange={(value) => onChange("eligibilitySeason", value)}
    />

    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-[12.5px] font-medium text-foreground">Age</span>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          placeholder="From"
          value={draft.ageMin ?? ""}
          onChange={(event) =>
            onChange("ageMin", event.target.value || undefined)
          }
          className="h-8 w-[100px] text-[12.5px]"
        />
        <Input
          type="number"
          placeholder="To"
          value={draft.ageMax ?? ""}
          onChange={(event) =>
            onChange("ageMax", event.target.value || undefined)
          }
          className="h-8 w-[100px] text-[12.5px]"
        />
      </div>
    </div>

    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-[12.5px] font-medium text-foreground">
        Junior club
      </span>
      <Input
        type="text"
        value={draft.juniorTeam ?? ""}
        onChange={(event) =>
          onChange("juniorTeam", event.target.value || undefined)
        }
        className="h-8 w-[220px] text-[12.5px]"
      />
    </div>

    <div className="mt-2 flex items-center justify-end gap-2 border-t border-border pt-2.5">
      <Button variant="ghost" size="sm" onClick={onClear}>
        Clear filters
      </Button>
      <Button size="sm" onClick={onApply}>
        Apply filters
      </Button>
    </div>
  </div>
);
