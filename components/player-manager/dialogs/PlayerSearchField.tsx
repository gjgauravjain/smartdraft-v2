"use client";

import { useEffect, useRef, useState } from "react";
import { Control, useController } from "react-hook-form";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useGetPlayersLookup } from "@/app/api/react-query/player";
import { useAppState } from "@/store/useStore";
import RequiredLabel from "@/components/common/fields/RequiredLabel";
import { AddPlayerFormValues } from "./type";

type PlayerSearchFieldProps = {
  control: Control<AddPlayerFormValues>;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
};

export const PlayerSearchField = ({
  control,
  label,
  placeholder = "Search for a player",
  required,
  disabled,
}: PlayerSearchFieldProps) => {
  const { currentOrganisation } = useAppState();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const playerIdField = useController({ control, name: "playerId" });
  const playerNameField = useController({ control, name: "playerName" });

  const { data: results = [], isFetching } = useGetPlayersLookup({
    orgId: currentOrganisation,
    q: debouncedQuery,
  });

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const setSearch = (value: string) => {
    setQuery(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDebouncedQuery(value.trim()), 300);
  };

  const handleSelect = (playerId: string, name: string) => {
    playerIdField.field.onChange(playerId);
    playerNameField.field.onChange(name);
    setQuery(name);
    setOpen(false);
  };

  const displayValue = playerNameField.field.value || query;
  const error = playerIdField.fieldState.error?.message;

  return (
    <div ref={wrapperRef} className="relative">
      <label className="mb-1.5 block text-[11.5px] font-bold uppercase tracking-wide text-foreground">
        <RequiredLabel showRequired={required}>{label}</RequiredLabel>
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={displayValue}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(event) => {
            playerIdField.field.onChange("");
            playerNameField.field.onChange("");
            setSearch(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className={cn("h-9 pl-8 text-[13px]", error && "border-destructive")}
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md">
          {isFetching && (
            <div className="px-2 py-3 text-center text-xs text-muted-foreground">
              Searching…
            </div>
          )}
          {!isFetching && debouncedQuery && results.length === 0 && (
            <div className="px-2 py-3 text-center text-xs text-muted-foreground">
              No players match.
            </div>
          )}
          {!isFetching &&
            results.map((player) => (
              <button
                key={player.playerId}
                type="button"
                onClick={() => handleSelect(player.playerId, player.name)}
                className="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm outline-none hover:bg-accent hover:text-accent-foreground"
              >
                <span className="truncate">{player.name}</span>
              </button>
            ))}
        </div>
      )}

      {error && (
        <p className="mt-1 text-[0.8rem] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
