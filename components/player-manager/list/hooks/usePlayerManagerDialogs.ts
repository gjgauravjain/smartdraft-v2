import { useMemo, useState } from "react";
import { DirectoryResponse } from "@/app/api/type/player-manager";
import { ClubViewPlayerRow } from "../type";
import {
  AddPlayerDialogTarget,
  MovePlayerTarget,
  MoveSelectedPlayersTarget,
  RemoveFromAgentTarget,
} from "../../dialogs/type";
import { buildAgencyOptions, buildAgentOptions } from "../../dialogs/util";

export const usePlayerManagerDialogs = (
  directory: DirectoryResponse | undefined,
  selectedPlayersForAgent: (agentId: number) => ClubViewPlayerRow[],
  clearSelection: () => void,
) => {
  const agentOptions = useMemo(() => buildAgentOptions(directory), [directory]);
  const agencyOptions = useMemo(
    () => buildAgencyOptions(directory),
    [directory],
  );

  const [addDialogTarget, setAddDialogTarget] =
    useState<AddPlayerDialogTarget | null>(null);

  const openAddPlayerDialog = (agentId: number, agentName: string) =>
    setAddDialogTarget({ mode: "addPlayerToAgent", agentId, agentName });

  const openAddAgentDialog = (playerId: number, playerName: string) =>
    setAddDialogTarget({ mode: "addAgentForPlayer", playerId, playerName });

  const closeAddDialog = () => setAddDialogTarget(null);

  const [createAgencyDialogOpen, setCreateAgencyDialogOpen] = useState(false);
  const [createAgentDialogOpen, setCreateAgentDialogOpen] = useState(false);
  const [createAgentAgencyId, setCreateAgentAgencyId] = useState<
    string | undefined
  >(undefined);

  const openCreateAgentDialog = (agencyId?: string) => {
    setCreateAgentAgencyId(agencyId);
    setCreateAgentDialogOpen(true);
  };

  const closeCreateAgentDialog = () => {
    setCreateAgentDialogOpen(false);
    setCreateAgentAgencyId(undefined);
  };

  const [movePlayerTarget, setMovePlayerTarget] =
    useState<MovePlayerTarget>(null);

  const openMovePlayerDialog = (
    player: ClubViewPlayerRow,
    currentAgentId: number,
  ) =>
    setMovePlayerTarget({
      allocationId: player.allocationId,
      playerId: player.playerId,
      playerName: player.playerName,
      currentAgentId,
    });

  const closeMovePlayerDialog = () => setMovePlayerTarget(null);

  const [removeFromAgentTarget, setRemoveFromAgentTarget] =
    useState<RemoveFromAgentTarget>(null);

  const openRemoveFromAgentDialog = (
    player: ClubViewPlayerRow,
    agentId: number,
  ) =>
    setRemoveFromAgentTarget({
      allocationId: player.allocationId,
      playerId: player.playerId,
      playerName: player.playerName,
      agentId,
      agentLabel: player.agencyName
        ? `${player.agentName}, ${player.agencyName}`
        : (player.agentName ?? ""),
      startDate: player.startDate,
    });

  const closeRemoveFromAgentDialog = () => setRemoveFromAgentTarget(null);

  const [moveSelectedTarget, setMoveSelectedTarget] =
    useState<MoveSelectedPlayersTarget>(null);

  const openMoveSelectedDialog = (agentId: number, agentName: string) =>
    setMoveSelectedTarget({
      agentId,
      agentName,
      players: selectedPlayersForAgent(agentId).map((player) => ({
        allocationId: player.allocationId,
        playerName: player.playerName,
      })),
    });

  const closeMoveSelectedDialog = () => {
    setMoveSelectedTarget(null);
    clearSelection();
  };

  return {
    agentOptions,
    agencyOptions,
    addDialogTarget,
    openAddPlayerDialog,
    openAddAgentDialog,
    closeAddDialog,
    createAgencyDialogOpen,
    openCreateAgencyDialog: () => setCreateAgencyDialogOpen(true),
    closeCreateAgencyDialog: () => setCreateAgencyDialogOpen(false),
    createAgentDialogOpen,
    createAgentAgencyId,
    openCreateAgentDialog,
    closeCreateAgentDialog,
    movePlayerTarget,
    openMovePlayerDialog,
    closeMovePlayerDialog,
    removeFromAgentTarget,
    openRemoveFromAgentDialog,
    closeRemoveFromAgentDialog,
    moveSelectedTarget,
    openMoveSelectedDialog,
    closeMoveSelectedDialog,
  };
};
