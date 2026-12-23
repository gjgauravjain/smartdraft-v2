"use client";

import { useGetPlayersLookup } from "@/app/api/react-query/player";
import { SearchableDropdown } from "@/components/ui/searchable-dropdown";

type PlayerPickerProps = {
  orgId: string;
  playerId: string;
  onSelect: (playerId: string) => void;
};

export const PlayerPicker = ({ orgId, playerId, onSelect }: PlayerPickerProps) => {
  const { data: players = [], isLoading } = useGetPlayersLookup({
    orgId,
    loadAll: true,
  });

  const options = players.map((player) => ({
    value: player.playerId,
    label: player.teamShortName
      ? `${player.name} · ${player.teamShortName}`
      : player.name,
  }));

  return (
    <SearchableDropdown
      options={options}
      value={playerId}
      onChange={onSelect}
      placeholder={isLoading ? "Loading players…" : "Choose a player"}
      searchPlaceholder="Search players…"
      emptyMessage="No players found."
      triggerClassName="max-w-72"
    />
  );
};
