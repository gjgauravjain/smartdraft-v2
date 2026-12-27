"use client";

import { useState } from "react";
import {
  PlayerDatabaseFilters,
  PlayerDatabaseOptions,
} from "@/app/api/type/player-database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from "lucide-react";
import { EMPTY_FILTERS } from "./util";

type FilterPopoverProps = {
  filters: PlayerDatabaseFilters;
  options: PlayerDatabaseOptions;
  activeCount: number;
  onApply: (filters: PlayerDatabaseFilters) => void;
  onClear: () => void;
};

export const FilterPopover = ({
  filters,
  options,
  activeCount,
  onApply,
  onClear,
}: FilterPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);

  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(filters);
    setOpen(next);
  };

  const setField = (key: keyof PlayerDatabaseFilters, value: string) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className={activeCount ? "border-primary text-primary" : ""}>
          <Filter className="h-4 w-4" />
          Filters{activeCount ? ` (${activeCount})` : ""}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start">
        <p className="mb-3 text-[13px] font-semibold text-foreground">Filters</p>
        <div className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Club
            </Label>
            <Select
              value={draft.clubId || undefined}
              onValueChange={(value) => setField("clubId", value)}
            >
              <SelectTrigger className="h-9 text-[13px]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No current club</SelectItem>
                {options.clubs.map((club) => (
                  <SelectItem key={club.value} value={club.value}>
                    {club.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Position
            </Label>
            <Select
              value={draft.position || undefined}
              onValueChange={(value) => setField("position", value)}
            >
              <SelectTrigger className="h-9 text-[13px]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {options.positions.map((position) => (
                  <SelectItem key={position.value} value={position.value}>
                    {position.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Contract end
            </Label>
            <Select
              value={draft.contractEndSeason || undefined}
              onValueChange={(value) => setField("contractEndSeason", value)}
            >
              <SelectTrigger className="h-9 text-[13px]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {options.contractEndSeasons.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Eligibility
            </Label>
            <div className="flex gap-2">
              <Select
                value={draft.eligibilityType || undefined}
                onValueChange={(value) => setField("eligibilityType", value)}
              >
                <SelectTrigger className="h-9 flex-1 text-[13px]">
                  <SelectValue placeholder="Any type" />
                </SelectTrigger>
                <SelectContent>
                  {options.eligibilityTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={draft.eligibilitySeason || undefined}
                onValueChange={(value) => setField("eligibilitySeason", value)}
              >
                <SelectTrigger className="h-9 flex-1 text-[13px]">
                  <SelectValue placeholder="Any year" />
                </SelectTrigger>
                <SelectContent>
                  {options.eligibilitySeasons.map((year) => (
                    <SelectItem key={year} value={String(year)}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Age
            </Label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="From"
                value={draft.ageMin}
                onChange={(event) => setField("ageMin", event.target.value)}
                className="h-9 text-[13px]"
              />
              <Input
                type="number"
                placeholder="To"
                value={draft.ageMax}
                onChange={(event) => setField("ageMax", event.target.value)}
                className="h-9 text-[13px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Agent
            </Label>
            <Select
              value={draft.agentId || undefined}
              onValueChange={(value) => setField("agentId", value)}
            >
              <SelectTrigger className="h-9 text-[13px]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {options.agents.map((agent) => (
                  <SelectItem key={agent.value} value={agent.value}>
                    {agent.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Company
            </Label>
            <Select
              value={draft.agentCompanyId || undefined}
              onValueChange={(value) => setField("agentCompanyId", value)}
            >
              <SelectTrigger className="h-9 text-[13px]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {options.companies.map((company) => (
                  <SelectItem key={company.value} value={company.value}>
                    {company.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Junior club
            </Label>
            <Input
              value={draft.juniorTeam}
              onChange={(event) => setField("juniorTeam", event.target.value)}
              className="h-9 text-[13px]"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setDraft(EMPTY_FILTERS);
              onClear();
              setOpen(false);
            }}
          >
            Clear filters
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onApply(draft);
              setOpen(false);
            }}
          >
            Apply filters
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
