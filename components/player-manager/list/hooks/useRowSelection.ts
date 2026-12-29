import { useState } from "react";
import { ClubViewPlayerRow } from "../type";

export const useRowSelection = () => {
  const [selection, setSelection] = useState<{
    agentId: number | null;
    players: ClubViewPlayerRow[];
  }>({ agentId: null, players: [] });

  const clearSelection = () => setSelection({ agentId: null, players: [] });

  const selectedPlayersForAgent = (agentId: number) =>
    selection.agentId === agentId ? selection.players : [];

  const toggleSelectRow = (agentId: number, player: ClubViewPlayerRow) => {
    setSelection((prev) => {
      if (prev.agentId !== agentId) {
        return { agentId, players: [player] };
      }
      const exists = prev.players.some(
        (row) => row.allocationId === player.allocationId,
      );
      return {
        agentId,
        players: exists
          ? prev.players.filter(
              (row) => row.allocationId !== player.allocationId,
            )
          : [...prev.players, player],
      };
    });
  };

  const toggleSelectAllForAgent = (
    agentId: number,
    players: ClubViewPlayerRow[],
  ) => {
    setSelection((prev) => {
      const current = prev.agentId === agentId ? prev.players : [];
      const allSelected =
        players.length > 0 &&
        players.every((player) =>
          current.some((row) => row.allocationId === player.allocationId),
        );
      return { agentId, players: allSelected ? [] : players };
    });
  };

  return {
    selectedPlayersForAgent,
    toggleSelectRow,
    toggleSelectAllForAgent,
    clearSelection,
  };
};
